const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5500;

// 🔹 IMPORT ROUTES
const vendorRoutes = require('./routes/vendorRoutes');
const firmRoutes = require('./routes/firmRoutes');
const orderRoutes = require('./routes/order');
const userRoutes = require('./routes/userRoutes');

// 🔹 MIDDLEWARE
app.use(cors());
app.use(express.json());

// 🔹 STATIC FILES
app.use('/uploads', express.static('uploads'));
app.use(express.static(path.join(__dirname, '../FRONTEND')));

// 🔹 CONNECT DATABASE
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// 🔹 ROUTES
app.use('/api/vendor', vendorRoutes);
app.use('/api/firm', firmRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/users', userRoutes);

// 🔹 HOME ROUTE
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../FRONTEND/index.html'));
});

// 🔹 ERROR HANDLER
app.use((err, req, res, next) => {
  console.error("🔥 Server Error:", err.stack);
  res.status(500).json({ error: "Something went wrong" });
});

// 🔹 START SERVER
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});