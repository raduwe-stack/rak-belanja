// Rak Belanja v1.1.3 - membuat aplikasi bisa dibuka tanpa internet
// HP hanya menerima pembaruan kalau VERSI, UJI, atau RAKIT di sini berubah.
// RAKIT dinaikkan kalau isinya berubah tetapi nomor versi yang terlihat tetap; kembali ke 1 saat VERSI naik. File baru harus ditambahkan ke BERKAS.
const VERSI = '1.1.3', UJI = 0, RAKIT = 3, AWALAN = 'rak-belanja-', NAMA = AWALAN + VERSI + (UJI ? '-uji' + UJI : '') + (RAKIT > 1 ? '-r' + RAKIT : '');
const BERKAS = [
  './', 'app.css', 'app.js', 'katalog.js', 'awal2d.js', 'simpan.js', 'hitung.js', 'gerak.js',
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
  'ikon/wortel.webp',
  'ikon/tepung.webp', 'ikon/santan.webp', 'ikon/cabai.webp', 'ikon/tomat.webp', 'ikon/kentang.webp',
  'ikon/tahu.webp', 'ikon/tempe.webp', 'ikon/bumbu.webp', 'ikon/saus.webp', 'ikon/margarin.webp',
  'ikon/kerupuk.webp', 'ikon/kacang.webp', 'ikon/airbotol.webp', 'ikon/jus.webp', 'ikon/yoghurt.webp',
  'ikon/eskrim.webp', 'ikon/cokelat.webp', 'ikon/permen.webp', 'ikon/kapas.webp', 'ikon/cottonbud.webp',
  'ikon/tabirsurya.webp', 'ikon/deodoran.webp', 'ikon/handuk.webp', 'ikon/pemutih.webp', 'ikon/spons.webp',
  'ikon/kantongsampah.webp', 'ikon/obatnyamuk.webp', 'ikon/sarungtangan.webp', 'ikon/ember.webp', 'ikon/buburbayi.webp',
  'ikon/bedakbayi.webp', 'ikon/tassekolah.webp', 'ikon/krayon.webp', 'ikon/masker.webp', 'ikon/termometer.webp',
  'ikon/obatbatuk.webp'
];
// File 3D tidak diunduh di awal. Disimpan hanya kalau pengguna memakai versi 3D.
const BERAT = /\/(awal|bentuk)\.js$|\/three\/[^/]+\.js$/;
// File 3D diambil langsung dari server ('reload'), supaya salinan lama di cache browser tidak ikut tersimpan
async function ambil(c, q) {
  if (!BERAT.test(new URL(q.url).pathname)) return fetch(q);
  const r = await fetch(new Request(q.url, { cache: 'reload' })); if (r.ok) await c.put(q.url, r.clone()); return r;
}
self.addEventListener('install', e => e.waitUntil(caches.open(NAMA).then(c => c.addAll(BERKAS.map(u => new Request(u, { cache: 'reload' }))))));
// Hanya cache milik aplikasi ini yang dihapus, karena alamatnya berbagi domain dengan aplikasi lain
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith(AWALAN) && n !== NAMA).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'perbarui') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(NAMA).then(async c => (await c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })) || ambil(c, e.request)));
});
