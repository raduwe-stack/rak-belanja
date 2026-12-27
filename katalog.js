// Rak Belanja v1.0.0 - katalog umum tanpa merek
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
  ["parfum", "Parfum", "parfum wangi deodoran cologne serum skincare"],
  ["kucing", "Makanan hewan", "kucing anjing whiskas pet hewan pasir burung"],
  ["galon", "Galon air", "galon air mineral aqua"],
  ["gas", "Tabung gas", "gas elpiji lpg"],
  ["apel", "Buah", "apel buah jeruk pisang mangga semangka anggur pepaya"],
  ["wortel", "Sayur", "wortel sayur bayam kangkung kol buncis tomat cabai cabe kentang"],
  ["ikan", "Ikan", "ikan lele udang cumi tongkol seafood"],
  ["ayam", "Ayam & daging", "ayam daging sapi bakso sosis nugget"],
  ["roti", "Roti", "roti kue selai donat"],
  ["keju", "Keju", "keju mentega margarin butter"],
  ["dot", "Botol bayi", "dot botol bayi"],
  ["boneka", "Mainan", "mainan boneka hadiah kado"],
  ["baju", "Pakaian", "baju kaos pakaian seragam celana jilbab kerudung kaus kaki"],
  ["obat", "Obat & vitamin", "obat vitamin tablet kapsul suplemen paracetamol"],
  ["lampu", "Lampu", "lampu bohlam"],
  ["baterai", "Baterai", "baterai batre baterei"],
  ["sapu", "Alat kebersihan", "sapu pel lap sikat kemoceng spons"],
  ["tanaman", "Tanaman", "tanaman pupuk pot bunga bibit"]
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
// banyaknya pilihan gaya rambut, warna kulit, dan warna baju tokoh 3D
export const GAYA = [3, 4, 7];
