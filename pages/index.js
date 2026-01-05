import { useState } from 'react';

export default function Home() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');

    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      const data = await response.json();

      if (response.ok) {
        // Redirect ke dashboard
        window.location.href = `/dashboard?user=${data.username}&role=${data.role}&token=${data.token}`;
      } else {
        setMessage(data.error || 'Login gagal!');
      }
    } catch (error) {
      setMessage('Terjadi kesalahan!');
    }
    
    setIsLoading(false);
  };

  return (
    <div>
      <style jsx>{`
        body {
          margin: 0;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        .container {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
        }
        .login-card {
          background: white;
          padding: 40px;
          border-radius: 20px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.3);
          max-width: 400px;
          width: 100%;
        }
        .logo {
          text-align: center;
          margin-bottom: 30px;
        }
        .logo h1 {
          color: #667eea;
          margin: 10px 0;
          font-size: 28px;
        }
        .logo p {
          color: #999;
          font-size: 14px;
        }
        .form-group {
          margin-bottom: 20px;
        }
        label {
          display: block;
          margin-bottom: 8px;
          color: #333;
          font-weight: 500;
        }
        input {
          width: 100%;
          padding: 12px 15px;
          border: 2px solid #e0e0e0;
          border-radius: 8px;
          font-size: 14px;
          transition: 0.3s;
          box-sizing: border-box;
        }
        input:focus {
          outline: none;
          border-color: #667eea;
        }
        .btn {
          width: 100%;
          padding: 15px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 16px;
          font-weight: bold;
          cursor: pointer;
          transition: 0.3s;
          margin-top: 10px;
        }
        .btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(102, 126, 234, 0.4);
        }
        .btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        .message {
          padding: 12px;
          margin-top: 15px;
          border-radius: 8px;
          text-align: center;
          font-size: 14px;
        }
        .error {
          background: #fee;
          color: #c33;
          border: 1px solid #fcc;
        }
        .hint {
          margin-top: 20px;
          padding: 15px;
          background: #f8f9fa;
          border-radius: 8px;
          border-left: 4px solid #667eea;
        }
        .hint h4 {
          margin: 0 0 10px 0;
          color: #667eea;
          font-size: 14px;
        }
        .hint p {
          margin: 5px 0;
          font-size: 13px;
          color: #666;
        }
        .hint code {
          background: #e0e0e0;
          padding: 2px 6px;
          border-radius: 4px;
          font-family: monospace;
        }
        .divider {
          text-align: center;
          margin: 25px 0;
          color: #999;
          font-size: 14px;
        }
        .test-accounts {
          background: #fff9e6;
          padding: 15px;
          border-radius: 8px;
          margin-top: 20px;
          border: 1px solid #ffe066;
        }
        .test-accounts h4 {
          margin: 0 0 10px 0;
          color: #d4a017;
          font-size: 13px;
        }
        .test-accounts ul {
          margin: 0;
          padding-left: 20px;
          font-size: 12px;
          color: #666;
        }
      `}</style>

      <div className="container">
        <div className="login-card">
          <div className="logo">
            <div style={{ fontSize: '48px' }}>🔐</div>
            <h1>SecureApp</h1>
            <p>Sistem Manajemen Pengguna john</p>
          </div>

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                placeholder="Masukkan username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Masukkan password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn" disabled={isLoading}>
              {isLoading ? '⏳ Loading...' : '🚀 Login'}
            </button>
          </form>

          {message && (
            <div className="message error">
              ⚠️ {message}
            </div>
          )}

          <div className="divider">• • •</div>

          <div className="test-accounts">
            <h4>Created By :</h4>
            <ul>
              <li><code>user: john</code>(Users)</li>
              <li><code>user: admin</code>(Admin)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
