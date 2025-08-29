const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();

// Demo users (in production, this would come from database)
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
  return jwt.sign(
    { userId },
    process.env.JWT_SECRET || 'demo_jwt_secret',
    { expiresIn: '30d' }
  );
};

// @route   POST /api/auth/login
// @desc    Login user (demo version)
// @access  Public
router.post('/login', (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required'
      });
    }

    // Find user in demo data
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

    // Generate token
    const token = generateToken(user.id);

    // Remove password from response
    const { password: _, ...userResponse } = user;

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        user: userResponse,
        token
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during login'
    });
  }
});

// @route   POST /api/auth/register
// @desc    Register user (demo version)
// @access  Public
router.post('/register', (req, res) => {
  try {
    const { firstName, lastName, email, password, userType, location } = req.body;
    
    // Basic validation
    if (!firstName || !lastName || !email || !password || !userType) {
      return res.status(400).json({
        success: false,
        message: 'All required fields must be provided'
      });
    }

    // Check if user already exists
    const existingUser = demoUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User already exists with this email'
      });
    }

    // Create new user
    const newUser = {
      id: demoUsers.length + 1,
      firstName,
      lastName,
      email: email.toLowerCase(),
      password,
      userType,
      location: location || { county: 'Nairobi', town: 'CBD' },
      providerInfo: userType === 'provider' ? req.body.providerInfo : undefined
    };

    // Add to demo users (in production, save to database)
    demoUsers.push(newUser);

    // Generate token
    const token = generateToken(newUser.id);

    // Remove password from response
    const { password: _, ...userResponse } = newUser;

    res.status(201).json({
      success: true,
      message: 'Registration successful',
      data: {
        user: userResponse,
        token
      }
    });

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during registration'
    });
  }
});

// @route   GET /api/auth/verify-token
// @desc    Verify JWT token
// @access  Private
router.get('/verify-token', (req, res) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'No token provided'
      });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'demo_jwt_secret');
    
    // Find user
    const user = demoUsers.find(u => u.id === decoded.userId);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid token or user not found'
      });
    }

    // Remove password from response
    const { password: _, ...userResponse } = user;

    res.json({
      success: true,
      data: {
        user: userResponse
      }
    });

  } catch (error) {
    console.error('Token verification error:', error);
    res.status(401).json({
      success: false,
      message: 'Invalid token'
    });
  }
});

module.exports = router;
