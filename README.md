# FRUYX Tools — Backend (Express + SQLite + Login Admin)

Backend ini nambahin **menu admin beneran** ke situs FRUYX Tools:
admin login (username + password), lalu tambah/edit/hapus/nonaktifkan tool
lewat panel admin — semua kesimpen di **database** (SQLite), bukan di browser
masing-masing orang. Jadi siapa pun yang buka situsnya lihat tool yang sama.

## Struktur

```
fruyx-backend/
├── app.js              Express app inti (route /api/*, dipakai server.js & api/index.js)
├── server.js           Entry point untuk lokal/VPS/Railway/Render (app.listen + static)
├── api/index.js         Entry point untuk Vercel (serverless function)
├── vercel.json          Config Vercel: arahkan /api/* ke api/index.js
├── package.json
├── .env.example          Template konfigurasi (copy jadi .env)
├── db/
│   ├── database.js       Koneksi database (Turso kalau di-set, fallback file SQLite lokal)
│   └── seed-admin.js     Script bikin akun admin pertama
├── middleware/auth.js    Cek token JWT buat proteksi route admin
├── routes/
│   ├── auth.js           POST /api/auth/login, GET /api/auth/me, POST /api/auth/change-password
│   ├── tools.js           GET /api/tools (publik, dipakai situs utama)
│   └── admin.js           GET/POST/PUT/DELETE /api/admin/tools (butuh login)
└── public/                Situs FRUYX (index.html, style.css, script.js)
```

Satu source code ini bisa dipakai buat **Vercel, Railway, Render, VPS, atau
lokal** — tinggal pilih cara deploy di bawah.

## Jalanin di komputer sendiri (coba dulu sebelum deploy)

1. Pastikan sudah install **Node.js** (versi 18 ke atas). Cek: `node -v`
2. Masuk folder ini, install dependency:
   ```bash
   npm install
   ```
3. Bikin file konfigurasi:
   ```bash
   cp .env.example .env
   ```
   Buka `.env`, isi:
   - `JWT_SECRET` — string acak panjang. Bisa generate otomatis:
     ```bash
     node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
     ```
   - `ADMIN_USERNAME` dan `ADMIN_PASSWORD` — akun admin pertama kamu (min. 8 karakter password).
   - `TURSO_DATABASE_URL` / `TURSO_AUTH_TOKEN` — biarkan **kosong** buat coba-coba lokal (otomatis pakai file `db/data.sqlite`). Baru wajib diisi kalau nanti deploy ke Vercel.
4. Bikin akun admin pertama — pilih salah satu:
   - **Lewat terminal** (sekali aja): `npm run seed-admin`
   - **Lewat browser / HP, tanpa terminal**: isi `SETUP_SECRET` di `.env` dengan string rahasia bebas, jalankan server, lalu buka menu **"Kelola Tools (Admin)"** di situsnya — kalau belum ada admin sama sekali, otomatis muncul form **"Setup Admin Pertama"** yang minta Setup Secret + username + password pilihanmu. Form ini otomatis terkunci setelah berhasil dipakai sekali.
5. Jalankan server:
   ```bash
   npm start
   ```
6. Buka `http://localhost:3000` di browser. Masuk ke menu **"Kelola Tools (Admin)"**, login pakai akun yang tadi dibikin.

## FRUYX Template Studio

Menu **FRUYX Template Studio** tersedia di kategori Video. Pengguna dapat memilih beberapa foto dari perangkat, mengatur judul/teks, rasio 9:16 / 1:1 / 16:9, durasi tiap foto, dan gaya visual, lalu mengekspor slideshow langsung dari browser. Foto diproses secara lokal dan tidak dikirim ke backend.

Ekspor memakai `MediaRecorder` browser: Chrome Android umumnya menghasilkan WebM; MP4 hanya tersedia bila browser/perangkat mendukungnya. Fitur ini adalah editor slideshow mandiri, bukan parser proyek/share-link CapCut atau Alight Motion, karena situs referensi tidak menyediakan API publik untuk mengubah link tersebut menjadi proyek yang dapat diedit.

## Cara kerja tool kustom

- **API JSON** — endpoint (path relatif atau URL penuh) yang balikin JSON, otomatis ditampilkan (judul, deskripsi, link download, dll dideteksi otomatis).
- **API Gambar** — endpoint yang langsung balikin file gambar.
- **JavaScript Lokal** — kamu tulis kode JS yang **dijalankan di browser pengunjung** (bukan di server), cocok buat tool kalkulasi/konversi tanpa butuh server tambahan. Kode harus `return` sebuah string.

Field input didefinisikan sebagai JSON array, contoh:
```json
[{"k":"url","l":"Masukkan Link","ph":"https://..."}]
```
`k` = key (nama variabel), `l` = label yang ditampilkan, `ph` = placeholder.

## Deploy 100% dari HP (tanpa laptop/terminal)

Semua langkah di bawah bisa lewat browser HP (Chrome/Safari biasa):

