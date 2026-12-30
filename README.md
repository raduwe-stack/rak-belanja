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
| `awal2d.js` | Tampilan awal versi 2D yang ringan (bawaan) |
| `awal.js`, `bentuk.js`, `three/` | Tampilan awal versi 3D, diunduh hanya saat dipakai (pustaka three.js, lisensi MIT) |
| `hitung.js` | Penghitung untuk kalkulator dan diskon |
| `gerak.js` | Gerakan halus, geser untuk menutup, getar, layar tetap menyala |
| `sw.js` | Mode tanpa internet |
| `ikon/`, `merek/`, `font/` | Ikon 3D, logo, dan huruf Fredoka (lisensi OFL) |

## Nomor versi

Format `X.Y.Z`:

- **X** naik untuk perbaikan besar
- **Y** naik untuk perbaikan di tanggal baru
- **Z** naik untuk perbaikan kecil di tanggal yang sama

Versi resmi ada di branch `main` dan dimulai dari `1.0.0` (27 Desember 2026), dengan `UJI = 0`. Saat uji coba, `UJI` di `app.js` dan `sw.js` diisi 1, 2, dan seterusnya. Setiap rilis harus menaikkan `VERSI`, atau `RAKIT` di `sw.js` kalau nomor versinya sengaja tetap. Tanpa perubahan itu HP tidak menerima pembaruan.

## Merilis perubahan

1. Kerjakan dan uji di branch `uji`, lalu gabungkan ke `main` setelah disetujui.
2. Ubah `VERSI` atau `UJI` di `app.js` dan `sw.js` dengan nilai yang sama, serta versi di baris pertama setiap file.
3. File baru harus ditambahkan ke daftar `BERKAS` di `sw.js`.
