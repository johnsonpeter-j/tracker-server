import jwt from 'jsonwebtoken';
import config from '../config/index.js';

export const generateToken = (payload, options = {}) => {
  return jwt.sign(payload, config.auth.jwtSecret, {
    expiresIn: config.auth.jwtExpiresIn,
    ...options
  });
};

export const verifyToken = (token) => {
  return jwt.verify(token, config.auth.jwtSecret);
};

export default {
  generateToken,
  verifyToken
};





