// Backend Node.js + Express + MySQL untuk Klinik Gigi
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const app = express();

app.use(cors());
app.use(express.json());

// Koneksi ke MySQL pakai environment variable Railway
const db = mysql.createConnection({
  host: process.env.MYSQLHOST,
  user: process.env.MYSQLUSER,
  password: process.env.MYSQLPASSWORD,
  database: process.env.MYSQL_DATABASE,
  port: process.env.MYSQLPORT
});

db.connect((err) => {
  if (err) {
    console.error('Gagal koneksi ke MySQL:', err.message);
    process.exit(1);
  }
  console.log('Terkoneksi ke MySQL!');
});

// Buat tabel appointments jika belum ada
db.query(`CREATE TABLE IF NOT EXISTS appointments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255),
  phone VARCHAR(50),
  date VARCHAR(50),
  status VARCHAR(20) DEFAULT 'pending',
  created TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)`, (err) => {
  if (err) console.error('Gagal membuat tabel appointments:', err.message);
});

// Buat tabel ratings jika belum ada
db.query(`CREATE TABLE IF NOT EXISTS ratings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(255),
  emoji VARCHAR(10),
  label VARCHAR(50),
  text TEXT,
  created TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)`, (err) => {
  if (err) console.error('Gagal membuat tabel ratings:', err.message);
});

// Endpoint: Tambah janji temu (POST)
app.post('/api/appointments', (req, res) => {
  const { name, phone, date } = req.body;
  if (!name || !phone) return res.status(400).json({ error: 'Nama dan telepon wajib diisi.' });
  db.query('INSERT INTO appointments (name, phone, date) VALUES (?, ?, ?)', [name, phone, date], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: result.insertId });
  });
});

// Endpoint: Ambil semua janji temu (GET)
app.get('/api/appointments', (req, res) => {
  db.query('SELECT * FROM appointments ORDER BY created DESC', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// Endpoint: Update status janji temu (PATCH)
app.patch('/api/appointments/:id', (req, res) => {
  const { status } = req.body;
  const { id } = req.params;
  if (!['pending','accepted','rejected'].includes(status)) return res.status(400).json({ error: 'Status tidak valid.' });
  db.query('UPDATE appointments SET status = ? WHERE id = ?', [status, id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ updated: result.affectedRows });
  });
});

// Endpoint: Tambah rating/ulasan (POST)
app.post('/api/ratings', (req, res) => {
  const { nama, emoji, label, text } = req.body;
  if (!nama || !emoji || !label) return res.status(400).json({ error: 'Data rating tidak lengkap.' });
  db.query('INSERT INTO ratings (nama, emoji, label, text) VALUES (?, ?, ?, ?)', [nama, emoji, label, text], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: result.insertId });
  });
});

// Endpoint: Ambil semua rating/ulasan (GET)
app.get('/api/ratings', (req, res) => {
  db.query('SELECT * FROM ratings ORDER BY created DESC', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// Endpoint: Ambil semua janji temu (GET)
app.get('/api/appointments', (req, res) => {
  db.all('SELECT * FROM appointments ORDER BY created DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Endpoint: Update status janji temu (PATCH)
app.patch('/api/appointments/:id', (req, res) => {
  const { status } = req.body;
  const { id } = req.params;
  if (!['pending','accepted','rejected'].includes(status)) return res.status(400).json({ error: 'Status tidak valid.' });
  db.run('UPDATE appointments SET status = ? WHERE id = ?', [status, id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ updated: this.changes });
  });
});

// Endpoint: Root (GET /)
app.get('/', (req, res) => {
  res.send('Backend Klinik Gigi is running!');
});

// Jalankan server
const PORT = 3000;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
