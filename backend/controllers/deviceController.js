const Device = require('../models/Device');

exports.getDevices = async (req, res) => {
  const devices = await Device.find({});
  res.json(devices);
};

exports.addDevice = async (req, res) => {
  const { name, ipAddress, macAddress, status } = req.body;
  const device = await Device.create({ name, ipAddress, macAddress, status });
  res.status(201).json(device);
};

exports.updateDevice = async (req, res) => {
  const device = await Device.findById(req.params.id);
  if (device) {
    device.name = req.body.name || device.name;
    device.status = req.body.status || device.status;
    const updatedDevice = await device.save();
    res.json(updatedDevice);
  } else {
    res.status(404).json({ message: 'Device not found' });
  }
};

exports.deleteDevice = async (req, res) => {
  const device = await Device.findById(req.params.id);
  if (device) {
    await Device.deleteOne({ _id: device._id });
    res.json({ message: 'Device removed' });
  } else {
    res.status(404).json({ message: 'Device not found' });
  }
};
