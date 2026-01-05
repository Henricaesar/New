import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

export default function Dashboard() {
  const router = useRouter();
  const { user, role, token } = router.query;
  const [showSecret, setShowSecret] = useState(false);

  // Data sensitif berdasarkan role
  const secretData = {
    user: {
      data: '📊 Data biasa user',
      keys: ['Feature A', 'Feature B', 'Profile']
    },
    admin: {
      data: '🔑 DATABASE PASSWORD: superSecret123!',
      keys: ['All Users Data', 'System Config', 'API Keys', 'Financial Reports']
    }
  };

  const currentData = secretData[role] || secretData['user'];

  return (
    <div>
      <style jsx>{`
        body {
          margin: 0;
          font-family: Arial, sans-serif;
          background: #f5f5f5;
        }
        .navbar {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 20px 40px;
          color: white;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .navbar h2 {
          margin: 0;
        }
        .badge {
          background: rgba(255,255,255,0.2);
          padding: 5px 15px;
          border-radius: 20px;
          font-size: 14px;
        }
        .container {
          max-width: 1000px;
          margin: 40px auto;
          padding: 0 20px;
        }
        .card {
          background: white;
          padding: 30px;
          border-radius: 15px;
          box-shadow: 0 5px 15px rgba(0,0,0,0.1);
          margin-bottom: 20px;
        }
        .warning {
          background: #fff3cd;
          border-left: 4px solid #ffc107;
          padding: 20px;
          border-radius: 8px;
          margin: 20px 0;
        }
        .danger {
          background: #f8d7da;
          border-left: 4px solid #dc3545;
          padding: 20px;
          border-radius: 8px;
          margin: 20px 0;
        }
        .success {
          background: #d4edda;
          border-left: 4px solid #28a745;
          padding: 20px;
          border-radius: 8px;
          margin: 20px 0;
        }
        .btn {
          padding: 12px 25px;
          border: none;
          border-radius: 8px;
          font-weight: bold;
          cursor: pointer;
          transition: 0.3s;
          margin: 5px;
        }
        .btn-primary {
          background: #667eea;
          color: white;
        }
        .btn-danger {
          background: #dc3545;
          color: white;
        }
        .btn:hover {
          transform: translateY(-2px);
        }
        .info-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 15px;
          margin-top: 20px;
        }
        .info-item {
          background: #f8f9fa;
          padding: 15px;
          border-radius: 8px;
          border: 1px solid #e0e0e0;
        }
        .info-item strong {
          color: #667eea;
        }
        code {
          background: #f4f4f4;
          padding: 3px 8px;
          border-radius: 4px;
          font-family: monospace;
          color: #e83e8c;
        }
        .bug-indicator {
          position: fixed;
          top: 20px;
          right: 20px;
          background: #dc3545;
          color: white;
          padding: 15px 20px;
          border-radius: 10px;
          box-shadow: 0 5px 15px rgba(220,53,69,0.3);
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        ul {
          margin: 10px 0;
          padding-left: 25px;
        }
        li {
          margin: 8px 0;
        }
      `}</style>

      <div className="bug-indicator">
        🐛 ULAT BEBULU
      </div>

      <div className="navbar">
        <h2>🎛️ Dashboard</h2>
        <div className="badge">
          {role === 'admin' ? '👑' : '👤'} {user} | {role?.toUpperCase()}
        </div>
      </div>

      <div className="container">
        
        {/* Selamat Datang */}
        <div className="card">
          <h2>Selamat Datang, {user}! 👋</h2>
          <p>Kamu berhasil login dengan role: <strong>{role}</strong></p>
        </div>

        {/* Info User dari URL */}
        <div className="warning">
          <h3>Report For Users</h3>
          <p>apa yang kamu cari disini ? </p>
          <code style={{display: 'block', marginTop: '10px', padding: '10px', background: 'white'}}>
            Nothingshowhere
          </code>
        </div>

        {/* Bug yang Ditemukan */}
        <div className="danger">
          <h3>🐛Keamanan</h3>
          <ul>
            <li><strong>#1:</strong> Hebat Bisa masuk ey (bisa dicuri)</li>
            <li><strong>#2:</strong> Jangan diacak - acak mang, emang bisa ?url </li>
            <li><strong>#3:</strong> Tidak ada validasi di server , ey vibes coding ayena mahh</li>
            <li><strong>#4:</strong> Orang lain bisa bisa masuk ?? wahh gawat ini bisa rubah rubah siga power ranger </li>
          </ul>
        </div>

        {/* Cara Exploit */}
        <div className="card">
          <h3>💡 Cara Ini:</h3>
          <div className="info-grid">
            <div className="info-item">
              <strong>1:</strong>
              <p>hayang naon sia?? </p>
            </div>
            <div className="info-item">
              <strong>2:</strong>
              <p>ulah nempo nempo , bisi bintitian </p>
            </div>
            <div className="info-item">
              <strong>3:</strong>
              <code style={{display: 'block', marginTop: '10px', padding: '10px', background: 'white'}}>
              duhh, urang poho dei password admin
          </code>
              <p></p>
            </div>
          </div>
        </div>

        {/* Data Sensitif */}
        {role === 'admin' && (
          <div className="danger">
            <h3>🔥 DATA SUPER RAHASIA (Seharusnya Tidak Bisa Diakses!)</h3>
            <p><strong>Database Password:</strong> <code>superSecret123!</code></p>
            <p><strong>API Key:</strong> <code>sk_live_abc123xyz789</code></p>
            <p><strong>Server:</strong> <code>db-prod-01.internal.company.com</code></p>
            <button 
              className="btn btn-danger"
              onClick={() => setShowSecret(!showSecret)}
            >
              {showSecret ? '🙈 Sembunyikan' : '👁️ Lihat Semua Data'}
            </button>
            
            {showSecret && (
              <div style={{marginTop: '20px', background: '#000', color: '#0f0', padding: '15px', borderRadius: '8px', fontFamily: 'monospace'}}>
                <div>$ cat /etc/sensitive-data.txt</div>
                <div>AWS_SECRET_KEY=wJalrXUtnFEMI/K7MDENG...</div>
                <div>DB_PASSWORD=P@ssw0rd!2024</div>
                <div>STRIPE_KEY=sk_test_51...</div>
                <div>ENCRYPTION_KEY=a1b2c3d4e5f6...</div>
              </div>
            )}
          </div>
        )}

        {/* Akses Terbatas */}
        <div className="card">
          <h3>📋 Menu yang Bisa Diakses:</h3>
          <ul>
            {currentData.keys.map((key, idx) => (
              <li key={idx}>✅ {key}</li>
            ))}
          </ul>
        </div>

        {/* Informasi Parameter */}
        <div className="success">
          <h3>📊 Informasi dari URL Parameter:</h3>
          <div className="info-grid">
            <div className="info-item">
              <strong>Username:</strong><br/>
              <code>{user}</code>
            </div>
            <div className="info-item">
              <strong>Role:</strong><br/>
              <code>{role}</code>
            </div>
          </div>
          <p style={{marginTop: '15px', fontSize: '14px'}}>
          <code style={{display: 'block', marginTop: '10px', padding: '10px', background: 'white'}}>
          ⚠️ Semua ini bisa berubah HENSHIN!
          </code>
            
          </p>
        </div>

        {/* Tombol Aksi */}
        <div className="card" style={{textAlign: 'center'}}>
          <button 
            className="btn btn-primary"
            onClick={() => router.push('/')}
          >
            🏠 Kembali ke Login
          </button>
          
          <button 
            className="btn btn-danger"
            onClick={() => {
              // Redirect dengan role admin

            }}
          >
            👑 Coba Jadi Admin (Bug!)
          </button>
        </div>

      </div>
    </div>
  );
}
