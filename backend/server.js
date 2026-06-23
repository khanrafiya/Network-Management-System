const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const morgan = require('morgan');
const connectDB = require('./config/db');

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/devices', require('./routes/deviceRoutes'));
app.use('/api/traffic', require('./routes/trafficRoutes'));
app.use('/api/alerts', require('./routes/alertRoutes'));
app.use('/api/reports', require('./routes/reportRoutes'));

app.get('/', (req, res) => {
  res.send('NMS API is running...');
});

app.use((err, req, res, next) => {
  console.error('API Error:', err);
  const status = err.statusCode || err.status || 500;
  res.status(status).json({ message: err.message || 'Internal Server Error' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
  await connectDB();

  const User = require('./models/User');
  const Device = require('./models/Device');
  const TrafficLog = require('./models/TrafficLog');
  const Alert = require('./models/Alert');

  const userCount = await User.countDocuments();
  if (userCount === 0) {
    console.log('Seeding initial data...');

    const admin = new User({ username: 'admin', password: 'admin1234' });
    await admin.save();

    const devices = await Device.insertMany([
      { name: 'Core Switch', ipAddress: '192.168.1.1', macAddress: '00:1A:2B:3C:4D:5E', status: 'online' },
      { name: 'Edge Router', ipAddress: '192.168.1.254', macAddress: '00:1A:2B:3C:4D:5F', status: 'online' },
      { name: 'Web Server', ipAddress: '192.168.1.10', macAddress: '00:1A:2B:3C:4D:60', status: 'online' },
      { name: 'Database Server', ipAddress: '192.168.1.20', macAddress: '00:1A:2B:3C:4D:61', status: 'offline' },
    ]);

    await TrafficLog.insertMany([
      { sourceIp: '192.168.1.10', destinationIp: '8.8.8.8', protocol: 'HTTPS', byteCount: 15600 },
      { sourceIp: '192.168.1.20', destinationIp: '192.168.1.10', protocol: 'SQL', byteCount: 4500 },
      { sourceIp: '192.168.1.1', destinationIp: '192.168.1.254', protocol: 'SSH', byteCount: 2000 },
    ]);

    await Alert.create({
      type: 'Device Offline',
      message: 'Database Server (192.168.1.20) is unreachable',
      severity: 'high',
      deviceId: devices[3]._id
    });
    console.log('Seed completed. Admin: admin / admin1234');
  }

  setInterval(async () => {
    const protocols = ['HTTPS', 'SSH', 'DNS', 'SQL', 'SMTP'];
    const ips = ['192.168.1.10', '192.168.1.20', '192.168.1.1', '192.168.1.254', '8.8.8.8'];
    await TrafficLog.create({
      sourceIp: ips[Math.floor(Math.random() * ips.length)],
      destinationIp: ips[Math.floor(Math.random() * ips.length)],
      protocol: protocols[Math.floor(Math.random() * protocols.length)],
      byteCount: Math.floor(Math.random() * 5000) + 500
    });

    const count = await TrafficLog.countDocuments();
    if (count > 200) {
      await TrafficLog.findOneAndDelete({}, { sort: { createdAt: 1 } });
    }
  }, 3000);
});