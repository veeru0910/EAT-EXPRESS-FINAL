const Vendor = require('../models/Vendor');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const secretKey = process.env.SECRET;

const verifyToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ error: "Token missing" });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, secretKey);

    const vendor = await Vendor.findById(decoded.vendorId);

    if (!vendor) {
      return res.status(401).json({ error: "Vendor not found" });
    }

    // 🔥 attach vendor
    req.vendor = vendor;

    next();

  } catch (error) {
    return res.status(401).json({ error: "Invalid token" });
  }
};

module.exports = verifyToken;