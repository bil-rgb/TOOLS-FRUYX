// Entry point untuk jalan di lokal, VPS, Railway, Render -- platform mana pun
// yang menjalankan Node.js sebagai proses yang hidup terus (bukan serverless).
// app.js sudah menangani route /api/* maupun file statis (lihat app.js), jadi
// di sini tinggal dijalankan dengan app.listen().
// Untuk Vercel: Vercel otomatis mendeteksi & menjalankan app.js langsung
// (zero-config "Express framework"), tidak butuh file/konfigurasi tambahan.
const app = require('./app');

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`FRUYX Tools backend jalan di http://localhost:${PORT}`));
