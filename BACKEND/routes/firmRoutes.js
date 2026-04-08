const express = require('express');
const router = express.Router();

const verifyToken = require('../middlewares/verifyToken');
const firmController = require('../controllers/firmController');

// ✅ Add firm (protected)
router.post('/add', verifyToken, firmController.addFirm);

// ✅ Get all firms (for frontend)
router.get('/', firmController.getAllFirms);

// ✅ Get single firm
router.get('/:id', firmController.getFirmById);

module.exports = router;