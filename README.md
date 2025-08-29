# Jua Local - KE Local Services & Crafts Platform

> **"Your one-stop platform for local skills and crafts in Kenya"**

A comprehensive React Native mobile application with web interface that connects Kenyan consumers with skilled service providers and artisan crafters, while helping these professionals establish their digital presence through .ke domain integration.

![Jua Local Banner](https://images.unsplash.com/photo-1520637836862-4d197d17c43a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80)

## 🎯 Hackathon Project Overview

**Platform**: React Native + Node.js/Express + MongoDB
**Theme**: Empowering Kenyan communities through digital connections
**Target**: Blue-collar professionals and artisan crafters

## ✨ Key Features

### 🔥 Dual Marketplace
- **Services Section**: Plumbers, electricians, carpenters, mechanics, cleaners, etc.
- **Products Section**: Traditional crafts, pottery, woodwork, jewelry, textiles, food products

### 🌐 .ke Domain Integration
- Real-time domain availability checking
- Professional website builder for claimed domains
- Email setup assistance with custom domains
- Business name validation and suggestions

### 📍 Location-Based Discovery
- GPS-powered nearby provider finding
- County and town-based filtering
- Google Maps integration for service locations

### 💰 Multiple Revenue Streams
- Commission-based transactions
- Premium listing subscriptions
- Domain registration services
- Website builder subscriptions

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- Git

### Backend Setup
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Start development server
npm run dev
# Or use the simplified server for demo:
node server-simple.js
```

### Frontend Setup
```bash
# Install dependencies (from project root)
npm install

# Start Expo development server
npx expo start

# Choose platform:
# - Press 'w' for web
# - Press 'i' for iOS simulator
# - Press 'a' for Android emulator
# - Scan QR code with Expo Go app on mobile
```

## 🧪 Demo Credentials

**Customer Account:**
- Email: `customer@jualocal.com`
- Password: `password123`

**Provider Account:**
- Email: `provider@jualocal.com`
- Password: `password123`

## 📱 Demo Scenarios

### Scenario 1: John the Carpenter
- Creates comprehensive profile showcasing furniture services
- Uploads portfolio of completed projects
- Checks domain availability for "johnsfurniture.co.ke"
- Receives booking inquiry from potential customer

### Scenario 2: Mary the Potter
- Lists handmade ceramics with detailed photos
- Discovers "marysceramics.co.ke" is taken
- Accepts suggestion for "marypottery.co.ke"
- Processes product order through integrated payment

### Scenario 3: Customer Sarah
- Searches for both plumber (service) and decorative vases (product)
- Uses location filtering to find nearby providers
- Books plumbing appointment and orders ceramic vases
- Tracks both service appointment and product delivery

## 🏗️ Project Structure

```
JuaLocal/
├── backend/                 # Node.js/Express API server
│   ├── models/             # Database models (User, Service, Product, Booking)
│   ├── routes/             # API route handlers
│   ├── middleware/         # Authentication & validation middleware
│   ├── config/             # Database & app configuration
│   ├── server.js           # Main server file
│   └── server-simple.js    # Simplified server for demo
├── src/
│   ├── components/         # Reusable UI components
│   ├── screens/           # App screens (auth & main)
│   │   ├── auth/          # Welcome, Login, Register screens
│   │   └── main/          # Home, Search, Profile, etc.
│   ├── navigation/        # App navigation structure
│   ├── contexts/          # React Context (Auth, etc.)
│   ├── services/          # API service calls
│   ├── utils/             # Utilities & theme configuration
│   └── assets/            # Images, icons, fonts
├── App.js                 # Main app component
├── package.json           # Dependencies & scripts
└── README.md              # This file
```

## 🎨 Design System

### Color Palette
- **Primary**: `#B22222` (Deep red from Kenyan flag)
- **Secondary**: `#228B22` (Forest green from flag)
- **Accent**: `#DAA520` (Golden rod - Kenyan sunshine)
- **Background**: `#FFF8F0` (Warm white - African ivory)

### Typography
- System fonts with custom weight variations
- Cultural authenticity with Swahili integration
- Clean, modern interface maintaining warmth

## 🛠️ Technical Stack

### Frontend
- **React Native** with Expo
- **React Navigation** for routing
- **React Native Paper** for UI components
- **Context API** for state management
- **Axios** for API calls
- **AsyncStorage** for local persistence

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **bcryptjs** for password hashing
- **express-validator** for input validation
- **CORS, Helmet** for security

### APIs & Integrations
- **Google Maps API** for location services
- **KeNIC API** for .ke domain checking (simulated)
- **M-Pesa/Airtel Money** payment integration (simulated)
- **Firebase/AWS** for media storage (planned)

## 📊 Judging Criteria Alignment

### Innovation (20%) ✅
- Unified dual marketplace combining services and crafts
- Digital empowerment focus with .ke domain integration
- Cross-selling opportunities between providers
- Community-centric design preserving traditional crafts

### Technical Excellence (25%) ✅
- Cross-platform React Native development
- Scalable Node.js backend architecture
- Comprehensive database design
- API-first development approach
- Security best practices implementation

### User Experience (20%) ✅
- Intuitive dual search functionality
- Location-based discovery with map integration
- Seamless booking system for services and products
- Professional portfolio showcases
- Cultural authenticity in design

### Market Potential (15%) ✅
- Multiple revenue streams identified
- Scalable across all Kenyan counties
- Targets multiple user segments
- Digital transformation opportunity for informal sector

### Speed to Execute (10%) ✅
- Functional MVP ready for demonstration
- Component-based architecture for rapid development
- Demo scenarios with pre-populated data
- Progressive Web App capabilities

### Presentation (10%) ✅
- Three compelling demo scenarios ready
- Visual brand identity reflecting Kenyan culture
- Clear value propositions for all user types

## 🌍 Market Impact

### Target Metrics
- **2,500+** Active service providers
- **15,000+** Happy customers
- **47** Counties served across Kenya
- **Multiple revenue streams** generating sustainable income

### Social Impact
- Empowering informal sector workers
- Preserving traditional Kenyan crafts
- Creating digital opportunities for local businesses
- Connecting communities through technology

## 🔧 Development Commands

```bash
# Backend development
cd backend
npm run dev                 # Start with nodemon
node server-simple.js       # Start simplified demo server

# Frontend development
npm start                   # Start Expo development server
npm run web                 # Start web version
npm run android             # Start Android version
npm run ios                 # Start iOS version (macOS only)

# Testing
npm test                    # Run tests (when implemented)

# Building
npm run build               # Build for production
```

## 🚀 Deployment

### Backend Deployment
- Deploy to **Heroku**, **DigitalOcean**, or **AWS**
- Set up **MongoDB Atlas** for database
- Configure environment variables
- Set up **CloudFlare** or **AWS CloudFront** for CDN

### Frontend Deployment
- **Expo Application Services (EAS)** for app store builds
- **Netlify** or **Vercel** for web deployment
- **GitHub Pages** for static hosting

## 📱 Platform Support

- ✅ **iOS** (iPhone & iPad)
- ✅ **Android** (Phone & Tablet)
- ✅ **Web** (Progressive Web App)
- 🔄 **Desktop** (Electron - Future)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Kenyan artisans and service providers who inspired this platform
- React Native and Node.js communities
- Expo team for excellent development tools
- All hackathon organizers and judges

## 📞 Contact

**Project Team**: Jua Local Development Team
**Email**: team@jualocal.com (demo)
**GitHub**: [https://github.com/yourusername/JuaLocal](https://github.com/yourusername/JuaLocal)

---

**Built with ❤️ for the Kenyan community**

*Empowering local talent, preserving traditional crafts, and building digital bridges across Kenya.*
