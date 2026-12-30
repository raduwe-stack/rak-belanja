// Rak Belanja v1.1.3 - katalog umum tanpa merek
// id, nama, ruangan, untuk (K keluarga, I ibu, S suami, B bayi, L balita, A anak sekolah), wajib (1) atau bisa ditunda (0), kata kunci tambahan
export const CAT = [
  ["beras", "Beras", "dapur", "K", 1, ""],
  ["minyak", "Minyak goreng", "dapur", "K", 1, ""],
  ["telur", "Telur", "dapur", "K", 1, ""],
  ["gula", "Gula", "dapur", "K", 1, ""],
  ["garam", "Garam", "dapur", "K", 1, ""],
  ["bawang", "Bawang", "dapur", "K", 1, "bumbu"],
  ["kecap", "Kecap", "dapur", "K", 0, ""],
  ["mi", "Mi instan", "dapur", "K", 0, "mie bihun pasta spageti"],
  ["sarden", "Sarden", "dapur", "K", 0, ""],
  ["susu", "Susu", "minum", "K", 1, ""],
  ["teh", "Teh", "minum", "K", 0, ""],
  ["kopi", "Kopi", "minum", "S", 0, ""],
  ["sereal", "Sereal", "minum", "L", 0, ""],
  ["biskuit", "Biskuit", "minum", "K", 0, "snack camilan keripik wafer ringan"],
  ["sirup", "Sirup", "minum", "K", 0, "jus"],
  ["sabun", "Sabun mandi", "mandi", "K", 1, ""],
  ["sampo", "Sampo", "mandi", "K", 1, "shampo kondisioner lotion"],
  ["pastagigi", "Pasta gigi", "mandi", "K", 1, ""],
  ["sikat", "Sikat gigi", "mandi", "K", 0, ""],
  ["mukaibu", "Sabun muka", "mandi", "I", 0, ""],
  ["pembalut", "Pembalut", "mandi", "I", 1, ""],
  ["cukur", "Pisau cukur", "mandi", "S", 0, ""],
  ["pomade", "Pomade", "mandi", "S", 0, ""],
  ["tisugulung", "Tisu gulung", "mandi", "K", 0, ""],
  ["detergen", "Detergen", "cuci", "K", 1, ""],
  ["pewangi", "Pewangi", "cuci", "K", 0, ""],
  ["cucipiring", "Sabun cuci piring", "cuci", "K", 1, ""],
  ["pel", "Pembersih lantai", "cuci", "K", 0, ""],
  ["tisu", "Tisu", "cuci", "K", 0, ""],
  ["pengharum", "Pengharum", "cuci", "K", 0, ""],
  ["popok", "Popok", "anak", "B", 1, "pampers diapers"],
  ["tisubasah", "Tisu basah", "anak", "B", 1, ""],
  ["minyaktelon", "Minyak telon", "anak", "B", 0, ""],
  ["bekal", "Isi bekal", "anak", "A", 0, ""],
  ["alattulis", "Alat tulis", "anak", "A", 0, "buku pensil pulpen"],
  ["susuanak", "Susu anak", "anak", "L", 1, ""],
  ["plester", "Plester", "obat", "K", 0, ""],
  ["kayuputih", "Minyak kayu putih", "obat", "K", 0, ""],
  ["madu", "Madu", "obat", "K", 0, ""]
];

