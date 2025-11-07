import { verifyJwt } from '../utils/jwt.js';
import { User } from '../models/User.js';

export async function requireAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ')
      ? authHeader.slice(7)
      : null;
    if (!token) return res.status(401).json({ error: { message: 'Unauthorized' } });
    const decoded = verifyJwt(token);
    const user = await User.findById(decoded.sub).select('-password');
    if (!user) return res.status(401).json({ error: { message: 'Unauthorized' } });
    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ error: { message: 'Unauthorized' } });
  }
}


