const mongoose = require('mongoose');

const onCallScheduleSchema = new mongoose.Schema({
  serviceId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Service',
    required: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  startTime: {
    type: Date,
    required: true
  },
  endTime: {
    type: Date,
    required: true
  }
}, {
  timestamps: true
});

// Index for faster queries
onCallScheduleSchema.index({ serviceId: 1, startTime: 1, endTime: 1 });

module.exports = mongoose.model('OnCallSchedule', onCallScheduleSchema);