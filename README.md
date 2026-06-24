# Network-Management-System
A full-stack real-time network monitoring dashboard built with the MERN stack.
Live Demo:https://network-management-system-black.vercel.app

## 🚀 Live Features

- 🔐 JWT Authentication (Login/Logout)
- 📊 Real-time Traffic Monitoring (updates every 3s)
- 🖥️ Device Management (Add/Delete devices)
- 🚨 Alert System (Create/Resolve alerts)
- 📈 Protocol Distribution Chart (Pie + Bar)
- 📁 CSV Export Reports
- 🌙 Dark Professional UI

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React + Vite |
| Backend | Node.js + Express.js |
| Database | MongoDB Atlas |
| Auth | JWT + Bcrypt |
| Charts | Recharts |
| Icons | Lucide React |


## 🔗 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/login | Login |
| GET | /api/devices | Get all devices |
| POST | /api/devices | Add device |
| DELETE | /api/devices/:id | Delete device |
| GET | /api/traffic/logs | Get traffic logs |
| GET | /api/alerts | Get all alerts |
| PUT | /api/alerts/:id/resolve | Resolve alert |
| GET | /api/reports | Get reports |

