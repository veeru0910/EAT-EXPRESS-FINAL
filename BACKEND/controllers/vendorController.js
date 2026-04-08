const Vendor = require('../models/Vendor');
const Firm = require('../models/Firm');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const secretKey = process.env.SECRET;

//
// ✅ REGISTER
//
const VendorRegister = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const existingUser = await Vendor.findOne({
      $or: [{ username }, { email }]
    });

    if (existingUser) {
      return res.status(400).json({ error: "Username or Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newVendor = new Vendor({
      username,
      email,
      password: hashedPassword
    });

    await newVendor.save();

    res.status(201).json({
      message: "Vendor registered successfully",
      vendorId: newVendor._id
    });

  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

//
// ✅ LOGIN
//
const VendorLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const vendor = await Vendor.findOne({ email });

    if (!vendor) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, vendor.password);

    if (!isMatch) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const token = jwt.sign(
      { vendorId: vendor._id },
      secretKey,
      { expiresIn: "1h" }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      vendorId: vendor._id,
      username: vendor.username
    });

  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

//
// 🔥 ADD FIRM
//
const addFirm = async (req, res) => {
  try {
    const { firmname, area, categories, region, offer } = req.body;

    // 🔥 image from multer
    const image = req.file ? req.file.filename : "default.jpg";

    // validation
    if (!firmname || !area || !categories) {
      return res.status(400).json({ error: "Required fields missing" });
    }

    const vendor = req.vendor;

    const newFirm = new Firm({
      firmname,
      area,
      categories,
      region,
      offer,
      image,          // 🔥 important
      vendor: vendor._id
    });

    await newFirm.save();

    vendor.firms.push(newFirm._id);
    await vendor.save();

    res.status(201).json({
      message: "Firm added successfully",
      firm: newFirm
    });

  } catch (error) {
    console.error("Add Firm Error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

//
// 🔥 GET MY FIRMS
//
const getMyFirms = async (req, res) => {
  try {
    const vendor = await Vendor.findById(req.vendor._id).populate('firms');

    res.json(vendor.firms);

  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = {
  VendorRegister,
  VendorLogin,
  addFirm,
  getMyFirms
};