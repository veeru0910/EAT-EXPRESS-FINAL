const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const auth = require('../middlewares/auth');

// 🔥 PLACE ORDER (PROTECTED)
router.post('/place-order', auth, async (req, res) => {
  try {
    const userId = req.userId;
    const { items } = req.body;

    // Check cart
    if (!items || items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    let total = 0;

    // Convert prices + calculate total
    const formattedItems = items.map(item => {
      let price = typeof item.price === "string"
        ? parseInt(item.price.replace('₹', ''))
        : item.price;

      let quantity = item.quantity || 1;

      total += price * quantity;

      return {
        name: item.name,
        price: price,
        quantity: quantity
      };
    });

    // Create order
    const order = new Order({
      user: userId,
      items: formattedItems,
      total: total
    });

    // Save
    await order.save();

    res.json({
      message: "Order placed successfully",
      order
    });

  } catch (error) {
    console.error("Order Error:", error);
    res.status(500).json({
      message: "Error placing order",
      error: error.message
    });
  }
});


// 🔥 GET USER ORDERS (PROTECTED)
router.get('/user', auth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.userId })
      .sort({ createdAt: -1 });

    res.json(orders);

  } catch (error) {
    console.error("Fetch Orders Error:", error);
    res.status(500).json({
      message: "Error fetching orders"
    });
  }
});

module.exports = router;
