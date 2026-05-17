# 🛡️ SafeZone

**Geo-fencing Based Mobile Safety Application**

A comprehensive mobile safety solution that leverages GPS tracking, geofencing, and machine learning to detect hazardous zones and reduce distracted mobile usage in dangerous environments.

---

## 📋 Problem Statement

**Title:** Addressing the issue of people using mobile phones in hazardous areas like roads, railway tracks, and designated no-mobile-phone zones requires a multifaceted approach that integrates technology, education, and enforcement.

### The Challenge
Mobile phone usage in hazardous environments has become a critical public safety issue. People frequently use their phones while:
- Crossing roads and railways
- Entering restricted zones (hospitals, examination halls, courtrooms)
- Operating vehicles
- Working in industrial areas

This distracted behavior leads to:
- Increased accident rates
- Loss of lives and injuries
- Reduced productivity in restricted zones
- Violation of safety regulations

### Our Solution
**SafeZone** combines cutting-edge technology with intelligent notifications to create a safer environment by:
- **Real-time Detection**: Identifies hazardous zones using GPS and geofencing
- **Smart Alerts**: Notifies users when entering dangerous areas
- **Behavioral Tracking**: Monitors phone usage patterns and movement
- **Gamified Safety**: Encourages safe behavior through safety scores
- **Admin Dashboard**: Provides enforcement and monitoring capabilities
- **Comprehensive Reporting**: Tracks violations and generates safety insights

---

## 🎯 Key Features

### Mobile Application
- 📍 **Real-time Geofencing**: Detects proximity to hazard zones within seconds
- 🚨 **Smart Alerts**: Vibration, sound, and visual warnings when entering danger zones
- 🎮 **Safety Score**: Gamified scoring system encouraging responsible behavior
- 📊 **Usage Reports**: Personal safety analytics and violation history
- 🗺️ **Zone Mapping**: Visual representation of nearby hazard zones
- 🔔 **Background Location**: Continuous monitoring even when app is in background
- 💾 **Offline Capability**: Works with cached zone data

### Admin Dashboard
- 🗺️ **Zone Manager**: Create and manage hazardous zones with custom boundaries
- 📈 **Violation Analytics**: Real-time tracking of safety violations
- 📋 **Incident Reports**: Comprehensive reporting system for administrators
- 👥 **User Management**: Monitor user behavior and safety patterns
- ⚙️ **Configuration Control**: Customize zone parameters and alert settings

### Backend API
- **RESTful Architecture**: Scalable and secure API endpoints
- **Real-time Updates**: Socket.io integration for live notifications
- **Geospatial Queries**: MongoDB geospatial indexing for efficient zone detection
- **Authentication**: JWT-based user authentication and authorization
- **Data Persistence**: MongoDB for reliable data storage

---

## 🏗️ Project Architecture

```
SafeZone/
├── mobile-app/              # React Native + Expo mobile application
│   ├── src/
│   │   ├── screens/         # UI screens (Login, Home, Map, Report, etc.)
│   │   ├── components/      # Reusable UI components
│   │   ├── services/        # API, location, notification services
│   │   ├── context/         # React context (Auth, Alert)
│   │   └── utils/           # Helper functions and storage
│   ├── App.js              # Root component with error boundary
│   └── package.json
│
├── backend/                 # Node.js + Express API server
│   ├── src/
│   │   ├── models/         # MongoDB schemas
│   │   ├── controllers/    # Route handlers
│   │   ├── routes/         # API endpoints
│   │   ├── middleware/     # Auth, validation
│   │   └── services/       # Business logic
│   ├── server.js           # Express server setup
│   └── package.json
│
├── web-dashboard/          # React + Vite admin dashboard
│   ├── src/
│   │   ├── pages/          # Dashboard pages
│   │   └── App.jsx         # Root component
│   ├── vite.config.js      # Vite configuration with API proxy
│   └── package.json
│
└── .runtime/               # Logs and configuration
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- Expo CLI
- Android Studio (for Android development)

### Installation

```bash
# Clone the repository
git clone https://github.com/udayan-mal/safezone.git
cd SafeZone

# Install dependencies for all services
npm install          # Root workspace setup
cd mobile-app && npm install
cd ../backend && npm install
cd ../web-dashboard && npm install
```

### Configuration

Create `.env` files for each service:

**Backend (`backend/.env`)**
```
MONGODB_URI=mongodb://localhost:27017/safezone
JWT_SECRET=your-secret-key
PORT=5000
```

**Mobile App (`mobile-app/.env`)**
```
API_BASE_URL=http://localhost:5000/api
SOCKET_URL=http://localhost:5000
```

### Running the Application

```bash
# Start all services
npm run start:all

# Or start individually:

# Backend API (port 5000)
cd backend && npm run dev

# Mobile app (Expo Metro on port 8081)
cd mobile-app && npm start

# Web dashboard (Vite on port 5173)
cd web-dashboard && npm run dev
```

### Accessing the Application

- **Mobile App**: Scan QR code from Expo Go or use the dev client
- **Admin Dashboard**: http://localhost:5173
- **API**: http://localhost:5000/api

---

## 📱 Mobile App Features in Detail

### Authentication
- User registration and login
- JWT token management
- Secure credential storage

### Real-time Alerts
- **DangerOverlay Component**: Modal alerts with pulsing animation
- **Vibration & Sound**: Multi-sensory notifications
- **Background Notifications**: Alerts even when app is in background

### Safety Score Calculation
- Distance to hazard zones
- Phone usage time in danger zones
- Number of violations
- User compliance rate

### Zone Detection
- Geospatial queries using MongoDB
- Point-in-polygon checks
- Distance-based proximity detection
- Real-time background location tracking

---

## 🖥️ Admin Dashboard

The web dashboard provides:
- **Zone Management**: CRUD operations for hazard zones
- **Violation Monitor**: Real-time violation tracking with filters
- **Report Analytics**: Comprehensive incident and violation reports
- **User Analytics**: Safety scores and behavior patterns

---

## 🔐 Security Features

- **JWT Authentication**: Secure API access
- **HTTPS Ready**: Production-ready SSL configuration
- **Input Validation**: Server-side validation for all inputs
- **Rate Limiting**: API rate limiting to prevent abuse
- **Error Boundary**: Client-side crash protection

---

## 🧪 Testing & Quality

- **Dependency Validation**: `expo-doctor` for mobile compatibility checks
- **Error Handling**: Comprehensive error boundaries and graceful degradation
- **Logging**: Structured logging for debugging and monitoring

---

## 📊 Technology Stack

### Frontend
- **React Native** 0.71.14 - Cross-platform mobile framework
- **Expo** 48.0.0 - Managed React Native platform
- **React** 18.2.0 - UI library
- **React Navigation** 6.x - Navigation framework
- **Vite** 5.x - Fast build tool (web dashboard)

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **MongoDB** - NoSQL database
- **Socket.io** - Real-time communication
- **Axios** - HTTP client

### Mobile Specific
- **expo-location** - GPS and location services
- **expo-notifications** - Local and push notifications
- **expo-task-manager** - Background task management
- **react-native-maps** - Map visualization
- **react-native-reanimated** - Smooth animations

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 👤 Author

**Udayan Mal**
- GitHub: [@udayan-mal](https://github.com/udayan-mal)
- Email: udayan.mal@example.com

---

## 🙏 Acknowledgments

- React Native and Expo communities
- MongoDB for geospatial features
- All contributors and testers

---

## 📞 Support

For issues, questions, or feedback, please open an issue on GitHub or contact the development team.

---

**Built with ❤️ for safer mobile usage in hazardous environments.**
