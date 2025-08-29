const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();

// Basic middleware
app.use(cors());
app.use(express.json());

// Demo users
const demoUsers = [
  {
    id: 1,
    firstName: 'John',
    lastName: 'Customer',
    email: 'customer@jualocal.com',
    password: 'password123',
    userType: 'customer',
    location: { county: 'Nairobi', town: 'Westlands' },
  },
  {
    id: 2,
    firstName: 'Mary',
    lastName: 'Provider',  
    email: 'provider@jualocal.com',
    password: 'password123',
    userType: 'provider',
    location: { county: 'Kiambu', town: 'Kikuyu' },
    providerInfo: {
      businessName: 'Mary\'s Pottery',
      categories: ['pottery_ceramics']
    }
  }
];

// Generate JWT token
const generateToken = (userId) => {
  return jwt.sign({ userId }, 'demo_jwt_secret', { expiresIn: '30d' });
};

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Jua Local API is running',
    timestamp: new Date().toISOString()
  });
});

// Login endpoint
app.post('/api/auth/login', (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required'
      });
    }

    const user = demoUsers.find(u => 
      u.email.toLowerCase() === email.toLowerCase() && 
      u.password === password
    );

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    const token = generateToken(user.id);
    const { password: _, ...userResponse } = user;

    res.json({
      success: true,
      message: 'Login successful',
      data: { user: userResponse, token }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Verify token endpoint
app.get('/api/auth/verify-token', (req, res) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'No token provided'
      });
    }

    const decoded = jwt.verify(token, 'demo_jwt_secret');
    const user = demoUsers.find(u => u.id === decoded.userId);
    
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid token'
      });
    }

    const { password: _, ...userResponse } = user;

    res.json({
      success: true,
      data: { user: userResponse }
    });

  } catch (error) {
    res.status(401).json({
      success: false,
      message: 'Invalid token'
    });
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'API endpoint not found' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Jua Local server running on port ${PORT}`);
  console.log('🗄️  Database: Running in demo mode');
  console.log('📱 Ready for mobile app connection');
});

module.exports = app;
