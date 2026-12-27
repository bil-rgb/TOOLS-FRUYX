// Koneksi database pakai @libsql/client.
//
// - Kalau TURSO_DATABASE_URL diisi di .env -> connect ke database Turso (cloud).
//   WAJIB dipakai kalau deploy ke Vercel (serverless, tidak ada filesystem permanen).
// - Kalau TURSO_DATABASE_URL kosong -> otomatis pakai file SQLite lokal
//   (db/data.sqlite). Cocok buat development lokal atau hosting yang punya
//   filesystem permanen (VPS, Railway, Render) tanpa perlu akun Turso dulu.
const path = require('path');
const { createClient } = require('@libsql/client');
const bcrypt = require('bcryptjs');

const url = process.env.TURSO_DATABASE_URL || `file:${path.join(__dirname, 'data.sqlite')}`;
const authToken = process.env.TURSO_AUTH_TOKEN || undefined;

const client = createClient({ url, authToken });

let schemaReady = null;
// Idempotent (pakai IF NOT EXISTS), aman dipanggil berkali-kali tiap cold start serverless.
async function ensureSchema() {
  if (schemaReady) return schemaReady;
  schemaReady = (async () => {
    await client.execute(`
      CREATE TABLE IF NOT EXISTS admins (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT NOT NULL UNIQUE,
        password_hash TEXT NOT NULL,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      )
    `);
    await client.execute(`
      CREATE TABLE IF NOT EXISTS tools (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        category TEXT NOT NULL,
        icon TEXT NOT NULL DEFAULT 'layers',
        kind TEXT NOT NULL CHECK (kind IN ('json','img','customjs')),
        endpoint TEXT NOT NULL DEFAULT '',
        js_code TEXT NOT NULL DEFAULT '',
        fields TEXT NOT NULL DEFAULT '[]',
        enabled INTEGER NOT NULL DEFAULT 1,
        is_premium INTEGER NOT NULL DEFAULT 0,
        created_by TEXT,
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        updated_at TEXT NOT NULL DEFAULT (datetime('now'))
      )
    `);
    // Migrasi aman: kalau tabel tools sudah ada dari versi lama, tambah kolom is_premium
    try {
      await client.execute(`ALTER TABLE tools ADD COLUMN is_premium INTEGER NOT NULL DEFAULT 0`);
    } catch (e) {
      // kolom sudah ada, abaikan
    }
    await client.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT NOT NULL UNIQUE,
        email TEXT,
        password_hash TEXT NOT NULL,
        is_premium INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      )
    `);
  })();
  return schemaReady;
}

let seedReady = null;
// Kalau tabel admins masih kosong DAN ADMIN_USERNAME/ADMIN_PASSWORD diisi di
// environment variable, otomatis bikin akun admin itu -- tanpa form/API
// setup terpisah. Idempotent, aman dipanggil berkali-kali.
async function ensureAdminSeed() {
  if (seedReady) return seedReady;
  seedReady = (async () => {
    const username = (process.env.ADMIN_USERNAME || '').trim();
    const password = process.env.ADMIN_PASSWORD || '';
    if (!username || !password) return; // belum di-set, biarin kosong (tetap bisa di-seed manual nanti)
    const existing = await client.execute('SELECT id FROM admins LIMIT 1');
    if (existing.rows.length) return; // sudah ada admin, jangan timpa
    const hash = bcrypt.hashSync(password, 12);
    await client.execute({
      sql: 'INSERT INTO admins (username, password_hash) VALUES (?, ?)',
      args: [username, hash]
    });
  })();
  return seedReady;
}

// Dipakai semua route: await getDb() -> client siap pakai, tabel sudah ada,
// dan admin pertama (dari env var, kalau ada) sudah ter-seed.
async function getDb() {
  await ensureSchema();
  await ensureAdminSeed();
  return client;
}

module.exports = { getDb, client };
