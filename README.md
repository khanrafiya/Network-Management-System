# Network-Management-System
A full-stack real-time network monitoring dashboard built with the MERN stack.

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

## ⚙️ Setup & Installation

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (free)

### 1. Clone the repository
```bash
git clone https://github.com/khanrafiya/Network-Management-System.git
cd Network-Management-System
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create `.env` file in backend folder:
```env
NODE_ENV=development
PORT=5000
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_secret_key
```

```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### 4. Open in browser
http://localhost:5173

### 5. Login credentials
Username: admin
Password: admin1234

## 📂 Project Structure
NMS/

├── backend/

│   ├── config/        # Database config

│   ├── controllers/   # Route controllers

│   ├── middleware/    # Auth middleware

│   ├── models/        # Mongoose models

│   ├── routes/        # API routes

│   └── server.js      # Entry point

├── frontend/

│   ├── src/

│   │   ├── components/  # Sidebar

│   │   ├── context/     # Auth context

│   │   ├── pages/       # All pages

│   │   └── services/    # API calls

│   └── index.html

└── README.md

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

## 👩‍💻 Developer

**Rafiya Khan**  
GitHub: [@khanrafiya](https://github.com/khanrafiya)