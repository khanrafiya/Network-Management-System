const Alert = require('../models/Alert');

exports.getAlerts = async (req, res) => {
  const alerts = await Alert.find({}).sort({ createdAt: -1 });
  res.json(alerts);
};

exports.resolveAlert = async (req, res) => {
  const alert = await Alert.findById(req.params.id);
  if (alert) {
    alert.status = 'resolved';
    await alert.save();
    res.json(alert);
  } else {
    res.status(404).json({ message: 'Alert not found' });
  }
};
