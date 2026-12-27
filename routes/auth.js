const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const rateLimit = require('express-rate-limit');
const { getDb } = require('../db/database');

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: { error: 'Terlalu banyak percobaan login. Coba lagi nanti.' }
});

// Admin login
router.post('/admin/login', loginLimiter, async (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) {
    return res.status(400).json({ error: 'Username dan password wajib diisi.' });
  }
  const db = await getDb();
  const result = await db.execute({
    sql: 'SELECT id, username, password_hash FROM admins WHERE username = ?',
    args: [username]
  });
  if (!result.rows.length) {
    return res.status(401).json({ error: 'Username atau password salah.' });
  }
  const admin = result.rows[0];
  const ok = bcrypt.compareSync(password, admin.password_hash);
  if (!ok) {
    return res.status(401).json({ error: 'Username atau password salah.' });
  }
  const token = jwt.sign(
    { sub: admin.id, username: admin.username },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
  res.json({ token, admin: { id: admin.id, username: admin.username } });
});

// User register (opsional)
router.post('/register', async (req, res) => {
  const { username, email, password } = req.body || {};
  if (!username || !password) {
    return res.status(400).json({ error: 'Username dan password wajib.' });
  }
  const db = await getDb();
  const existing = await db.execute({
    sql: 'SELECT id FROM users WHERE username = ?',
    args: [username]
  });
  if (existing.rows.length) {
    return res.status(409).json({ error: 'Username sudah dipakai.' });
  }
  const hash = bcrypt.hashSync(password, 12);
  const ins = await db.execute({
    sql: 'INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)',
    args: [username, email || null, hash]
  });
  res.status(201).json({ id: ins.lastInsertRowid, username });
});

// User login
router.post('/login', loginLimiter, async (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) {
    return res.status(400).json({ error: 'Username dan password wajib.' });
  }
  const db = await getDb();
  const result = await db.execute({
    sql: 'SELECT id, username, email, password_hash, is_premium FROM users WHERE username = ?',
    args: [username]
  });
  if (!result.rows.length) {
    return res.status(401).json({ error: 'Username atau password salah.' });
  }
  const user = result.rows[0];
  const ok = bcrypt.compareSync(password, user.password_hash);
  if (!ok) {
    return res.status(401).json({ error: 'Username atau password salah.' });
  }
  const token = jwt.sign(
    { sub: user.id, username: user.username, is_premium: !!user.is_premium },
    process.env.JWT_SECRET,
    { expiresIn: '30d' }
  );
  res.json({
    token,
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      is_premium: !!user.is_premium
    }
  });
});

module.exports = router;
