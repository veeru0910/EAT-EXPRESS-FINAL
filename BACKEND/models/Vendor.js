const mongoose = require('mongoose');

const VendorSchema = new mongoose.Schema({

  username: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },

  password: {
    type: String,
    required: true
  },

  phone: {
    type: String,
    default: ""
  },

  role: {
    type: String,
    enum: ['vendor', 'admin'],
    default: 'vendor'
  },

  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },

  firms: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Firm'
  }]

}, {
  timestamps: true
});

// Hide password
VendorSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

module.exports = mongoose.model('Vendor', VendorSchema);