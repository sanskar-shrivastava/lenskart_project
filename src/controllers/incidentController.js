const Incident = require('../models/Incident');
const OnCallSchedule = require('../models/OnCallSchedule');
const { sendAlert } = require('../services/alertService');

exports.createIncident = async (req, res) => {
  try {
    const { serviceId, title, description } = req.body;
    const now = new Date();

    // Find current on-call user
    const schedule = await OnCallSchedule.findOne({
      serviceId,
      startTime: { $lte: now },
      endTime: { $gte: now }
    }).populate('userId');

    if (!schedule) {
      return res.status(400).json({ 
        success: false, 
        message: 'No on-call user found for this service' 
      });
    }

    const incident = await Incident.create({
      serviceId,
      title,
      description,
      assignedTo: schedule.userId._id
    });

    await incident.populate('assignedTo serviceId');
    
    sendAlert(incident.assignedTo, incident);
    
    console.log(`🚨 Incident created: ${incident.incidentId}`);
    res.status(201).json({ success: true, data: incident });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

exports.acknowledgeIncident = async (req, res) => {
  try {
    const incident = await Incident.findByIdAndUpdate(
      req.params.id,
      { 
        status: 'ACKNOWLEDGED',
        acknowledgedAt: new Date()
      },
      { new: true }
    ).populate('assignedTo serviceId');

    console.log(`✅ Incident acknowledged: ${incident.incidentId}`);
    res.json({ success: true, data: incident });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

exports.resolveIncident = async (req, res) => {
  try {
    const incident = await Incident.findByIdAndUpdate(
      req.params.id,
      { 
        status: 'RESOLVED',
        resolvedAt: new Date()
      },
      { new: true }
    ).populate('assignedTo serviceId');

    console.log(`✅ Incident resolved: ${incident.incidentId}`);
    res.json({ success: true, data: incident });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

exports.getAllIncidents = async (req, res) => {
  try {
    const incidents = await Incident.find()
      .populate('assignedTo serviceId')
      .sort({ createdAt: -1 });
    res.json({ success: true, data: incidents });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};