const express = require('express');
const crypto = require('crypto');
const { getDb } = require('../db/database');
const { requireAdmin } = require('../middleware/auth');

const router = express.Router();
router.use(requireAdmin); // semua route di bawah ini wajib login

const VALID_KINDS = ['json', 'img', 'customjs'];

function slugify(s) {
  return String(s || 'tool').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-+|-+$)/g, '') || 'tool';
}

function validateBody(b, { partial = false } = {}) {
  const errors = [];
  if (!partial || b.name !== undefined) {
    if (!b.name || !String(b.name).trim()) errors.push('Nama tool wajib diisi.');
  }
  if (!partial || b.category !== undefined) {
    if (!b.category || !String(b.category).trim()) errors.push('Kategori wajib diisi.');
  }
  if (!partial || b.kind !== undefined) {
    if (!VALID_KINDS.includes(b.kind)) errors.push('Jenis tool harus json, img, atau customjs.');
  }
  if (b.fields !== undefined) {
    if (!Array.isArray(b.fields)) errors.push('Fields harus berupa array.');
  }
  const kind = b.kind;
  if (kind === 'customjs') {
    if (!partial || b.jsCode !== undefined) {
      if (!b.jsCode || !String(b.jsCode).trim()) errors.push('Kode JavaScript wajib diisi untuk jenis customjs.');
      else {
        try {
          // Pakai AsyncFunction (bukan Function biasa) supaya validasi ini konsisten
          // dengan cara kode ini sungguhan dijalankan di browser (lihat customJsTool
          // di public/script.js), yang mendukung top-level `await`.
          const AsyncFunction = Object.getPrototypeOf(async function(){}).constructor;
          new AsyncFunction('v', 'esc', b.jsCode);
        }
        catch (e) { errors.push('Kode JavaScript error: ' + e.message); }
      }
    }
  } else if (kind === 'json' || kind === 'img') {
    if (!partial || b.endpoint !== undefined) {
      if (!b.endpoint || !String(b.endpoint).trim()) errors.push('Endpoint wajib diisi untuk jenis json/img.');
    }
  }
  return errors;
}

function toJson(row) {
  return {
    ...row,
    fields: JSON.parse(row.fields || '[]'),
    enabled: !!row.enabled,
    is_premium: !!row.is_premium
  };
}

// Daftar semua tool (termasuk yang nonaktif) buat ditampilkan di panel admin
router.get('/tools', async (req, res) => {
  const db = await getDb();
  const result = await db.execute('SELECT * FROM tools ORDER BY created_at DESC');
  res.json({ tools: result.rows.map(toJson) });
});

router.post('/tools', async (req, res) => {
  const b = req.body || {};
  const errors = validateBody(b);
  if (errors.length) return res.status(400).json({ error: errors.join(' ') });

  const db = await getDb();
  const id = 'ct-' + slugify(b.name) + '-' + crypto.randomBytes(4).toString('hex');
  const isPremium = b.is_premium ? 1 : 0;
  await db.execute({
    sql: `INSERT INTO tools (id, name, category, icon, kind, endpoint, js_code, fields, enabled, is_premium, created_by)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)`,
    args: [
      id, String(b.name).trim(), String(b.category).trim(), String(b.icon || 'layers').trim(),
      b.kind, String(b.endpoint || ''), String(b.jsCode || ''), JSON.stringify(b.fields || []),
      isPremium, req.admin.username
    ]
  });
  const result = await db.execute({ sql: 'SELECT * FROM tools WHERE id = ?', args: [id] });
  res.status(201).json({ tool: toJson(result.rows[0]) });
});

