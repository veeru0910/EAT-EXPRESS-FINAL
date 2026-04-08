const jwt = require('jsonwebtoken');

const SECRET_KEY = "mysecretkey";

module.exports = (req, res, next) => {
  try {
    const token = req.headers.authorization;

    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }

    const decoded = jwt.verify(token, SECRET_KEY);

    req.userId = decoded.userId;

    next();

  } catch (error) {
    res.status(401).json({ message: "Invalid token" });
  }
};
