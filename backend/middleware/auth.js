// middleware/auth.js
import jwt from 'jsonwebtoken';
import config from '../config/config.js';

export default (req, res, next) => {
  // Get token from header
  const authHeader = req.header('Authorization');

  // Check if no token
  if (!authHeader) {
    return res.status(401).json({ msg: 'No token, authorization denied' });
  }

  try {
    // Token is "Bearer <token>". We want the <token> part.
    const token = authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ msg: 'Token format is invalid' });
    }

    // Verify token
    const decoded = jwt.verify(token, config.jwtSecret);
    
    // Add user from payload to the request object
    req.user = decoded.user;
    next();
  } catch (err) {
    res.status(401).json({ msg: 'Token is not valid' });
  }
};