// ikon tambahan untuk barang buatan pengguna: id, nama, kata kunci tebakan
export const EXTRA = [
  ["lipstik", "Lipstik", "lipstik lip gincu lipstick lipcream liptint"],
  ["bedak", "Bedak", "bedak cushion makeup kosmetik blush eyeshadow foundation"],
  ["parfum", "Parfum", "parfum wangi cologne serum skincare"],
  ["kucing", "Makanan hewan", "kucing anjing whiskas pet hewan pasir burung"],
  ["galon", "Galon air", "galon air mineral aqua"],
  ["gas", "Tabung gas", "gas elpiji lpg"],
  ["apel", "Buah", "apel buah jeruk pisang mangga semangka anggur pepaya"],
  ["wortel", "Sayur", "wortel sayur bayam kangkung kol buncis terong timun"],
  ["ikan", "Ikan", "ikan lele udang cumi tongkol seafood"],
  ["ayam", "Ayam & daging", "ayam daging sapi bakso sosis nugget"],
  ["roti", "Roti", "roti kue selai donat"],
  ["keju", "Keju", "keju"],
  ["dot", "Botol bayi", "dot botol bayi"],
  ["boneka", "Mainan", "mainan boneka hadiah kado"],
  ["baju", "Pakaian", "baju kaos pakaian seragam celana jilbab kerudung kaus kaki"],
  ["obat", "Obat & vitamin", "obat vitamin tablet kapsul suplemen paracetamol"],
  ["lampu", "Lampu", "lampu bohlam"],
  ["baterai", "Baterai", "baterai batre baterei"],
  ["sapu", "Alat kebersihan", "sapu pel lap sikat kemoceng"],
  ["tanaman", "Tanaman", "tanaman pupuk pot bunga bibit"],
  ["tepung", "Tepung", "tepung terigu maizena tapioka kanji sagu"],
  ["santan", "Santan", "santan kelapa"],
  ["cabai", "Cabai", "cabai cabe lombok rawit"],
  ["tomat", "Tomat", "tomat"],
  ["kentang", "Kentang", "kentang ubi singkong"],
  ["tahu", "Tahu", "tahu"],
  ["tempe", "Tempe", "tempe"],
  ["bumbu", "Bumbu instan", "bumbu instan kaldu penyedap merica ketumbar racik"],
  ["saus", "Saus sambal", "saus saos sambal mayones"],
  ["margarin", "Margarin", "margarin mentega butter"],
  ["kerupuk", "Kerupuk", "kerupuk krupuk emping rempeyek"],
  ["kacang", "Kacang", "kacang kedelai"],
  ["airbotol", "Air botol", "air botol minum"],
  ["jus", "Jus kotak", "jus kotak minuman"],
  ["yoghurt", "Yoghurt", "yoghurt yogurt puding"],
  ["eskrim", "Es krim", "es krim eskrim"],
  ["cokelat", "Cokelat", "cokelat coklat meses"],
  ["permen", "Permen", "permen lolipop"],
  ["kapas", "Kapas", "kapas"],
  ["cottonbud", "Cotton bud", "cotton bud korek kuping"],
  ["tabirsurya", "Tabir surya", "tabir surya sunscreen pelembap pelembab"],
  ["deodoran", "Deodoran", "deodoran deodorant"],
  ["handuk", "Handuk", "handuk kain lap"],
  ["pemutih", "Pemutih", "pemutih karbol"],
  ["spons", "Spons", "spons sabut busa"],
  ["kantongsampah", "Kantong sampah", "kantong sampah plastik kresek"],
  ["obatnyamuk", "Obat nyamuk", "obat nyamuk semut serangga kecoa"],
  ["sarungtangan", "Sarung tangan", "sarung tangan karet"],
  ["ember", "Ember", "ember gayung baskom"],
  ["buburbayi", "Bubur bayi", "bubur bayi mpasi"],
  ["bedakbayi", "Bedak bayi", "bedak bayi"],
  ["tassekolah", "Tas sekolah", "tas sekolah ransel"],
  ["krayon", "Krayon", "krayon crayon spidol cat warna"],
  ["masker", "Masker", "masker"],
  ["termometer", "Termometer", "termometer"],
  ["obatbatuk", "Obat batuk", "obat batuk flu pilek demam"]
];

export const ROOMS = {
  dapur: ['Dapur', '#ffe08a'], minum: ['Minuman & camilan', '#ffc8a2'], mandi: ['Kamar mandi', '#b9e0ff'],
  cuci: ['Cuci & bersih', '#dccfff'], anak: ['Anak', '#bfeedd'], obat: ['Kotak obat', '#ffd0d8']
};
export const ROLES = { I: 'Ibu', S: 'Suami', B: 'Bayi', L: 'Balita', A: 'Anak sekolah', O: 'Anggota lain' };
export const COL = ['#d63a80', '#2467c9', '#e08a00', '#178a5c', '#7a48d8', '#a34a1e', '#0c8c94', '#5c6470'];
// warna pilihan untuk kategori buatan pengguna
export const WARNA = ['#ffd6f0', '#c9f0ff', '#e6f2a8', '#ffd9b8', '#d9d4ff', '#c4f0c8', '#ffe08a', '#e3dcd5'];
export const SATUAN = ['pcs', 'bungkus', 'botol', 'pak', 'dus', 'butir', 'ikat', 'liter', 'ml', 'kg', 'gram'];
// satuan bawaan barang katalog, selain ini memakai pcs
export const UKURAN = { beras: 'kg', gula: 'kg', telur: 'kg', bawang: 'kg', minyak: 'liter' };

/* ---------- gaya tokoh 3D ----------
   Gaya satu anggota: j jenis (L/P), r rambut, w warna rambut, p penutup kepala, k warna kerudung, a aksesori, s kulit, b baju (0 = bawaan). */
