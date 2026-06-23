const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Device = require('./models/Device');
const TrafficLog = require('./models/TrafficLog');
const Alert = require('./models/Alert');

dotenv.config();
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/nms');

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany();
    await Device.deleteMany();
    await TrafficLog.deleteMany();
    await Alert.deleteMany();

    // Create Admin
    const user = new User({ username: 'admin', password: 'admin1234' });
    await user.save();

    // Create Devices
    const devices = await Device.insertMany([
      { name: 'Core Switch', ipAddress: '192.168.1.1', macAddress: '00:1A:2B:3C:4D:5E', status: 'online' },
      { name: 'Edge Router', ipAddress: '192.168.1.254', macAddress: '00:1A:2B:3C:4D:5F', status: 'online' },
      { name: 'Web Server', ipAddress: '192.168.1.10', macAddress: '00:1A:2B:3C:4D:60', status: 'online' },
      { name: 'Database Server', ipAddress: '192.168.1.20', macAddress: '00:1A:2B:3C:4D:61', status: 'offline' },
    ]);

    // Create Traffic Logs
    await TrafficLog.insertMany([
      { sourceIp: '192.168.1.10', destinationIp: '8.8.8.8', protocol: 'HTTPS', byteCount: 1500 },
      { sourceIp: '192.168.1.20', destinationIp: '192.168.1.10', protocol: 'SQL', byteCount: 450 },
      { sourceIp: '192.168.1.1', destinationIp: '192.168.1.254', protocol: 'SSH', byteCount: 200 },
    ]);

    // Create Alerts
    await Alert.create({
      type: 'Device Offline',
      message: 'Database Server is unreachable',
      severity: 'high',
      deviceId: devices[3]._id,
    });

    console.log('Data Seeded Successfully');
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedData();