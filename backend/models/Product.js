const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  // Basic product information
  name: {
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
  
  // Product creator/seller reference
  seller: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  // Product categorization
  category: {
    type: String,
    required: true,
    enum: [
      'art_decor', 'fashion_textiles', 'pottery_ceramics', 'woodwork',
      'jewelry', 'food_products', 'crafts', 'furniture'
    ]
  },
  subcategory: {
    type: String,
    default: ''
  },
  tags: [{ type: String }],
  
  // Pricing and inventory
  pricing: {
    price: {
      type: Number,
      required: true,
      min: 0
    },
    currency: {
      type: String,
      default: 'KES'
    },
    discount: {
      percentage: { type: Number, default: 0 },
      validUntil: { type: Date },
      isActive: { type: Boolean, default: false }
    }
  },
  
  inventory: {
    stock: {
      type: Number,
      required: true,
      min: 0
    },
    stockStatus: {
      type: String,
      enum: ['in_stock', 'low_stock', 'out_of_stock', 'pre_order'],
      default: 'in_stock'
    },
    lowStockThreshold: {
      type: Number,
      default: 5
    },
    allowBackorders: {
      type: Boolean,
      default: false
    }
  },
  
  // Product specifications
  specifications: {
    dimensions: {
      length: { type: Number },
      width: { type: Number },
      height: { type: Number },
      unit: { type: String, default: 'cm' }
    },
    weight: {
      value: { type: Number },
      unit: { type: String, default: 'kg' }
    },
    materials: [{ type: String }],
    colors: [{ type: String }],
    sizes: [{ type: String }],
    style: { type: String, default: '' },
    origin: { type: String, default: 'Kenya' }
  },
  
  // Media gallery
  images: [{
    url: String,
    alt: String,
    caption: String,
    isPrimary: { type: Boolean, default: false },
    order: { type: Number, default: 0 }
  }],
  
  videos: [{
    url: String,
    title: String,
    description: String,
    thumbnail: String
  }],
  
  // Customization options
  customization: {
    isCustomizable: { type: Boolean, default: false },
    options: [{
      name: String,
      type: { type: String, enum: ['text', 'color', 'size', 'material'] },
      required: { type: Boolean, default: false },
      options: [String], // Available choices
      additionalCost: { type: Number, default: 0 }
    }],
    turnaroundTime: {
      min: { type: Number, default: 1 }, // days
      max: { type: Number, default: 7 }
    }
  },
  
  // Shipping and delivery
  shipping: {
    methods: [{
      name: { type: String, required: true },
      cost: { type: Number, required: true },
      estimatedDays: {
        min: { type: Number, default: 1 },
        max: { type: Number, default: 7 }
      },
      description: String
    }],
    freeShippingThreshold: { type: Number, default: 0 },
    handlingTime: {
      min: { type: Number, default: 1 }, // days
      max: { type: Number, default: 3 }
    },
    canPickup: { type: Boolean, default: true },
    pickupLocation: {
      address: String,
      coordinates: {
        latitude: Number,
        longitude: Number
      }
    }
  },
  
  // Product metrics and performance
  stats: {
    views: { type: Number, default: 0 },
    likes: { type: Number, default: 0 },
    shares: { type: Number, default: 0 },
    totalOrders: { type: Number, default: 0 },
    totalRevenue: { type: Number, default: 0 },
    averageRating: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 },
    conversionRate: { type: Number, default: 0 } // percentage
  },
  
  // Quality and authenticity
  quality: {
    isHandmade: { type: Boolean, default: true },
    isOrganic: { type: Boolean, default: false },
    isFairTrade: { type: Boolean, default: false },
    certifications: [{ type: String }],
    qualityGrade: {
      type: String,
      enum: ['premium', 'standard', 'economy'],
      default: 'standard'
    }
  },
  
  // Product status
  status: {
    type: String,
    enum: ['active', 'inactive', 'draft', 'archived', 'pending_approval'],
    default: 'draft'
  },
  
  // SEO and marketing
  seo: {
    slug: { type: String, unique: true, sparse: true },
    metaTitle: String,
    metaDescription: String,
    keywords: [String]
  },
  
  // Featured and promotion
  promotion: {
    isFeatured: { type: Boolean, default: false },
    isPromoted: { type: Boolean, default: false },
    promotionExpiry: Date,
    featuredExpiry: Date
  },
  
  // Seasonal and availability
  availability: {
    isSeasonalItem: { type: Boolean, default: false },
    availableFrom: Date,
    availableUntil: Date,
    isLimitedEdition: { type: Boolean, default: false },
    maxQuantityPerOrder: { type: Number, default: 10 }
  }
}, {
  timestamps: true
});

