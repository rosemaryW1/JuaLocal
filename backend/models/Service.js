const mongoose = require('mongoose');

const ServiceSchema = new mongoose.Schema({
  // Basic service information
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  description: {
    type: String,
    required: true,
    maxlength: 1000
  },
  
  // Service provider reference
  provider: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  // Service categorization
  category: {
    type: String,
    required: true,
    enum: [
      'plumbing', 'electrical', 'carpentry', 'masonry', 'painting',
      'cleaning', 'gardening', 'security', 'automotive', 'tech_repair'
    ]
  },
  subcategory: {
    type: String,
    default: ''
  },
  tags: [{ type: String }],
  
  // Pricing information
  pricing: {
    type: {
      type: String,
      enum: ['hourly', 'fixed', 'negotiable', 'quote'],
      default: 'hourly'
    },
    amount: {
      type: Number,
      required: true,
      min: 0
    },
    currency: {
      type: String,
      default: 'KES'
    },
    minimumCharge: {
      type: Number,
      default: 0
    }
  },
  
  // Service details
  duration: {
    estimated: {
      type: Number, // in hours
      default: 1
    },
    unit: {
      type: String,
      enum: ['hours', 'days', 'weeks'],
      default: 'hours'
    }
  },
  
  // Service availability
  availability: {
    schedule: {
      type: String,
      enum: ['flexible', 'business_hours', 'weekends', 'evenings', 'custom'],
      default: 'business_hours'
    },
    advanceNotice: {
      type: Number, // hours needed in advance
      default: 24
    },
    maxBookingsPerDay: {
      type: Number,
      default: 5
    }
  },
  
  // Location and service area
  serviceArea: {
    counties: [{ type: String }],
    towns: [{ type: String }],
    maxDistance: { type: Number, default: 50 }, // km radius
    travelFee: {
      type: Number,
      default: 0
    },
    coordinates: {
      latitude: { type: Number },
      longitude: { type: Number }
    }
  },
  
  // Media and portfolio
  images: [{
    url: String,
    caption: String,
    isPrimary: { type: Boolean, default: false }
  }],
  
  // Requirements and conditions
  requirements: {
    tools: [{ type: String }], // Tools provider brings
    materials: [{ type: String }], // Materials customer should provide
    preparation: { type: String, default: '' }, // Site preparation needed
    access: { type: String, default: '' } // Access requirements
  },
  
  // Service metrics
  stats: {
    totalBookings: { type: Number, default: 0 },
    completedBookings: { type: Number, default: 0 },
    averageRating: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 },
    responseRate: { type: Number, default: 100 }, // percentage
    completionRate: { type: Number, default: 0 } // percentage
  },
  
  // Service status
  status: {
    type: String,
    enum: ['active', 'paused', 'inactive', 'draft'],
    default: 'draft'
  },
  
  // Emergency service
  isEmergency: {
    type: Boolean,
    default: false
  },
  
  // Featured/promoted
  isFeatured: {
    type: Boolean,
    default: false
  },
  
  // Quality assurance
  qualityChecks: {
    backgroundVerified: { type: Boolean, default: false },
    insuranceVerified: { type: Boolean, default: false },
    licenseVerified: { type: Boolean, default: false }
  }
}, {
  timestamps: true
});

// Indexes for search and filtering
ServiceSchema.index({ 
  category: 1, 
  'serviceArea.counties': 1,
  'serviceArea.towns': 1,
  status: 1,
  'stats.averageRating': -1
});

ServiceSchema.index({ 
  'serviceArea.coordinates.latitude': 1, 
  'serviceArea.coordinates.longitude': 1 
});

ServiceSchema.index({ 
  title: 'text', 
  description: 'text', 
  tags: 'text' 
});

ServiceSchema.index({ provider: 1, status: 1 });
ServiceSchema.index({ isFeatured: -1, 'stats.averageRating': -1 });

// Virtual for average response time
ServiceSchema.virtual('responseTimeFormatted').get(function() {
  if (this.stats.responseTime < 1) return 'Less than 1 hour';
  if (this.stats.responseTime < 24) return `${Math.round(this.stats.responseTime)} hours`;
  return `${Math.round(this.stats.responseTime / 24)} days`;
});

// Method to check if service is available in location
ServiceSchema.methods.isAvailableInLocation = function(county, town) {
  return this.serviceArea.counties.includes(county) || 
         this.serviceArea.towns.includes(town);
};

// Method to calculate distance-based pricing
ServiceSchema.methods.calculateTotalPrice = function(hours, distance) {
  let basePrice = this.pricing.type === 'hourly' ? 
    this.pricing.amount * hours : this.pricing.amount;
  
  // Add travel fee if distance exceeds free range (assumed 5km)
  const travelFee = distance > 5 ? this.serviceArea.travelFee : 0;
  
  return Math.max(basePrice + travelFee, this.pricing.minimumCharge);
};

// Update service stats
ServiceSchema.methods.updateStats = function(booking, rating) {
  this.stats.totalBookings += 1;
  if (booking.status === 'completed') {
    this.stats.completedBookings += 1;
    this.stats.completionRate = (this.stats.completedBookings / this.stats.totalBookings) * 100;
  }
  
  if (rating) {
    const currentTotal = this.stats.averageRating * this.stats.reviewCount;
    this.stats.reviewCount += 1;
    this.stats.averageRating = (currentTotal + rating) / this.stats.reviewCount;
  }
  
  return this.save();
};

module.exports = mongoose.model('Service', ServiceSchema);
