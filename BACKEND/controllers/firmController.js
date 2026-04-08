const Firm = require('../models/Firm');
const Vendor = require('../models/Vendor');

const multer = require('multer');
const path = require('path');

// STORAGE CONFIG
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/'); // make sure folder exists
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// ✅ ADD FIRM
const addFirmController = async (req, res) => {
  try {
    const { firmname, area, categories, region, offer } = req.body;

    const image = req.file ? req.file.filename : null;

    // fallback for demo (if auth not ready)
    const vendorId = req.vendorId || req.body.vendorId;

    if (!vendorId) {
      return res.status(400).json({ message: "Vendor ID required" });
    }

    const vendor = await Vendor.findById(vendorId);

    if (!vendor) {
      return res.status(404).json({ message: "Vendor not found" });
    }

    const firm = new Firm({
      firmname,
      area,
      categories,
      region,
      offer,
      image,
      vendor: vendor._id
    });

    await firm.save();

    vendor.firms.push(firm._id);
    await vendor.save();

    res.status(201).json({
      message: "Firm added successfully",
      firm
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// ✅ GET ALL FIRMS (for frontend)
const getAllFirms = async (req, res) => {
  try {
    const firms = await Firm.find().populate('vendor', 'name email');

    res.json(firms);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ GET SINGLE FIRM
const getFirmById = async (req, res) => {
  try {
    const firm = await Firm.findById(req.params.id).populate('vendor');

    if (!firm) {
      return res.status(404).json({ message: "Firm not found" });
    }

    res.json(firm);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// EXPORT
module.exports = {
  addFirm: [upload.single('image'), addFirmController],
  getAllFirms,
  getFirmById
};