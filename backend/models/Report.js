const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  title: { type: String, required: true },
  type: { type: String, enum: ['daily', 'weekly', 'monthly'], required: true },
  generatedAt: { type: Date, default: Date.now },
  summary: {
    totalDevices: Number,
    onlineDevices: Number,
    totalTraffic: Number,
    alertCount: Number,
  },
  data: { type: Object }, // Store detailed stats for export
}, { timestamps: true });

module.exports = mongoose.model('Report', reportSchema);
