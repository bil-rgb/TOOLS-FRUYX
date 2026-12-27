const express = require('express');
const crypto = require('crypto');
const { getDb } = require('../db/database');
const { requireAdmin } = require('../middleware/auth');

const router = express.Router();

router.use(requireAdmin);

// List all tools (termasuk disabled)
router.get('/tools', async (req, res) => {
  const db = await getDb();
  const result = await db.execute(
    `SELECT id, name, category, icon, kind, endpoint, js_code, fields, is_premium, enabled, created_at, updated_at
     FROM tools ORDER BY created_at DESC`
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
    is_premium: !!r.is_premium,
    enabled: !!r.enabled,
    created_at: r.created_at,
    updated_at: r.updated_at
  }));
  res.json({ tools });
});

// Create tool
router.post('/tools', async (req, res) => {
  const { name, category, icon, kind, endpoint, jsCode, fields, is_premium, enabled } = req.body || {};
  if (!name) return res.status(400).json({ error: 'Name wajib.' });
  const db = await getDb();
  const ins = await db.execute({
    sql: `INSERT INTO tools (name, category, icon, kind, endpoint, js_code, fields, is_premium, enabled)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    args: [
      name,
      category || null,
      icon || null,
      kind || 'js',
      endpoint || null,
      jsCode || null,
      JSON.stringify(fields || []),
      is_premium ? 1 : 0,
      enabled === false ? 0 : 1
    ]
  });
  res.status(201).json({ id: ins.lastInsertRowid, name });
});

// Update tool
router.put('/tools/:id', async (req, res) => {
  const id = req.params.id;
  const { name, category, icon, kind, endpoint, jsCode, fields, is_premium, enabled } = req.body || {};
  const db = await getDb();
  await db.execute({
    sql: `UPDATE tools SET
      name = COALESCE(?, name),
      category = COALESCE(?, category),
      icon = COALESCE(?, icon),
      kind = COALESCE(?, kind),
      endpoint = COALESCE(?, endpoint),
      js_code = COALESCE(?, js_code),
      fields = COALESCE(?, fields),
      is_premium = COALESCE(?, is_premium),
      enabled = COALESCE(?, enabled),
      updated_at = datetime('now')
      WHERE id = ?`,
    args: [
      name || null,
      category || null,
      icon || null,
      kind || null,
      endpoint || null,
      jsCode || null,
      fields ? JSON.stringify(fields) : null,
      is_premium == null ? null : (is_premium ? 1 : 0),
      enabled == null ? null : (enabled ? 1 : 0),
      id
    ]
  });
  res.json({ ok: true });
});

// Delete tool
router.delete('/tools/:id', async (req, res) => {
  const db = await getDb();
  await db.execute({ sql: 'DELETE FROM tools WHERE id = ?', args: [req.params.id] });
  res.json({ ok: true });
});

// Toggle enabled
router.patch('/tools/:id/toggle', async (req, res) => {
  const db = await getDb();
  await db.execute({
    sql: `UPDATE tools SET enabled = 1 - enabled, updated_at = datetime('now') WHERE id = ?`,
    args: [req.params.id]
  });
  res.json({ ok: true });
});

// List users (simple)
router.get('/users', async (req, res) => {
  const db = await getDb();
  const result = await db.execute(
    `SELECT id, username, email, is_premium, created_at FROM users ORDER BY created_at DESC`
  );
  res.json({ users: result.rows });
});

// Toggle user premium
router.patch('/users/:id/premium', async (req, res) => {
  const db = await getDb();
  await db.execute({
    sql: `UPDATE users SET is_premium = 1 - is_premium WHERE id = ?`,
    args: [req.params.id]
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
