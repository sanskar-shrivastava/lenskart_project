const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  phone: {
    type: String,
    default: null
  },
  escalationLevel: {
    type: Number,
    default: 1,
    min: 1,
    max: 3
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('User', userSchema);