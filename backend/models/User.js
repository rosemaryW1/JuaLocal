const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
  // Basic user information
  firstName: {
    type: String,
    required: true,
    trim: true,
    maxlength: 50
  },
  lastName: {
    type: String,
    required: true,
    trim: true,
    maxlength: 50
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  phone: {
    type: String,
    required: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  
  // User type and role
  userType: {
    type: String,
    enum: ['customer', 'provider', 'both'],
    default: 'customer'
  },
  role: {
    type: String,
    enum: ['user', 'admin', 'moderator'],
    default: 'user'
  },
  
  // Profile information
  profileImage: {
    type: String,
    default: null
  },
  bio: {
    type: String,
    maxlength: 500,
    default: ''
  },
  
  // Location information
  location: {
    county: { type: String, required: true },
    town: { type: String, required: true },
    area: { type: String, default: '' },
    coordinates: {
      latitude: { type: Number, default: null },
      longitude: { type: Number, default: null }
    },
    address: { type: String, default: '' }
  },
  
  // Provider-specific information
  providerInfo: {
    businessName: { type: String, default: '' },
    businessType: {
      type: String,
      enum: ['services', 'products', 'both'],
      default: 'services'
    },
    categories: [{
      type: String,
      enum: [
        // Service categories
        'plumbing', 'electrical', 'carpentry', 'masonry', 'painting',
        'cleaning', 'gardening', 'security', 'automotive', 'tech_repair',
        // Product categories  
        'art_decor', 'fashion_textiles', 'pottery_ceramics', 'woodwork',
        'jewelry', 'food_products', 'crafts', 'furniture'
      ]
    }],
    experience: { 
      type: String,
      enum: ['beginner', 'intermediate', 'expert'],
      default: 'intermediate'
    },
    yearsOfExperience: { type: Number, default: 0 },
    skills: [{ type: String }],
    workingHours: {
      monday: { start: String, end: String, available: { type: Boolean, default: true } },
      tuesday: { start: String, end: String, available: { type: Boolean, default: true } },
      wednesday: { start: String, end: String, available: { type: Boolean, default: true } },
      thursday: { start: String, end: String, available: { type: Boolean, default: true } },
      friday: { start: String, end: String, available: { type: Boolean, default: true } },
      saturday: { start: String, end: String, available: { type: Boolean, default: true } },
      sunday: { start: String, end: String, available: { type: Boolean, default: false } }
    },
    pricing: {
      hourlyRate: { type: Number, default: 0 },
      minimumCharge: { type: Number, default: 0 },
      currency: { type: String, default: 'KES' }
    },
    portfolio: [{
      title: String,
      description: String,
      images: [String],
      completedDate: Date,
      category: String
    }],
    certifications: [{
      name: String,
      issuer: String,
      dateObtained: Date,
      expiryDate: Date,
      certificateImage: String
    }]
  },
  
  // Digital presence (.ke domain integration)
  digitalPresence: {
    preferredDomain: { type: String, default: '' },
    domainStatus: {
      type: String,
      enum: ['none', 'checking', 'available', 'taken', 'registered'],
      default: 'none'
    },
    websiteUrl: { type: String, default: '' },
    socialMedia: {
      facebook: { type: String, default: '' },
      twitter: { type: String, default: '' },
      instagram: { type: String, default: '' },
      linkedin: { type: String, default: '' }
    }
  },
  
  // Ratings and reviews
  ratings: {
    overall: { type: Number, default: 0 },
    count: { type: Number, default: 0 },
    breakdown: {
      quality: { type: Number, default: 0 },
      communication: { type: Number, default: 0 },
      punctuality: { type: Number, default: 0 },
      value: { type: Number, default: 0 }
    }
  },
  
  // Account status and verification
  isVerified: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true },
  emailVerified: { type: Boolean, default: false },
  phoneVerified: { type: Boolean, default: false },
  
  // Subscription and premium features
  subscription: {
    plan: {
      type: String,
      enum: ['free', 'basic', 'premium', 'enterprise'],
      default: 'free'
    },
    startDate: Date,
    endDate: Date,
    isActive: { type: Boolean, default: false }
  },
  
  // Statistics
  stats: {
    totalBookings: { type: Number, default: 0 },
    completedBookings: { type: Number, default: 0 },
    totalEarnings: { type: Number, default: 0 },
    responseTime: { type: Number, default: 0 }, // in hours
    completionRate: { type: Number, default: 0 } // percentage
  },
  
  // Security and preferences
  preferences: {
    notifications: {
      email: { type: Boolean, default: true },
      sms: { type: Boolean, default: true },
      push: { type: Boolean, default: true }
    },
    privacy: {
      showPhone: { type: Boolean, default: true },
      showEmail: { type: Boolean, default: false },
      showLocation: { type: Boolean, default: true }
    },
    language: { type: String, default: 'en' }
  },
  
  lastLogin: { type: Date, default: Date.now },
  passwordResetToken: String,
  passwordResetExpires: Date
}, {
  timestamps: true
});

// Index for search optimization
UserSchema.index({ 
  'location.county': 1, 
  'location.town': 1,
  'providerInfo.categories': 1,
  userType: 1,
  isActive: 1
});

UserSchema.index({ 
  'location.coordinates.latitude': 1, 
  'location.coordinates.longitude': 1 
});

UserSchema.index({ email: 1 });
UserSchema.index({ phone: 1 });

// Virtual for full name
UserSchema.virtual('fullName').get(function() {
  return `${this.firstName} ${this.lastName}`;
});

// Hash password before saving
UserSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
UserSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Update ratings method
UserSchema.methods.updateRatings = function(newRating) {
  const currentTotal = this.ratings.overall * this.ratings.count;
  this.ratings.count += 1;
  this.ratings.overall = (currentTotal + newRating) / this.ratings.count;
  return this.save();
};

// Get provider summary
UserSchema.methods.getProviderSummary = function() {
  return {
    id: this._id,
    name: this.fullName,
    businessName: this.providerInfo.businessName,
    categories: this.providerInfo.categories,
    ratings: this.ratings,
    location: {
      county: this.location.county,
      town: this.location.town
    },
    profileImage: this.profileImage,
    experience: this.providerInfo.experience,
    pricing: this.providerInfo.pricing
  };
};

module.exports = mongoose.model('User', UserSchema);
