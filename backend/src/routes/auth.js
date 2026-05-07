import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import pool from '../db.js';

const router = express.Router();

// register
router.post('/register', async (req, res) => {
  const { username, email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'email and password required' });
  try {
    const [existing] = await pool.query('SELECT id FROM users WHERE email = ? LIMIT 1', [email]);
    if (existing.length) return res.status(400).json({ message: 'email already registered' });
    const hash = await bcrypt.hash(password, 10);
    const [result] = await pool.query('INSERT INTO users (username, email, password) VALUES (?, ?, ?)', [username || email, email, hash]);
    const userId = result.insertId;
    // create token and return it so client can be logged in immediately
    const token = jwt.sign({ sub: userId }, process.env.JWT_SECRET || 'secret', { expiresIn: process.env.JWT_EXPIRES || '7d' });
    res.status(201).json({ id: userId, username: username || email, email, token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

// login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'email and password required' });
  try {
    const [rows] = await pool.query('SELECT id, username, password, status, is_verified FROM users WHERE email = ? LIMIT 1', [email]);
    if (!rows.length) return res.status(400).json({ message: 'invalid credentials' });
    const user = rows[0];
    if (user.status !== 'active') return res.status(403).json({ message: 'account disabled' });
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json({ message: 'invalid credentials' });
    const token = jwt.sign({ sub: user.id }, process.env.JWT_SECRET || 'secret', { expiresIn: process.env.JWT_EXPIRES || '7d' });
    await pool.query('UPDATE users SET last_login_at = CURRENT_TIMESTAMP, last_login_ip = ? WHERE id = ?', [req.ip, user.id]);
    res.json({
      token,
      user: {
        id: user.id,
        username: user.username,
        email,
        isVerified: Boolean(user.is_verified)
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

export default router;