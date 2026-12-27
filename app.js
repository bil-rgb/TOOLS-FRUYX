require('dotenv').config();
require('express-async-errors'); // biar error di handler async otomatis ketangkep error middleware
const express = require('express');
const cors = require('cors');

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.includes('ganti_ini')) {
  throw new Error('JWT_SECRET belum di-set dengan benar di environment variable. Server berhenti demi keamanan.');
}

const app = express();
app.set('trust proxy', 1); // penting di belakang reverse proxy (Vercel/Railway/Render/dll)

app.use(cors());
app.use(express.json({ limit: '256kb' }));

app.get('/api/health', (req, res) => res.json({ ok: true }));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/tools', require('./routes/tools'));
app.use('/api/admin', require('./routes/admin'));

// File statis (index.html/style.css/script.js) ditempel sebagai module JS lewat
// public-embed/ (lihat file itu) supaya SELALU ikut ter-bundle di platform mana
// pun (Vercel sempat tidak konsisten soal ini -- lihat catatan di public-embed/index.js).
// Ditangani langsung di sini (bukan server.js/api terpisah) karena Vercel, saat
// mendeteksi ini sebagai proyek "Express framework", mengarahkan SEMUA request
// langsung ke app.js apa adanya, mengabaikan entry/rewrite kustom lain.
const STATIC_ASSETS = require('./public-embed');
app.get(/^\/(?!api\/).*/, (req, res, next) => {
  const name = req.path === '/' ? 'index.html' : req.path.replace(/^\//, '');
  const asset = STATIC_ASSETS[name];
  if (!asset) return next();
  res.setHeader('Content-Type', asset.mime);
  res.send(asset.body);
});

// error handler terakhir (menangkap error sync maupun async berkat express-async-errors)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.publicMessage || 'Terjadi kesalahan di server.' });
});

module.exports = app;
