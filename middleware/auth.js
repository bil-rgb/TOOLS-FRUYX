const jwt = require('jsonwebtoken');

// Cek header "Authorization: Bearer <token>". Kalau valid, lanjut; kalau tidak, 401.
function requireAdmin(req, res, next) {
  const header = req.headers.authorization || '';
  const [scheme, token] = header.split(' ');
  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ error: 'Token tidak ada. Silakan login dulu.' });
  }
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.admin = { id: payload.sub, username: payload.username };
    next();
  } catch {
    return res.status(401).json({ error: 'Token tidak valid atau sudah kedaluwarsa. Silakan login ulang.' });
  }
}

module.exports = { requireAdmin };
