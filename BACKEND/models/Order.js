const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({

  user: {
    type: String,
    required: true
  },

  items: [
    {
      name: {
        type: String,
        required: true
      },
      price: {
        type: Number,
        required: true
      },
      quantity: {
        type: Number,
        default: 1
      }
    }
  ],

  total: {
    type: Number,
    required: true
  },

  status: {
    type: String,
    enum: ['placed', 'preparing', 'delivered'],
    default: 'placed'
  },

  firm: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Firm'
  },

  vendor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Vendor'
  }

}, {
  timestamps: true // 🔥 adds createdAt & updatedAt
});

module.exports = mongoose.model('Order', orderSchema);