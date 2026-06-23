const mongoose = require('mongoose');

const trafficLogSchema = new mongoose.Schema({
  sourceIp: { type: String, required: true },
  destinationIp: { type: String, required: true },
  protocol: { type: String, required: true },
  byteCount: { type: Number, default: 0 },
  timestamp: { type: Date, default: Date.now },
}, { timestamps: true });

module.exports = mongoose.model('TrafficLog', trafficLogSchema);
