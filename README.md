# Rak Belanja

Aplikasi belanja bulanan keluarga untuk HP. Gratis, tanpa login, dan bisa dibuka tanpa internet. Dibuat oleh VRATA.

Alurnya: **Cek** barang yang habis di rak, **Atur** anggaran, lalu **Belanja**.

## Data pengguna

Semua data disimpan di memori HP pengguna (IndexedDB) dan tidak dikirim ke mana pun. Pengguna bisa membuat file cadangan dari menu Lainnya.

## Isi repo

| File | Isi |
|---|---|
| `index.html`, `app.css` | Kerangka halaman dan tampilan |
| `app.js` | Layar dan alur aplikasi |
| `katalog.js` | Daftar barang umum, ikon, ruangan, dan anggota keluarga |
| `simpan.js` | Penyimpanan di memori HP |
| `sw.js` | Mode tanpa internet |
| `ikon/`, `merek/`, `font/` | Ikon 3D, logo, dan huruf Fredoka (lisensi OFL) |

## Merilis perubahan

1. Kerjakan dan uji di branch `uji`, lalu gabungkan ke `main` setelah disetujui.
2. Naikkan nomor versi di `app.js`, `sw.js`, dan baris pertama file yang berubah. Tanpa versi baru di `sw.js`, HP pengguna tidak menerima pembaruan.
3. File baru harus ditambahkan ke daftar `BERKAS` di `sw.js`.
