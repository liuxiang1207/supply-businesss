import express from 'express';
import jwt from 'jsonwebtoken';
import pool from '../db.js';

const router = express.Router();

function getBearerToken(headerValue) {
  if (!headerValue || typeof headerValue !== 'string') return null;
  const [scheme, token] = headerValue.split(' ');
  if (!scheme || !token || scheme.toLowerCase() !== 'bearer') return null;
  return token;
}

function requireAuth(req, res, next) {
  const token = getBearerToken(req.headers.authorization);
  if (!token) return res.status(401).json({ message: 'missing token' });
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    req.user = { id: Number(payload.sub) };
    next();
  } catch {
    return res.status(401).json({ message: 'invalid token' });
  }
}

function normalizeWatchList(value) {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => (typeof item === 'string' ? item.trim() : ''))
    .filter(Boolean)
    .slice(0, 100);
}

function parseJsonList(value) {
  if (!value || typeof value !== 'string') return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed)
      ? parsed.map((item) => (typeof item === 'string' ? item : '')).filter(Boolean)
      : [];
  } catch {
    return [];
  }
}

function normalizeText(value, maxLength) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

router.get('/me', requireAuth, async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT id, username, email, phone, role, status, is_verified, last_login_at, created_at, updated_at
       FROM users
       WHERE id = ?
       LIMIT 1`,
      [req.user.id]
    );
    if (!rows.length) return res.status(404).json({ message: 'user not found' });

    const user = rows[0];
    res.json({
      id: user.id,
      username: user.username,
      email: user.email,
      phone: user.phone,
      role: user.role,
      status: user.status,
      isVerified: Boolean(user.is_verified),
      lastLoginAt: user.last_login_at,
      createdAt: user.created_at,
      updatedAt: user.updated_at,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

router.put('/me', requireAuth, async (req, res) => {
  try {
    const username = normalizeText(req.body?.username, 100);
    const phone = normalizeText(req.body?.phone, 20);

    if (!username) {
      return res.status(400).json({ message: 'username is required' });
    }

    await pool.query(
      `UPDATE users
       SET username = ?, phone = ?
       WHERE id = ?`,
      [username, phone || null, req.user.id]
    );

    const [rows] = await pool.query(
      `SELECT id, username, email, phone, role, status, is_verified, last_login_at, created_at, updated_at
       FROM users
       WHERE id = ?
       LIMIT 1`,
      [req.user.id]
    );

    const user = rows[0];
    res.json({
      id: user.id,
      username: user.username,
      email: user.email,
      phone: user.phone,
      role: user.role,
      status: user.status,
      isVerified: Boolean(user.is_verified),
      lastLoginAt: user.last_login_at,
      createdAt: user.created_at,
      updatedAt: user.updated_at,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

router.get('/', requireAuth, async (_req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT id, username, email, role, status, is_verified, last_login_at, created_at
       FROM users
       ORDER BY created_at DESC`
    );
    res.json(
      rows.map((row) => ({
        id: row.id,
        username: row.username,
        email: row.email,
        role: row.role,
        status: row.status,
        isVerified: Boolean(row.is_verified),
        lastLoginAt: row.last_login_at,
        createdAt: row.created_at,
      }))
    );
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

router.get('/me/preferences', requireAuth, async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT focus_domains, focus_products, focus_companies, focus_regions, focus_keywords, updated_at
       FROM user_watch_preferences
       WHERE user_id = ?
       LIMIT 1`,
      [req.user.id]
    );

    if (!rows.length) {
      return res.json({
        focusDomains: [],
        focusProducts: [],
        focusCompanies: [],
        focusRegions: [],
        focusKeywords: [],
        updatedAt: null,
      });
    }

    const row = rows[0];
    res.json({
      focusDomains: parseJsonList(row.focus_domains),
      focusProducts: parseJsonList(row.focus_products),
      focusCompanies: parseJsonList(row.focus_companies),
      focusRegions: parseJsonList(row.focus_regions),
      focusKeywords: parseJsonList(row.focus_keywords),
      updatedAt: row.updated_at,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

router.put('/me/preferences', requireAuth, async (req, res) => {
  try {
    const focusDomains = normalizeWatchList(req.body?.focusDomains);
    const focusProducts = normalizeWatchList(req.body?.focusProducts);
    const focusCompanies = normalizeWatchList(req.body?.focusCompanies);
    const focusRegions = normalizeWatchList(req.body?.focusRegions);
    const focusKeywords = normalizeWatchList(req.body?.focusKeywords);

    await pool.query(
      `INSERT INTO user_watch_preferences (
         user_id, focus_domains, focus_products, focus_companies, focus_regions, focus_keywords
       ) VALUES (?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         focus_domains = VALUES(focus_domains),
         focus_products = VALUES(focus_products),
         focus_companies = VALUES(focus_companies),
         focus_regions = VALUES(focus_regions),
         focus_keywords = VALUES(focus_keywords)`,
      [
        req.user.id,
        JSON.stringify(focusDomains),
        JSON.stringify(focusProducts),
        JSON.stringify(focusCompanies),
        JSON.stringify(focusRegions),
        JSON.stringify(focusKeywords),
      ]
    );

    res.json({
      message: 'preferences saved',
      preferences: {
        focusDomains,
        focusProducts,
        focusCompanies,
        focusRegions,
        focusKeywords,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

export default router;
