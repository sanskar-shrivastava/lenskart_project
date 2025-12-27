const Incident = require('../models/Incident');
const Service = require('../models/Service');
const { sendAlert } = require('./alertService');
const dayjs = require('dayjs');

const ESCALATION_TIMEOUT_MINUTES = 5; // 5 min mein escalate

const checkAndEscalate = async () => {
  try {
    const cutoffTime = dayjs().subtract(ESCALATION_TIMEOUT_MINUTES, 'minute').toDate();
    
    const pendingIncidents = await Incident.find({
      status: 'TRIGGERED',
      createdAt: { $lte: cutoffTime }
    }).populate('serviceId assignedTo');

    console.log(`\n🔍 Checking escalation... Found ${pendingIncidents.length} pending incidents`);

    for (const incident of pendingIncidents) {
      const service = await Service.findById(incident.serviceId).populate('escalationPolicy');
      
      if (!service || !service.escalationPolicy.length) continue;

      const currentIndex = service.escalationPolicy.findIndex(
        u => u._id.toString() === incident.assignedTo._id.toString()
      );

      const nextIndex = currentIndex + 1;

      if (nextIndex < service.escalationPolicy.length) {
        const nextUser = service.escalationPolicy[nextIndex];
        
        incident.assignedTo = nextUser._id;
        incident.escalationLevel += 1;
        await incident.save();

        console.log(`⬆️ ESCALATED: ${incident.incidentId} → ${nextUser.name}`);
        sendAlert(nextUser, incident);
      } else {
        console.log(`⚠️ Max escalation reached for ${incident.incidentId}`);
      }
    }
  } catch (error) {
    console.error('❌ Escalation error:', error.message);
  }
};

module.exports = { checkAndEscalate };