const sendAlert = (user, incident) => {
  console.log('\n🚨 ===== ALERT SENT =====');
  console.log(`👤 To: ${user.name} (${user.email})`);
  console.log(`📋 Incident: ${incident.incidentId}`);
  console.log(`📝 Title: ${incident.title}`);
  console.log(`⏰ Time: ${new Date().toLocaleString()}`);
  console.log('========================\n');
  
  // Real implementation mein yahan email/SMS service integrate hoga
  // Example: await sendEmail(user.email, incident.title);
};

module.exports = { sendAlert };