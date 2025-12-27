const Service = require('../models/Service');

exports.createService = async (req, res) => {
  try {
    const service = await Service.create(req.body);
    console.log(`✅ Service created: ${service.name}`);
    res.status(201).json({ success: true, data: service });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

exports.getAllServices = async (req, res) => {
  try {
    const services = await Service.find().populate('escalationPolicy');
    res.json({ success: true, data: services });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};