1. **turso.tech** → daftar → buka dashboard web (`app.turso.tech`) → create database → salin URL & token-nya.
2. **github.com** → bikin repo baru → upload semua file di folder ini (drag & drop lewat web, atau pakai app GitHub).
3. **vercel.com** → daftar/login pakai akun GitHub → Add New Project → import repo tadi.
4. Di halaman **Environment Variables** Vercel, isi `JWT_SECRET`, `SETUP_SECRET`, `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN` (lihat detail di bagian "Vercel" di bawah).
5. Deploy → tunggu selesai → buka link situsnya.
6. Masuk menu **"Kelola Tools (Admin)"** → isi form **Setup Admin Pertama** (pakai `SETUP_SECRET` yang tadi) → langsung bisa login dan kelola tools.

Gak ada satu pun langkah yang butuh terminal, Node.js lokal, atau Turso CLI.

## Deploy ke hosting (pilih salah satu)

### Vercel (serverless)

Vercel menjalankan server sebagai *serverless function* — tiap request bisa
dieksekusi di instance baru, jadi database **wajib** di cloud (bukan file lokal).
Project ini sudah disiapkan buat itu (`api/index.js` + `vercel.json` + database
lewat **Turso**, SQLite yang jalan di cloud, ada free tier).

1. **Bikin database Turso** (gratis, gak perlu kartu kredit):
   - Daftar di [turso.tech](https://turso.tech), install CLI-nya, lalu:
     ```bash
     turso db create fruyx-tools
     turso db show fruyx-tools --url
     turso db tokens create fruyx-tools
     ```
   - Simpan hasil `--url` (`TURSO_DATABASE_URL`) dan token (`TURSO_AUTH_TOKEN`).
2. Push folder ini ke repo GitHub.
3. Di [vercel.com](https://vercel.com), **Add New → Project**, import repo itu. Vercel otomatis
   kebaca sebagai project Node.js biasa (gak perlu ubah build settings).
4. Di **Settings → Environment Variables**, isi:
   - `JWT_SECRET` — string acak panjang (generate: `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`, atau pakai situs generator random string kalau dari HP)
   - `SETUP_SECRET` — string rahasia bebas, bikin sendiri (dipakai sekali buat bikin admin pertama, lihat langkah 6)
   - `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN` — dari langkah 1
   - (`ADMIN_USERNAME`/`ADMIN_PASSWORD` boleh dilewatin kalau mau pakai cara `SETUP_SECRET` di langkah 6)
5. Deploy.
6. Bikin akun admin pertama — pilih salah satu:
   - **Lewat terminal** (kalau pegang laptop): jalankan `npm run seed-admin` di komputer sendiri, tapi pakai env var Turso yang sama persis dengan yang dipakai Vercel:
     ```bash
     TURSO_DATABASE_URL="..." TURSO_AUTH_TOKEN="..." ADMIN_USERNAME="..." ADMIN_PASSWORD="..." npm run seed-admin
     ```
   - **100% lewat HP/browser, tanpa terminal**: buka domain Vercel-nya → menu **"Kelola Tools (Admin)"** → karena belum ada admin sama sekali, otomatis muncul form **"Setup Admin Pertama"**. Isi `SETUP_SECRET` yang kamu set di langkah 4 + username + password admin pilihanmu → submit. Form ini otomatis terkunci setelah berhasil dipakai sekali, aman walau URL-nya ketahuan orang lain belakangan.
7. Buka domain yang dikasih Vercel — situsnya lengkap + admin siap dipakai.

> Catatan: rate-limit login (anti brute-force) di kode ini berbasis memori
> per-instance. Di Vercel ini tetap jadi lapisan proteksi tambahan yang
> berguna, tapi tidak 100% presisi lintas semua instance function (beda
> dengan di Railway/Render/VPS yang satu proses terus-menerus, di situ
> presisi penuh). Password tetap aman karena di-hash, ini cuma soal
> seberapa ketat pembatasan percobaan login-nya.

### Railway / Render (server biasa, bukan serverless)
Platform ini menjalankan server sebagai proses yang hidup terus (bukan
serverless), jadi **tidak wajib** pakai Turso — bisa pakai file SQLite lokal
(cukup kosongkan `TURSO_DATABASE_URL`/`TURSO_AUTH_TOKEN`, otomatis fallback
ke `db/data.sqlite`). Tapi tetap boleh pakai Turso juga kalau mau.

1. Push folder ini ke repo GitHub.
2. Di Railway/Render, buat **New Web Service**, hubungkan ke repo itu.
3. Build command: `npm install` — Start command: `npm start`
4. Isi **Environment Variables**: `JWT_SECRET`, `ADMIN_USERNAME`, `ADMIN_PASSWORD` (sama kayak isi `.env`). Kalau mau pakai file lokal, biarkan `TURSO_DATABASE_URL`/`TURSO_AUTH_TOKEN` tidak diisi.
5. Setelah pertama kali deploy jalan, buka tab **Shell/Console** servicenya, jalankan sekali:
   ```bash
   npm run seed-admin
   ```
   (kalau hostingnya tidak punya fitur shell, jalankan `node db/seed-admin.js` lewat fitur "Run command" / "One-off job" yang disediakan platform tersebut)
6. Selesai — domain yang dikasih platform itu udah situs lu yang lengkap + admin.

   ⚠️ Kalau pakai file lokal (bukan Turso) di Railway/Render, pastikan
   servicenya punya **persistent volume/disk** yang di-mount ke folder
   project (bukan disk ephemeral) — kalau tidak, data bisa ikut hilang saat
   redeploy. Kalau ragu, lebih aman langsung pakai Turso juga di sini.

### VPS sendiri (DigitalOcean, dll)
1. Upload folder ini ke server (`scp`/`git clone`).
2. `npm install`
3. Isi `.env` lalu `npm run seed-admin`
4. Jalankan permanen pakai **pm2** biar gak mati kalau SSH ditutup:
   ```bash
   npm install -g pm2
   pm2 start server.js --name fruyx-tools
   pm2 save
   pm2 startup
   ```
5. (Opsional tapi disarankan) pasang **nginx** sebagai reverse proxy + **certbot** buat HTTPS.

## Keamanan — WAJIB dibaca

- **Jangan pernah** upload file `.env` ke GitHub publik (sudah di-`.gitignore`).
- Ganti `JWT_SECRET` dan password admin dari nilai contoh, jangan dipakai apa adanya.
- Password disimpan ter-hash (bcrypt), tidak pernah disimpan polos.
- Mode **JavaScript Lokal** menjalankan kode apapun yang kamu tulis sendiri di browser pengunjung — karena cuma admin yang login yang bisa nulis kode ini, cukup aman selama kamu sendiri yang pegang akun admin. Jangan bagikan akses admin ke orang yang tidak dipercaya.
- Backend ini tidak mem-validasi/mem-filter domain endpoint API JSON/Gambar yang didaftarkan admin — pastikan endpoint yang didaftarkan memang terpercaya.


## FRUYX Template Studio V2

Menu `FRUYX Template Studio` kini menyediakan preset Cinematic/Memory/Minimal/Flash Story, pemeriksaan format tautan template (TikTok, YouTube, CapCut, Alight Motion, dan Template Viral), pembukaan tautan sumber, pengaturan proyek JSON FRUYX, serta pengubahan urutan foto.

**Batasan import:** pemeriksaan tautan hanya mengenali platform dan memvalidasi format URL; fitur ini tidak mengambil atau mengurai file proyek privat/proprietary dari CapCut atau Alight Motion. Pengguna diarahkan ke tautan sumber/aplikasi resminya. File JSON FRUYX menyimpan pengaturan editor, bukan file foto. Ekspor video tetap bergantung pada dukungan codec browser.

---

## Fitur Baru (modifikasi)

### 1. Tool Premium
Admin bisa set tool jadi **premium** saat create/update:
- Body field: `"is_premium": true` atau `false`
- Public API `/api/tools` juga mengembalikan `is_premium` biar frontend bisa bedain.

### 2. Sistem Register User
- `POST /api/auth/register`  
  Body: `{ "username": "...", "password": "...", "email": "opsional" }`  
  → bikin akun user biasa + langsung kasih token.
- `POST /api/auth/user-login`  
  Body: `{ "username": "...", "password": "..." }`  
  → login user, return token + `is_premium`.

### 3. Admin Pantau User
- `GET /api/admin/stats` → total_users, total_tools, premium_tools, enabled_tools, premium_users
- `GET /api/admin/users` → daftar semua user yang sudah daftar
- `PUT /api/admin/users/:id` → body `{ "is_premium": true/false }` untuk set status premium user

Semua route admin tetap butuh token admin (Bearer).

---

## Tools Baru (dari TOOLS WEB.zip)

Sudah ditambahkan 4 tools yang diadaptasi supaya **jalan di browser**:

| Tool | Kategori | Keterangan |
|------|----------|------------|
| **Lyrics Finder V2** | Musik | Cari lirik lagu (pakai API publik lyrics.ovh + fallback) |
| **Meme Starboy Style** | Meme | Gambar + efek duotone biru khas Starboy + teks overlay |
| **Meme Tanda (Tall)** | Meme | Buat meme vertikal 9:16 dari teks atas & bawah |
| **Paper Lyric Preview** | Video | Preview gaya kertas untuk lirik (statis) |

Cara seed tools:
```bash
npm run seed-tools
# atau
npm run seed          # admin + tools sekaligus
```

**Catatan penting:**  
Versi original (Node + ffmpeg + @napi-rs/canvas) **tidak bisa** langsung dipakai sebagai customjs karena butuh native modules. Yang ada sekarang adalah versi yang disesuaikan agar tetap berguna di FRUYX.
