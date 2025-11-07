import { User } from '../models/User.js';
import { signJwt } from '../utils/jwt.js';

export async function register(req, res, next) {
  try {
    const { name, email, password } = req.body;
    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ error: { message: 'Email already in use' } });
    const user = await User.create({ name, email, password });
    const token = signJwt({ sub: user._id.toString() });
    const safeUser = { id: user._id, name: user.name, email: user.email };
    res.status(201).json({ user: safeUser, token });
  } catch (err) {
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ error: { message: 'Invalid credentials' } });
    const ok = await user.comparePassword(password);
    if (!ok) return res.status(401).json({ error: { message: 'Invalid credentials' } });
    const token = signJwt({ sub: user._id.toString() });
    const safeUser = { id: user._id, name: user.name, email: user.email };
    res.json({ user: safeUser, token });
  } catch (err) {
    next(err);
  }
}

export async function me(req, res) {
  const user = req.user;
  res.json({ user });
}


