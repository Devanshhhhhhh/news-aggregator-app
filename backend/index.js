// index.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import config from "./config/config.js";

// Import routes
import authRoutes from './routes/auth.js';
import newsRoutes from './routes/news.js';

dotenv.config();

const app = express();

// Connect to MongoDB
mongoose.connect(config.mongoURI)
  .then(() => console.log('MongoDB Connected...'))
  .catch(err => console.error(err.message));

// Init Middleware
const corsOptions = {
  origin: function (origin, callback) {
    const allowedOrigins = [
      process.env.FRONTEND_URL,
      'http://localhost:3000',
      'http://localhost:5173',
    ].filter(Boolean);
    
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
};

app.use(cors(corsOptions));
app.use(express.json());

// Base route
app.get("/", (req, res) => {
  res.send("Backend is running.");
});

// --- Define API Routes ---
// I've added '/api' to your routes to keep them grouped.
app.use('/api/auth', authRoutes);
app.use('/api/news', newsRoutes); // Your news route is now /api/news

// Start server
const PORT = process.env.PORT || 9000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});