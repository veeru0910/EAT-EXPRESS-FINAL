const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({
  user: String,
  items: [
    {
      name: String,
      price: Number,
      quantity: Number
    }
  ],
  firm: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Firm'
  },
  vendor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Vendor'
  }
});

module.exports = mongoose.model('Cart', cartSchema);
