const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema({
  // Booking type
  type: {
    type: String,
    enum: ['service', 'product'],
    required: true
  },
  
  // References
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  provider: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  service: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Service',
    required: function() { return this.type === 'service'; }
  },
  
  // For product orders
  products: [{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: function() { return this.type === 'product'; }
    },
    quantity: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true },
    customization: [{
      option: String,
      value: String,
      additionalCost: { type: Number, default: 0 }
    }]
  }],
  
  // Booking details
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true,
    maxlength: 1000
  },
  
  // Scheduling (for services)
  schedule: {
    preferredDate: {
      type: Date,
      required: function() { return this.type === 'service'; }
    },
    preferredTime: {
      start: String, // "09:00"
      end: String    // "11:00"
    },
    confirmedDateTime: Date,
    duration: { type: Number, default: 1 }, // hours
    isFlexible: { type: Boolean, default: false },
    alternativeDates: [Date]
  },
  
  // Location
  location: {
    type: {
      type: String,
      enum: ['customer_location', 'provider_location', 'pickup', 'delivery'],
      required: true
    },
    address: {
      street: String,
      area: String,
      town: String,
      county: String,
      postalCode: String,
      country: { type: String, default: 'Kenya' }
    },
    coordinates: {
      latitude: Number,
      longitude: Number
    },
    instructions: String,
    landmark: String
  },
  
  // Contact information
  contact: {
    phone: { type: String, required: true },
    email: String,
    preferredMethod: {
      type: String,
      enum: ['phone', 'email', 'sms', 'whatsapp'],
      default: 'phone'
    }
  },
  
  // Pricing breakdown
  pricing: {
    subtotal: { type: Number, required: true },
    taxes: { type: Number, default: 0 },
    fees: [{
      type: { type: String, required: true },
      amount: { type: Number, required: true },
      description: String
    }],
    discounts: [{
      type: { type: String, required: true },
      amount: { type: Number, required: true },
      description: String
    }],
    total: { type: Number, required: true },
    currency: { type: String, default: 'KES' }
  },
  
  // Payment information
  payment: {
    method: {
      type: String,
      enum: ['mpesa', 'airtel_money', 'card', 'cash', 'bank_transfer'],
      required: true
    },
    status: {
      type: String,
      enum: ['pending', 'processing', 'completed', 'failed', 'refunded', 'partial_refund'],
      default: 'pending'
    },
    transactionId: String,
    reference: String,
    paidAmount: { type: Number, default: 0 },
    paidAt: Date,
    refundAmount: { type: Number, default: 0 },
    refundedAt: Date
  },
  
  // Booking status and timeline
  status: {
    type: String,
    enum: [
      'pending',           // Awaiting provider response
      'confirmed',         // Provider confirmed
      'in_progress',       // Work started
      'completed',         // Work finished
      'cancelled',         // Cancelled by either party
      'no_show',          // Customer didn't show up
      'provider_no_show', // Provider didn't show up
      'disputed',         // Under dispute
      'refunded'          // Refunded
    ],
    default: 'pending'
  },
  
  timeline: [{
    status: String,
    timestamp: { type: Date, default: Date.now },
    note: String,
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  }],
  
  // Service-specific fields
  serviceDetails: {
    requirements: String,
    preparation: String,
    toolsRequired: [String],
    materialsRequired: [String],
    accessInstructions: String,
    specialRequests: String
  },
  
  // Product order specific fields
  orderDetails: {
    shippingMethod: String,
    trackingNumber: String,
    estimatedDelivery: Date,
    actualDelivery: Date,
    deliveryInstructions: String,
    giftMessage: String,
    isGift: { type: Boolean, default: false }
  },
  
  // Communication
  messages: [{
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    message: { type: String, required: true },
    timestamp: { type: Date, default: Date.now },
    isRead: { type: Boolean, default: false },
    attachments: [String]
  }],
  
  // Quality assurance
  quality: {
    photos: {
      before: [String],
      during: [String],
      after: [String]
    },
    customerSatisfaction: {
      rating: { type: Number, min: 1, max: 5 },
      feedback: String,
      wouldRecommend: Boolean,
      submittedAt: Date
    },
    providerNotes: String
  },
  
  // Emergency and priority
  priority: {
    type: String,
    enum: ['low', 'normal', 'high', 'emergency'],
    default: 'normal'
  },
  
  isEmergency: {
    type: Boolean,
    default: false
  },
  
  // Cancellation
  cancellation: {
    reason: String,
    cancelledBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    cancelledAt: Date,
    refundEligible: { type: Boolean, default: true },
    cancellationFee: { type: Number, default: 0 }
  },
  
  // Follow-up and warranty
  followUp: {
    warrantyPeriod: { type: Number, default: 30 }, // days
    followUpDate: Date,
    warrantyExpiry: Date,
    followUpCompleted: { type: Boolean, default: false }
  }
}, {
  timestamps: true
});

