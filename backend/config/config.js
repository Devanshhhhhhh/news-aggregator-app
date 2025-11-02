// config/config.js
import dotenv from "dotenv";
dotenv.config();

export default {
  mongoURI: process.env.MONGO_URI || 'mongodb://localhost:27017/mindfeed',
  jwtSecret: process.env.JWT_SECRET,
  gnewsApiKey: process.env.GNEWS_API_KEY
};