export const NAMA_GAYA = {
  L: 'Laki-laki', P: 'Perempuan',
  samping: 'Sisir samping', belakang: 'Sisir belakang', jambul: 'Berjambul', cepak: 'Cepak', ikal: 'Ikal', poni: 'Poni depan', jambulsamping: 'Jambul menyamping', jambulanak: 'Jambul lancip', belahtengah: 'Belah tengah',
  terurai: 'Panjang terurai', sanggul: 'Sanggul atas', bob: 'Bob', kuncirbahu: 'Kuncir di bahu', kuncirdua: 'Kuncir dua', kuncirkuda: 'Kuncir kuda', bando: 'Bando', sejumput: 'Sejumput', pita: 'Pita',
  tanpa: 'Tanpa', peci: 'Peci', topi: 'Topi', bergo: 'Bergo', segiempat: 'Segi empat', pashmina: 'Pashmina', syari: "Syar'i",
  kacamata: 'Kacamata', kumis: 'Kumis', tipis: 'Jenggot tipis', dagu: 'Jenggot dagu', rahang: 'Garis rahang', anting: 'Anting'
};
export const WARNA_RAMBUT = ['#22130d', '#3a1c12', '#6b3a1e', '#c9c6c2'], WARNA_KERUDUNG = ['#8a5cf0', '#f58ab5', '#ead9bd', '#23397a', '#2f8f6b', '#2b2630'];
export const KULIT = ['#f2c39b', '#d99a6c', '#a86b43', '#fbdcc0'], BAJU = ['', '#d63a80', '#2467c9', '#2f9e62', '#e5432d', '#7a48d8', '#ffffff'];
export const BAJU_ASLI = { I: '#d63a80', S: '#2467c9', O: '#7a48d8', A: '#ffb81c', L: '#b5e36b', B: '#8fd6ff' };
export const kerudung = p => ['bergo', 'segiempat', 'pashmina', 'syari'].includes(p);
const DEWASA = {
  P: { r: ['terurai', 'sanggul', 'bob', 'kuncirbahu'], p: ['tanpa', 'bergo', 'segiempat', 'pashmina', 'syari'], a: ['tanpa', 'kacamata', 'anting'] },
  L: { r: ['samping', 'belakang', 'jambul', 'cepak', 'ikal'], p: ['tanpa', 'peci', 'topi'], a: ['tanpa', 'kacamata', 'kumis', 'tipis', 'dagu', 'rahang'] }
}, ANAK = {
  P: { r: ['kuncirdua', 'kuncirkuda', 'bob', 'bando'], p: ['tanpa', 'bergo', 'topi'], a: ['tanpa', 'kacamata'] },
  L: { r: ['poni', 'jambulsamping', 'jambulanak', 'belahtengah'], p: ['tanpa', 'topi', 'peci'], a: ['tanpa', 'kacamata'] }
}, BAYI = { r: ['sejumput', 'pita'], p: ['tanpa'], a: ['tanpa'] };
export const bisaJenis = r => r === 'A' || r === 'L' || r === 'O';
// Pilihan yang tersedia untuk peran dan jenis tertentu
export const pilihan = (r, j) => r === 'B' ? BAYI : (r === 'A' || r === 'L' ? ANAK : DEWASA)[r === 'I' ? 'P' : r === 'S' ? 'L' : j === 'L' ? 'L' : 'P'];
// Memastikan semua isian gaya sah untuk perannya
export function rapikan(r, t) {
  t = t && typeof t === 'object' ? { ...t } : {};
  if (t.a === 'janggut') t.a = 'tipis'; if (t.r === 'samping' && (r === 'A' || r === 'L')) t.r = 'jambulsamping'; // nama lama
  const j = r === 'I' ? 'P' : r === 'S' ? 'L' : t.j === 'L' ? 'L' : 'P', o = pilihan(r, j), n = (v, l) => Number.isInteger(v) && v >= 0 && v < l.length ? v : 0, p = o.p.includes(t.p) ? t.p : 'tanpa';
  return { j, r: o.r.includes(t.r) ? t.r : o.r[0], w: n(t.w, WARNA_RAMBUT), p, k: n(t.k, WARNA_KERUDUNG), a: o.a.includes(t.a) && !(kerudung(p) && t.a === 'anting') ? t.a : 'tanpa', s: n(t.s, KULIT), b: n(t.b, BAJU) };
}
// Gaya awal anggota baru. Dipakai juga untuk memindahkan data lama berbentuk [gaya, kulit, baju].
export function gayaAwal(r, [g = 0, s = 0, b = 0] = []) {
  const D = { I: [{ p: 'bergo' }, { r: 'terurai', w: 1 }, { r: 'sanggul', w: 2 }], S: [{ r: 'samping', a: 'kacamata' }, { p: 'peci' }, { r: 'cepak', a: 'tipis' }], O: [{ p: 'bergo' }, { r: 'terurai', w: 3 }, { r: 'sanggul', w: 3 }],
    A: [{ j: 'L', p: 'topi', w: 1 }, { j: 'P', r: 'kuncirdua', w: 1 }, { j: 'L', r: 'jambulsamping', w: 1 }], B: [{}, { r: 'pita' }, {}] };
  return rapikan(r, { ...(D[r === 'L' ? 'A' : r][g] || {}), s, b });
}