// Indexes for efficient queries
BookingSchema.index({ 
  customer: 1, 
  status: 1, 
  createdAt: -1 
});

BookingSchema.index({ 
  provider: 1, 
  status: 1, 
  'schedule.preferredDate': 1 
});

BookingSchema.index({ 
  type: 1, 
  status: 1,
  'schedule.preferredDate': 1
});

BookingSchema.index({ 
  'payment.status': 1,
  'payment.method': 1
});

BookingSchema.index({
  'location.coordinates.latitude': 1,
  'location.coordinates.longitude': 1
});

// Virtual for booking duration
BookingSchema.virtual('durationFormatted').get(function() {
  if (this.type === 'product') return 'N/A';
  
  const hours = this.schedule.duration;
  if (hours < 1) return `${Math.round(hours * 60)} minutes`;
  if (hours === 1) return '1 hour';
  return `${hours} hours`;
});

// Virtual for total order value
BookingSchema.virtual('orderValue').get(function() {
  if (this.type === 'service') return this.pricing.total;
  
  return this.products.reduce((total, item) => {
    return total + (item.price * item.quantity);
  }, 0);
});

// Method to add timeline entry
BookingSchema.methods.addTimelineEntry = function(status, note, updatedBy) {
  this.timeline.push({
    status,
    note,
    updatedBy,
    timestamp: new Date()
  });
  
  this.status = status;
  return this.save();
};

// Method to add message
BookingSchema.methods.addMessage = function(sender, message, attachments = []) {
  this.messages.push({
    sender,
    message,
    attachments,
    timestamp: new Date()
  });
  
  return this.save();
};

// Method to calculate final total
BookingSchema.methods.calculateTotal = function() {
  let subtotal = this.pricing.subtotal;
  
  // Add fees
  const totalFees = this.pricing.fees.reduce((sum, fee) => sum + fee.amount, 0);
  
  // Subtract discounts
  const totalDiscounts = this.pricing.discounts.reduce((sum, discount) => sum + discount.amount, 0);
  
  // Add taxes
  const taxes = this.pricing.taxes;
  
  this.pricing.total = subtotal + totalFees + taxes - totalDiscounts;
  return this.pricing.total;
};

// Method to check if booking is modifiable
BookingSchema.methods.isModifiable = function() {
  return ['pending', 'confirmed'].includes(this.status);
};

// Method to check if booking is cancellable
BookingSchema.methods.isCancellable = function() {
  if (this.status === 'completed' || this.status === 'cancelled') return false;
  
  // For services, check if it's not too close to appointment time
  if (this.type === 'service' && this.schedule.confirmedDateTime) {
    const hoursUntilAppointment = (this.schedule.confirmedDateTime - new Date()) / (1000 * 60 * 60);
    return hoursUntilAppointment > 24; // 24 hours notice required
  }
  
  return true;
};

// Method to generate booking reference
BookingSchema.methods.generateReference = function() {
  const prefix = this.type === 'service' ? 'SRV' : 'ORD';
  const timestamp = Date.now().toString().slice(-6);
  const random = Math.random().toString(36).substring(2, 5).toUpperCase();
  
  return `${prefix}-${timestamp}-${random}`;
};

// Pre-save middleware
BookingSchema.pre('save', function(next) {
  // Generate reference if not exists
  if (!this.reference) {
    this.reference = this.generateReference();
  }
  
  // Set warranty expiry for services
  if (this.type === 'service' && this.status === 'completed' && !this.followUp.warrantyExpiry) {
    this.followUp.warrantyExpiry = new Date(Date.now() + this.followUp.warrantyPeriod * 24 * 60 * 60 * 1000);
  }
  
  // Calculate total if not set
  if (this.pricing.total === 0) {
    this.calculateTotal();
  }
  
  next();
});

module.exports = mongoose.model('Booking', BookingSchema);
