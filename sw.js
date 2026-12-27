// Rak Belanja v1.0.0 - membuat aplikasi bisa dibuka tanpa internet
// HP hanya menerima pembaruan kalau VERSI atau UJI di sini berubah. File baru harus ditambahkan ke BERKAS.
const VERSI = '1.0.0', UJI = 6, AWALAN = 'rak-belanja-', NAMA = AWALAN + VERSI + '-uji' + UJI;
const BERKAS = [
  './', 'app.css', 'app.js', 'katalog.js', 'awal2d.js', 'simpan.js',
  'manifest.webmanifest', 'font/fredoka.woff2', 'merek/ikon-192.png', 'merek/logo-vrata-coklat.svg', 'ikon/alattulis.webp',
  'ikon/apel.webp', 'ikon/ayam.webp', 'ikon/baju.webp', 'ikon/baterai.webp', 'ikon/bawang.webp',
  'ikon/bedak.webp', 'ikon/bekal.webp', 'ikon/beras.webp', 'ikon/biskuit.webp', 'ikon/boneka.webp',
  'ikon/cucipiring.webp', 'ikon/cukur.webp', 'ikon/detergen.webp', 'ikon/dot.webp', 'ikon/galon.webp',
  'ikon/garam.webp', 'ikon/gas.webp', 'ikon/gula.webp', 'ikon/ikan.webp', 'ikon/kayuputih.webp',
  'ikon/kecap.webp', 'ikon/keju.webp', 'ikon/keranjang-belakang.webp', 'ikon/keranjang-depan.webp', 'ikon/kopi.webp',
  'ikon/kucing.webp', 'ikon/lain.webp', 'ikon/lampu.webp', 'ikon/lipstik.webp', 'ikon/madu.webp',
  'ikon/mi.webp', 'ikon/minyak.webp', 'ikon/minyaktelon.webp', 'ikon/mukaibu.webp', 'ikon/obat.webp',
  'ikon/parfum.webp', 'ikon/pastagigi.webp', 'ikon/pel.webp', 'ikon/pembalut.webp', 'ikon/pengharum.webp',
  'ikon/pewangi.webp', 'ikon/plester.webp', 'ikon/pomade.webp', 'ikon/popok.webp', 'ikon/roti.webp',
  'ikon/sabun.webp', 'ikon/sampo.webp', 'ikon/sapu.webp', 'ikon/sarden.webp', 'ikon/sereal.webp',
  'ikon/sikat.webp', 'ikon/sirup.webp', 'ikon/susu.webp', 'ikon/susuanak.webp', 'ikon/tanaman.webp',
  'ikon/teh.webp', 'ikon/telur.webp', 'ikon/tisu.webp', 'ikon/tisubasah.webp', 'ikon/tisugulung.webp',
  'ikon/wortel.webp'
];
// File 3D tidak diunduh di awal. Disimpan hanya kalau pengguna memakai versi 3D.
const BERAT = /\/(awal|bentuk)\.js$|\/three\/[^/]+\.js$/;
self.addEventListener('install', e => e.waitUntil(caches.open(NAMA).then(c => c.addAll(BERKAS.map(u => new Request(u, { cache: 'reload' }))))));
// Hanya cache milik aplikasi ini yang dihapus, karena alamatnya berbagi domain dengan aplikasi lain
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith(AWALAN) && n !== NAMA).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'perbarui') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(NAMA).then(async c => (await c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })) || fetch(e.request).then(r => { if (r.ok && BERAT.test(new URL(e.request.url).pathname)) c.put(e.request, r.clone()); return r; })));
});
