const TrafficLog = require('../models/TrafficLog');

exports.getTrafficLogs = async (req, res) => {
  const logs = await TrafficLog.find({}).sort({ timestamp: -1 }).limit(100);
  res.json(logs);
};

exports.getTrafficStats = async (req, res) => {
  // Aggregate bytes per protocol or time
  const stats = await TrafficLog.aggregate([
    {
      $group: {
        _id: "$protocol",
        totalBytes: { $sum: "$byteCount" }
      }
    }
  ]);
  res.json(stats);
};
