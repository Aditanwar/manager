import jwt from 'jsonwebtoken';
import { config } from '../config.js';

export function signJwt(payload, options = {}) {
  return jwt.sign(payload, config.JWT_SECRET, { expiresIn: '7d', ...options });
}

export function verifyJwt(token) {
  return jwt.verify(token, config.JWT_SECRET);
}