// Indexes for search and performance
ProductSchema.index({ 
  category: 1, 
  status: 1,
  'stats.averageRating': -1,
  'promotion.isFeatured': -1
});

ProductSchema.index({ 
  seller: 1, 
  status: 1,
  createdAt: -1
});

ProductSchema.index({ 
  name: 'text', 
  description: 'text', 
  tags: 'text',
  'specifications.materials': 'text'
});

ProductSchema.index({ 'seo.slug': 1 });
ProductSchema.index({ 'pricing.price': 1 });
ProductSchema.index({ 'inventory.stockStatus': 1 });

// Virtual for discounted price
ProductSchema.virtual('discountedPrice').get(function() {
  if (this.pricing.discount.isActive && 
      this.pricing.discount.validUntil > new Date()) {
    return this.pricing.price * (1 - this.pricing.discount.percentage / 100);
  }
  return this.pricing.price;
});

// Virtual for availability status
ProductSchema.virtual('isAvailable').get(function() {
  if (this.status !== 'active') return false;
  if (this.inventory.stock <= 0 && !this.inventory.allowBackorders) return false;
  if (this.availability.availableFrom && this.availability.availableFrom > new Date()) return false;
  if (this.availability.availableUntil && this.availability.availableUntil < new Date()) return false;
  return true;
});

// Update stock after order
ProductSchema.methods.updateStock = function(quantity, operation = 'decrease') {
  if (operation === 'decrease') {
    this.inventory.stock = Math.max(0, this.inventory.stock - quantity);
  } else {
    this.inventory.stock += quantity;
  }
  
  // Update stock status
  if (this.inventory.stock === 0) {
    this.inventory.stockStatus = 'out_of_stock';
  } else if (this.inventory.stock <= this.inventory.lowStockThreshold) {
    this.inventory.stockStatus = 'low_stock';
  } else {
    this.inventory.stockStatus = 'in_stock';
  }
  
  return this.save();
};

// Calculate shipping cost
ProductSchema.methods.calculateShipping = function(method, orderTotal) {
  const shippingMethod = this.shipping.methods.find(m => m.name === method);
  if (!shippingMethod) return 0;
  
  // Free shipping if order meets threshold
  if (this.shipping.freeShippingThreshold > 0 && 
      orderTotal >= this.shipping.freeShippingThreshold) {
    return 0;
  }
  
  return shippingMethod.cost;
};

// Update product stats
ProductSchema.methods.updateStats = function(type, value = 1) {
  switch (type) {
    case 'view':
      this.stats.views += value;
      break;
    case 'like':
      this.stats.likes += value;
      break;
    case 'share':
      this.stats.shares += value;
      break;
    case 'order':
      this.stats.totalOrders += value;
      this.stats.conversionRate = (this.stats.totalOrders / this.stats.views) * 100;
      break;
    case 'revenue':
      this.stats.totalRevenue += value;
      break;
    case 'rating':
      const currentTotal = this.stats.averageRating * this.stats.reviewCount;
      this.stats.reviewCount += 1;
      this.stats.averageRating = (currentTotal + value) / this.stats.reviewCount;
      break;
  }
  
  return this.save();
};

// Generate SEO slug
ProductSchema.methods.generateSlug = function() {
  const slug = this.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
  
  this.seo.slug = `${slug}-${this._id.toString().slice(-6)}`;
  return this.seo.slug;
};

// Pre-save middleware
ProductSchema.pre('save', function(next) {
  // Generate slug if not exists
  if (!this.seo.slug) {
    this.generateSlug();
  }
  
  // Set meta title if not provided
  if (!this.seo.metaTitle) {
    this.seo.metaTitle = this.name;
  }
  
  next();
});

module.exports = mongoose.model('Product', ProductSchema);
