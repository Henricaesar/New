// ⚠️ VERSI VULNERABLE - Ada beberapa bug keamanan!

export default function handler(req, res) {
    if (req.method !== 'POST') {
      return res.status(405).json({ error: 'Method not allowed' });
    }
  
    const { username, password } = req.body;
  
    // Database user palsu (untuk demo)
    const users = {
      'john': { password: '12345', role: 'user', email: 'john@email.com' },
      'admin': { password: 'admin123', role: 'admin', email: 'admin@company.com' },
      'sarah': { password: 'pass456', role: 'user', email: 'sarah@email.com' }
    };
  
    // 🐛 BUG 1: Password comparison menggunakan == (type coercion!)
    // Ini memungkinkan bypass dengan trik JavaScript
    if (users[username] && users[username].password == password) {
      
      // 🐛 BUG 2: Token predictable (hanya username + role)
      const token = `${username}-${users[username].role}`;
      
      return res.status(200).json({
        success: true,
        username: username,
        role: users[username].role,
        email: users[username].email,
        token: token,
        message: 'Login berhasil!'
      });
    }
  
    // 🐛 BUG 3: Cek role di password (aneh tapi real-world scenario!)
    // Kalau password mengandung kata "admin", langsung kasih role admin
    if (password && password.toLowerCase().includes('admin')) {
      return res.status(200).json({
        success: true,
        username: username || 'guest',
        role: 'admin', // 😱 AUTO ADMIN!
        email: 'unknown@email.com',
        token: `${username || 'guest'}-admin`,
        message: '⚠️ Login berhasil dengan privilege escalation!'
      });
    }
  
    // 🐛 BUG 4: Informasi terlalu detail di error message
    if (users[username] && users[username].password !== password) {
      return res.status(401).json({
        error: 'Password salah! Belajar LAGI',
        hint: `Password untuk user '${username}' dimulai dengan '${users[username].password.charAt(0)}'` // 😱 Data bocor!
      });
    }
  
    if (!users[username]) {
      return res.status(401).json({
        error: 'Ini dia Rasanya Lezat 12345 Hia Hia Hiaa',
        availableUsers: Object.keys(users) // 😱 Kasih tahu semua username yang ada!
      });
    }
  
    return res.status(401).json({ error: 'Login gagal' });
  }
  