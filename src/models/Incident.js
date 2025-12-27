const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

const incidentSchema = new mongoose.Schema({
  incidentId: {
    type: String,
    default: () => `INC-${uuidv4().slice(0, 8)}`,
    unique: true
  },
  serviceId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Service',
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    default: ''
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  status: {
    type: String,
    enum: ['TRIGGERED', 'ACKNOWLEDGED', 'RESOLVED'],
    default: 'TRIGGERED'
  },
  escalationLevel: {
    type: Number,
    default: 1
  },
  acknowledgedAt: {
    type: Date,
    default: null
  },
  resolvedAt: {
    type: Date,
    default: null
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Incident', incidentSchema);