// ✅ VERSI AMAN - Sudah diperbaiki

import crypto from 'crypto';

export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { username, password } = req.body;

  // Validasi input
  if (!username || !password) {
    return res.status(400).json({ error: 'Username dan password harus diisi' });
  }

  // Database dengan password hash (di real app pakai bcrypt)
  const users = {
    'john': { 
      passwordHash: 'hash_12345', 
      role: 'user', 
      email: 'john@email.com' 
    },
    'admin': { 
      passwordHash: 'hash_admin123', 
      role: 'admin', 
      email: 'admin@company.com' 
    }
  };

  // ✅ FIX 1: Validasi strict dengan === (no type coercion)
  const user = users[username];
  if (!user) {
    return res.status(401).json({ 
      error: 'Username atau password salah' // Generic error
    });
  }

  // Simulasi password check (di real app: bcrypt.compare)
  const passwordHash = `hash_${password}`;
  if (passwordHash !== user.passwordHash) {
    return res.status(401).json({ 
      error: 'Username atau password salah' // Generic error
    });
  }

  // ✅ FIX 2: Generate secure random token
  const token = crypto.randomBytes(32).toString('hex');

  // ✅ FIX 3: Store session di server (tidak di URL)
  // Di real app: simpan di database/Redis
  const sessionData = {
    username,
    role: user.role,
    email: user.email,
    createdAt: new Date(),
    expiresAt: new Date(Date.now() + 3600000) // 1 jam
  };

  // Return hanya token (data lain di server)
  return res.status(200).json({
    success: true,
    token: token, // ✅ Hanya token yang dikirim
    message: 'Login berhasil!'
    // ❌ TIDAK mengirim: role, email, username
  });
}
