const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Daftar kunci lisensi, bisa diedit/tambah manual
let licenses = [
  { key: "ABC123", valid: true, used: false },
  { key: "XYZ987", valid: true, used: false }
];

// Endpoint API untuk cek kunci
app.get('/api/check-license', (req, res) => {
  const key = req.query.key;
  const found = licenses.find(l => l.key === key);
  if (!found || !found.valid || found.used) {
    return res.json({ valid: false });
  }
  found.used = true; // Tandai sudah dipakai
  return res.json({ valid: true });
});

// Endpoint buat nambah kunci baru (manual)
app.get('/api/add-license', (req, res) => {
  const key = req.query.key;
  if (!key) return res.json({ success: false, message: "Key kosong!" });
  licenses.push({ key, valid: true, used: false });
  return res.json({ success: true, message: "Kunci berhasil ditambah!", key });
});

app.listen(PORT, () => console.log(`License server running on port ${PORT}`));