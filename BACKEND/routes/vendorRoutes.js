const express = require('express');
const router = express.Router();

const vendorController = require('../controllers/vendorController');
const verifyToken = require('../middlewares/verifyToken');
const upload = require('../middlewares/upload');

// ✅ Vendor registration
router.post('/register', vendorController.VendorRegister);

// ✅ Vendor login
router.post('/login', vendorController.VendorLogin);

// ✅ Get vendor profile (protected)
router.get('/profile', verifyToken, async (req, res) => {
  try {
    res.json({
      message: "Vendor profile fetched",
      vendor: req.vendor
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 🔥 NEW ROUTES

router.get('/my-firms', verifyToken, vendorController.getMyFirms);
router.post('/add-firm', verifyToken, upload.single('image'), vendorController.addFirm);

module.exports = router;