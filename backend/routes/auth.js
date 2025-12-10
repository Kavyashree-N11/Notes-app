const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// ==========================================
// 1. REGISTER ROUTE
// POST /api/auth/register
// ==========================================
router.post('/register', async (req, res) => {
  console.log("-----------------------------------------");
  console.log("📥 REGISTER REQUEST RECEIVED");
  console.log("DATA:", req.body); // Print the email/password sent from frontend

  try {
    const { email, password } = req.body;

    // 1. Validation
    if (!email || !password) {
      console.log("❌ FAILURE: Missing fields");
      return res.status(400).json({ message: "Please provide both email and password" });
    }

    // 2. Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.log("❌ FAILURE: User already exists");
      return res.status(400).json({ message: "User already exists" });
    }

    // 3. Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 4. Create and Save User
    const newUser = new User({
      email,
      password: hashedPassword
    });

    await newUser.save();
    
    console.log("✅ SUCCESS: User registered");
    console.log("-----------------------------------------");
    
    res.status(201).json({ message: "User registered successfully" });

  } catch (err) {
    console.error("❌ SERVER ERROR:", err.message);
    res.status(500).json({ message: "Server error: " + err.message });
  }
});

// ==========================================
// 2. LOGIN ROUTE
// POST /api/auth/login
// ==========================================
router.post('/login', async (req, res) => {
  console.log("-----------------------------------------");
  console.log("📥 LOGIN REQUEST RECEIVED");

  try {
    const { email, password } = req.body;

    // 1. Find User
    const user = await User.findOne({ email });
    if (!user) {
      console.log("❌ FAILURE: User not found");
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // 2. Check Password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      console.log("❌ FAILURE: Wrong password");
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // 3. Generate Token
    // Make sure process.env.JWT_SECRET matches your .env file
    const secret = process.env.JWT_SECRET || 'mysecretkey';
    
    const token = jwt.sign(
      { user: { id: user.id } },
      secret, 
      { expiresIn: '1h' }
    );

    console.log("✅ SUCCESS: Logged in");
    console.log("-----------------------------------------");

    res.json({ token, user: { id: user.id, email: user.email } });

  } catch (err) {
    console.error("❌ SERVER ERROR:", err.message);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;