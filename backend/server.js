const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config(); // Load .env file

// Import Routes
const authRoutes = require('./routes/auth');
const noteRoutes = require('./routes/notes');

const app = express();

// ==============================================
// 1. MIDDLEWARE (Order is Critical!)
// ==============================================

// Enable CORS (Allows Frontend to talk to Backend)
app.use(cors({
  origin: '*', // Allow all origins (Easiest for development)
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Parse JSON data (So req.body is not undefined)
app.use(express.json()); 

// Debug Middleware (Logs every request to the console)
app.use((req, res, next) => {
  console.log(`🔎 [${req.method}] Request to: ${req.url}`);
  next();
});

// ==============================================
// 2. DATABASE CONNECTION
// ==============================================
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mynotes_final';

mongoose.connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => {
    console.error("❌ MongoDB Connection Error:", err);
    process.exit(1); // Stop server if DB fails
  });

// ==============================================
// 3. ROUTES
// ==============================================

// Mount the Auth Routes at /api/auth
// URL becomes: http://localhost:5000/api/auth/register
app.use('/api/auth', authRoutes);

// Mount the Notes Routes at /api/notes
// URL becomes: http://localhost:5000/api/notes
app.use('/api/notes', noteRoutes);

// Root Route (Just to check if server is running)
app.get('/', (req, res) => {
  res.send('API is running...');
});

// ==============================================
// 4. START SERVER
// ==============================================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});