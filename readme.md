# 🔐 Security Demo - Broken Access Control

Demo aplikasi web yang menjelaskan kerentanan Broken Access Control (OWASP A01:2021).

## 🚀 Cara Menjalankan

```bash
# Install dependencies
npm install

# Jalankan development server
npm run dev

# Buka browser
http://localhost:3000


Bug yang Ditunjukkan
Password Bypass: Login dengan password "admin" (username bebas)
URL Manipulation: Ubah parameter role=user jadi role=admin
Information Disclosure: Error message yang terlalu detail
Username Enumeration: Sistem kasih tahu username yang valid
📚 Teknologi
Next.js 14
React 18
JavaScript
⚠️ DisclaimerAplikasi ini dibuat untuk tujuan edukasi keamanan web.
Jangan gunakan teknik ini untuk tujuan ilegal!