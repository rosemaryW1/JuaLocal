const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Middleware to verify JWT token
const auth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. No token provided.'
      });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Find user
    const user = await User.findById(decoded.userId);
    if (!user || !user.isActive) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. User not found or inactive.'
      });
    }

    // Add user to request object
    req.user = user;
    next();

  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: 'Token expired. Please login again.'
      });
    }
    
    res.status(401).json({
      success: false,
      message: 'Access denied. Invalid token.'
    });
  }
};

// Middleware to check if user is a provider
const isProvider = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: 'Authentication required'
    });
  }

  if (req.user.userType !== 'provider' && req.user.userType !== 'both') {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Provider account required.'
    });
  }

  next();
};

// Middleware to check if user is an admin
const isAdmin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: 'Authentication required'
    });
  }

  if (req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Admin privileges required.'
    });
  }

  next();
};

// Middleware to check resource ownership
const checkOwnership = (resourceType) => {
  return async (req, res, next) => {
    try {
      const resourceId = req.params.id;
      
      let query = {};
      switch (resourceType) {
        case 'service':
          const Service = require('../models/Service');
          query = { _id: resourceId, provider: req.user._id };
          const service = await Service.findOne(query);
          if (!service) {
            return res.status(404).json({
              success: false,
              message: 'Service not found or access denied'
            });
          }
          break;
          
        case 'product':
          const Product = require('../models/Product');
          query = { _id: resourceId, seller: req.user._id };
          const product = await Product.findOne(query);
          if (!product) {
            return res.status(404).json({
              success: false,
              message: 'Product not found or access denied'
            });
          }
          break;
          
        case 'booking':
          const Booking = require('../models/Booking');
          query = { 
            _id: resourceId, 
            $or: [{ customer: req.user._id }, { provider: req.user._id }] 
          };
          const booking = await Booking.findOne(query);
          if (!booking) {
            return res.status(404).json({
              success: false,
              message: 'Booking not found or access denied'
            });
          }
          req.booking = booking;
          break;
          
        default:
          return res.status(500).json({
            success: false,
            message: 'Invalid resource type'
          });
      }
      
      next();
    } catch (error) {
      console.error('Ownership check error:', error);
      res.status(500).json({
        success: false,
        message: 'Server error during ownership verification'
      });
    }
  };
};

module.exports = {
  auth,
  isProvider,
  isAdmin,
  checkOwnership
};
