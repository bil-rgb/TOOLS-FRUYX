const express = require('express');
const { getDb } = require('../db/database');

const router = express.Router();

// Publik: dipakai halaman utama buat nampilin tool-tool kustom di menu.
// is_premium ikut dikirim biar frontend bisa bedain tool gratis vs premium.
router.get('/', async (req, res) => {
  const db = await getDb();
  const result = await db.execute(
    `SELECT id, name, category, icon, kind, endpoint, js_code, fields, is_premium
     FROM tools WHERE enabled = 1 ORDER BY created_at ASC`
  );

  const tools = result.rows.map(r => ({
    id: r.id,
    name: r.name,
    category: r.category,
    icon: r.icon,
    kind: r.kind,
    endpoint: r.endpoint,
    jsCode: r.js_code,
    fields: JSON.parse(r.fields || '[]'),
    is_premium: !!r.is_premium
  }));

  res.json({ tools });
});

module.exports = router;
