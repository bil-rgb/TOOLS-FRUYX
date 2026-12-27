const express = require('express');
const { getDb } = require('../db/database');

const router = express.Router();

// Publik: dipakai halaman utama buat nampilin tool-tool kustom di menu.
// is_premium ikut dikirim biar frontend bisa filter/lock.
router.get('/', async (req, res) => {
  const db = getDb();
  const result = await db.execute({
    sql: `SELECT id, name, description, icon, url, is_premium, is_active, sort_order, created_at, updated_at
          FROM tools WHERE is_active = 1 ORDER BY sort_order ASC, id ASC`
  });
  res.json(result.rows);
});

module.exports = router;
