// routes/news.js
import express from 'express';
import { getNews } from '../controllers/newsController.js';
import { newsApiLimiter } from '../middleware/rateLimiter.js';

const router = express.Router();

router.get('/', newsApiLimiter, getNews);

export default router;