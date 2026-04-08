const mongoose = require('mongoose');

const FirmSchema = new mongoose.Schema({
  firmname: {
    type: String,
    required: true,
    trim: true,
    unique: true
  },

  area: {
    type: String,
    required: true,
    trim: true
  },

  categories: [{
    type: String,
    enum: ['veg', 'non-veg'],
    required: true
  }],

  region: [{
    type: String,
    enum: ['north-indian', 'south-indian', 'bakery', 'chinese']
  }],

  offer: {
    type: String,
    default: "No offer"
  },

  image: {
    type: String,
    default: "default.jpg"
  },

  vendor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Vendor',
    required: true
  }

}, {
  timestamps: true // 🔥 adds createdAt & updatedAt
});

// 🔥 Index for fast search
FirmSchema.index({ firmname: 'text', area: 'text' });

module.exports = mongoose.model('Firm', FirmSchema);