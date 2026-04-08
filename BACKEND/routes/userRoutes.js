const express = require('express');
const router = express.Router();
const User = require('../models/user');
const jwt = require('jsonwebtoken');

const SECRET_KEY = "mysecretkey";

// 🔥 SIGNUP
router.post('/signup', async (req, res) => {
  try {
    let { name, email, password } = req.body;

    // ✅ normalize
    email = email.trim().toLowerCase();
    password = password.trim();

    const existing = await User.findOne({ email });

    if (existing) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = new User({ name, email, password });
    await user.save();

    res.json({ message: "Signup successful" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error in signup" });
  }
});


// 🔥 LOGIN
router.post('/login', async (req, res) => {
  try {
    let { email, password } = req.body;

    // ✅ normalize
    email = email.trim().toLowerCase();
    password = password.trim();

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    if (user.password !== password) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { userId: user._id },
      SECRET_KEY,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login successful",
      token,
      userId: user._id
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error in login" });
    console.log("Login:", email, password);
  }
});



module.exports = router;
