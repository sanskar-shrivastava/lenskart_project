const OnCallSchedule = require('../models/OnCallSchedule');
const dayjs = require('dayjs');

exports.createSchedule = async (req, res) => {
  try {
    const schedule = await OnCallSchedule.create(req.body);
    console.log(`✅ On-call schedule created`);
    res.status(201).json({ success: true, data: schedule });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

exports.getCurrentOnCall = async (req, res) => {
  try {
    const { serviceId } = req.params;
    const now = new Date();

    const schedule = await OnCallSchedule.findOne({
      serviceId,
      startTime: { $lte: now },
      endTime: { $gte: now }
    }).populate('userId serviceId');

    if (!schedule) {
      return res.status(404).json({ 
        success: false, 
        message: 'No one is currently on-call for this service' 
      });
    }

    res.json({ success: true, data: schedule });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
