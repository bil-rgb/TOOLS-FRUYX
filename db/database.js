// Koneksi database pakai @libsql/client.
//
// - Kalau TURSO_DATABASE_URL diisi di .env -> connect ke database Turso (cloud).
// - Kalau tidak, fallback ke file lokal file:./data/fruyx.db (buat folder data/ dulu).
//
// getDb() return client yang ready. Panggil await getDb() di tiap handler.

const { createClient } = require('@libsql/client');
const fs = require('fs');
const path = require('path');

let client = null;

function getDb() {
  if (client) return client;

  const url = process.env.TURSO_DATABASE_URL;
  const authToken = process.env.TURSO_AUTH_TOKEN;

  if (url) {
    client = createClient({ url, authToken });
  } else {
    const dataDir = path.join(__dirname, '..', 'data');
    if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
    const dbPath = path.join(dataDir, 'fruyx.db');
    client = createClient({ url: `file:${dbPath}` });
  }

  // Init schema (idempotent)
  client.execute(`
    CREATE TABLE IF NOT EXISTS admins (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now'))
    )
  `).catch(() => {});

  client.execute(`
    CREATE TABLE IF NOT EXISTS tools (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category TEXT,
      icon TEXT,
      kind TEXT,
      endpoint TEXT,
      js_code TEXT,
      fields TEXT,
      is_premium INTEGER DEFAULT 0,
      enabled INTEGER DEFAULT 1,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    )
  `).catch(() => {});

  client.execute(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      email TEXT,
      password_hash TEXT NOT NULL,
      is_premium INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now'))
    )
  `).catch(() => {});

  return client;
}

module.exports = { getDb };
