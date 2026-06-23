const Report = require('../models/Report');

exports.getReports = async (req, res) => {
  const reports = await Report.find({}).sort({ createdAt: -1 });
  res.json(reports);
};

exports.generateReport = async (req, res) => {
  const { title, type, summary } = req.body;
  const report = await Report.create({ title, type, summary });
  res.status(201).json(report);
};
