const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const rateLimit = require('express-rate-limit');
const { getDb } = require('../db/database');
const { requireAdmin } = require('../middleware/auth');

const router = express.Router();

// Batasi percobaan login: maks 10x per 15 menit per IP, biar gak gampang di-brute-force.
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Terlalu banyak percobaan login. Coba lagi beberapa menit lagi.' }
});

const registerLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Terlalu banyak percobaan daftar. Coba lagi beberapa menit lagi.' }
});

// ===== ADMIN LOGIN (tetap sama) =====
router.post('/login', loginLimiter, async (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) {
    return res.status(400).json({ error: 'Username dan password wajib diisi.' });
  }

  const db = await getDb();
  const result = await db.execute({ sql: 'SELECT * FROM admins WHERE username = ?', args: [String(username).trim()] });
  const admin = result.rows[0];

  const invalid = () => res.status(401).json({ error: 'Username atau password salah.' });
  if (!admin) return invalid();

  const ok = bcrypt.compareSync(String(password), admin.password_hash);
  if (!ok) return invalid();

  const token = jwt.sign(
    { sub: admin.id, username: admin.username, role: 'admin' },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
  res.json({ token, username: admin.username, role: 'admin' });
});

// Dipakai frontend buat cek token yang tersimpan masih valid apa engga
router.get('/me', requireAdmin, (req, res) => {
  res.json({ username: req.admin.username, role: 'admin' });
});

// Ganti password admin (butuh login)
router.post('/change-password', requireAdmin, async (req, res) => {
  const { currentPassword, newPassword } = req.body || {};
  if (!currentPassword || !newPassword) {
    return res.status(400).json({ error: 'Password lama & baru wajib diisi.' });
  }
  if (String(newPassword).length < 8) {
    return res.status(400).json({ error: 'Password baru minimal 8 karakter.' });
  }
  const db = await getDb();
  const result = await db.execute({ sql: 'SELECT * FROM admins WHERE id = ?', args: [req.admin.id] });
  const admin = result.rows[0];
  if (!admin || !bcrypt.compareSync(String(currentPassword), admin.password_hash)) {
    return res.status(401).json({ error: 'Password lama salah.' });
  }
  const hash = bcrypt.hashSync(String(newPassword), 12);
  await db.execute({ sql: 'UPDATE admins SET password_hash = ? WHERE id = ?', args: [hash, admin.id] });
  res.json({ ok: true });
});

// ===== USER REGISTER (baru) =====
router.post('/register', registerLimiter, async (req, res) => {
  const { username, password, email } = req.body || {};
  if (!username || !password) {
    return res.status(400).json({ error: 'Username dan password wajib diisi.' });
  }
  const uname = String(username).trim().toLowerCase();
  if (uname.length < 3) {
    return res.status(400).json({ error: 'Username minimal 3 karakter.' });
  }
  if (String(password).length < 6) {
    return res.status(400).json({ error: 'Password minimal 6 karakter.' });
  }

  const db = await getDb();

  // Cek apakah username sudah dipakai di users atau admins
  const existUser = await db.execute({ sql: 'SELECT id FROM users WHERE username = ?', args: [uname] });
  if (existUser.rows.length) {
    return res.status(409).json({ error: 'Username sudah dipakai.' });
  }
  const existAdmin = await db.execute({ sql: 'SELECT id FROM admins WHERE username = ?', args: [uname] });
  if (existAdmin.rows.length) {
    return res.status(409).json({ error: 'Username sudah dipakai.' });
  }

  const hash = bcrypt.hashSync(String(password), 12);
  const result = await db.execute({
    sql: 'INSERT INTO users (username, email, password_hash, is_premium) VALUES (?, ?, ?, 0)',
    args: [uname, email ? String(email).trim() : null, hash]
  });

  const userId = Number(result.lastInsertRowid);
  const token = jwt.sign(
    { sub: userId, username: uname, role: 'user' },
    process.env.JWT_SECRET,
    { expiresIn: '30d' }
  );

  res.status(201).json({
    token,
    username: uname,
    role: 'user',
    is_premium: false
  });
});

// ===== USER LOGIN (baru) =====
router.post('/user-login', loginLimiter, async (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) {
    return res.status(400).json({ error: 'Username dan password wajib diisi.' });
  }

  const db = await getDb();
  const result = await db.execute({
    sql: 'SELECT * FROM users WHERE username = ?',
    args: [String(username).trim().toLowerCase()]
  });
  const user = result.rows[0];

  if (!user || !bcrypt.compareSync(String(password), user.password_hash)) {
    return res.status(401).json({ error: 'Username atau password salah.' });
  }

  const token = jwt.sign(
    { sub: user.id, username: user.username, role: 'user' },
    process.env.JWT_SECRET,
    { expiresIn: '30d' }
  );

  res.json({
    token,
    username: user.username,
    role: 'user',
    is_premium: !!user.is_premium
  });
});

module.exports = router;