router.put('/tools/:id', async (req, res) => {
  const db = await getDb();
  const existingResult = await db.execute({ sql: 'SELECT * FROM tools WHERE id = ?', args: [req.params.id] });
  const existing = existingResult.rows[0];
  if (!existing) return res.status(404).json({ error: 'Tool tidak ditemukan.' });

  const b = req.body || {};
  const errors = validateBody(b, { partial: true });
  if (errors.length) return res.status(400).json({ error: errors.join(' ') });

  const merged = {
    name: b.name !== undefined ? String(b.name).trim() : existing.name,
    category: b.category !== undefined ? String(b.category).trim() : existing.category,
    icon: b.icon !== undefined ? (String(b.icon).trim() || 'layers') : existing.icon,
    kind: b.kind !== undefined ? b.kind : existing.kind,
    endpoint: b.endpoint !== undefined ? String(b.endpoint) : existing.endpoint,
    js_code: b.jsCode !== undefined ? String(b.jsCode) : existing.js_code,
    fields: b.fields !== undefined ? JSON.stringify(b.fields) : existing.fields,
    enabled: b.enabled !== undefined ? (b.enabled ? 1 : 0) : existing.enabled,
    is_premium: b.is_premium !== undefined ? (b.is_premium ? 1 : 0) : existing.is_premium
  };

  await db.execute({
    sql: `UPDATE tools SET name=?, category=?, icon=?, kind=?, endpoint=?, js_code=?, fields=?, enabled=?, is_premium=?, updated_at=datetime('now')
          WHERE id=?`,
    args: [merged.name, merged.category, merged.icon, merged.kind, merged.endpoint, merged.js_code, merged.fields, merged.enabled, merged.is_premium, req.params.id]
  });

  const result = await db.execute({ sql: 'SELECT * FROM tools WHERE id = ?', args: [req.params.id] });
  res.json({ tool: toJson(result.rows[0]) });
});

router.delete('/tools/:id', async (req, res) => {
  const db = await getDb();
  const result = await db.execute({ sql: 'DELETE FROM tools WHERE id = ?', args: [req.params.id] });
  if (result.rowsAffected === 0) return res.status(404).json({ error: 'Tool tidak ditemukan.' });
  res.json({ ok: true });
});

// ===== STATS & USERS (baru) =====

// Statistik: total user terdaftar, total tool, tool premium, dll
router.get('/stats', async (req, res) => {
  const db = await getDb();
  const usersCount = await db.execute('SELECT COUNT(*) as total FROM users');
  const toolsCount = await db.execute('SELECT COUNT(*) as total FROM tools');
  const premiumTools = await db.execute('SELECT COUNT(*) as total FROM tools WHERE is_premium = 1');
  const enabledTools = await db.execute('SELECT COUNT(*) as total FROM tools WHERE enabled = 1');
  const premiumUsers = await db.execute('SELECT COUNT(*) as total FROM users WHERE is_premium = 1');

  res.json({
    total_users: usersCount.rows[0].total || 0,
    total_tools: toolsCount.rows[0].total || 0,
    premium_tools: premiumTools.rows[0].total || 0,
    enabled_tools: enabledTools.rows[0].total || 0,
    premium_users: premiumUsers.rows[0].total || 0
  });
});

// Daftar semua user yang sudah daftar (buat pantau)
router.get('/users', async (req, res) => {
  const db = await getDb();
  const result = await db.execute(
    `SELECT id, username, email, is_premium, created_at FROM users ORDER BY created_at DESC`
  );
  res.json({
    users: result.rows.map(u => ({
      id: u.id,
      username: u.username,
      email: u.email || null,
      is_premium: !!u.is_premium,
      created_at: u.created_at
    }))
  });
});

// Admin bisa set user jadi premium / non-premium
router.put('/users/:id', async (req, res) => {
  const db = await getDb();
  const existing = await db.execute({ sql: 'SELECT id FROM users WHERE id = ?', args: [req.params.id] });
  if (!existing.rows.length) return res.status(404).json({ error: 'User tidak ditemukan.' });

  const isPremium = req.body && req.body.is_premium ? 1 : 0;
  await db.execute({
    sql: 'UPDATE users SET is_premium = ? WHERE id = ?',
    args: [isPremium, req.params.id]
  });
  const result = await db.execute({
    sql: 'SELECT id, username, email, is_premium, created_at FROM users WHERE id = ?',
    args: [req.params.id]
  });
  const u = result.rows[0];
  res.json({
    user: {
      id: u.id,
      username: u.username,
      email: u.email || null,
      is_premium: !!u.is_premium,
      created_at: u.created_at
    }
  });
});

module.exports = router;
