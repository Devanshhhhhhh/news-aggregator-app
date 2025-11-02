// routes/auth.js
import express from 'express';
import { register, login, getMe } from '../controllers/authController.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

// @route   POST /api/auth/register
router.post('/register', register);

// @route   POST /api/auth/login
router.post('/login', login);

// @route   GET /api/auth/me
// @desc    Get current user's profile (this is a protected route)
router.get('/me', authMiddleware, getMe);

export default router;