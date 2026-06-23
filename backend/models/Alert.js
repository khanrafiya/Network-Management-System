const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema({
  type: { type: String, required: true }, // e.g., 'Device Offline', 'High Usage'
  message: { type: String, required: true },
  severity: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  status: { type: String, enum: ['active', 'resolved'], default: 'active' },
  deviceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Device' },
}, { timestamps: true });

module.exports = mongoose.model('Alert', alertSchema);
