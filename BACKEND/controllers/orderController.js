// controllers/orderController.js

const Order = require('../models/Order');

const placeOrder = async (req, res) => {
  try {
    const { items, user } = req.body;

    const total = items.length; // simple demo logic

    const order = new Order({
      items,
      user,
      total
    });

    await order.save();

    res.json({
      message: "Order placed successfully",
      order
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { placeOrder };