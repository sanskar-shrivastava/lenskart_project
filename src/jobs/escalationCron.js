const cron = require('node-cron');
const { checkAndEscalate } = require('../services/escalationService');

const startEscalationJob = () => {
  // Har 1 minute mein check karega
  cron.schedule('* * * * *', () => {
    console.log('⏰ Running escalation check...');
    checkAndEscalate();
  });

  console.log('✅ Escalation cron job started (runs every 1 minute)');
};

module.exports = { startEscalationJob };