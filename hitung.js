// Rak Belanja v1.1.1 - penghitung untuk kalkulator, tanpa eval
// Kali dan bagi didahulukan. Persen setelah + atau - dihitung dari jumlah sebelumnya, seperti kalkulator HP:
// 20000-10% = 18000, dan 100000-50%-20% = 40000. "hemat" adalah total potongan dari semua -x%.
const TANDA = /[+\-*/]/;
export const pecah = t => t.match(/\d+(?:\.\d*)?%?|[+\-*/]/g) || [];
export function hitung(teks) {
  const t = pecah(teks); while (t.length && TANDA.test(t.at(-1))) t.pop();
  if (!t.length) return null;
  let i = 0, hasil = 0, hemat = 0, tanda = '+';
  if (t[0] === '-') { tanda = '-'; i = 1; }
  while (i < t.length) {
    let persen = t[i].endsWith('%'), n = parseFloat(t[i++]), tunggal = true;
    if (persen) n /= 100;
    while (t[i] === '*' || t[i] === '/') {
      const m = t[i + 1].endsWith('%') ? parseFloat(t[i + 1]) / 100 : parseFloat(t[i + 1]);
      if (t[i] === '/' && !m) return { galat: 'Tidak bisa dibagi nol' };
      n = t[i] === '*' ? n * m : n / m; tunggal = false; i += 2;
    }
    if (persen && tunggal && i > 1) { n *= hasil; if (tanda === '-') hemat += n; }
    hasil += tanda === '-' ? -n : n; tanda = t[i++];
  }
  const bulat = x => Math.round(x * 100) / 100;
  return Number.isFinite(hasil) && Math.abs(hasil) < 1e12 ? { hasil: bulat(hasil), hemat: bulat(hemat) } : { galat: 'Angkanya terlalu besar' };
}
// Menambahkan satu tombol ke hitungan. Tombol yang tidak masuk akal diabaikan.
export function tekan(teks, k) {
  const akhir = pecah(teks).at(-1) || '', angka = /\d/.test(akhir), op = TANDA.test(akhir) && !angka;
  if (k === 'C') return '';
  if (k === 'hapus') return teks.slice(0, -1);
  if (teks.length > 60 && k !== 'C') return teks;
  if (TANDA.test(k) && k.length === 1) return op ? teks.slice(0, -1) + k : teks ? teks.replace(/\.$/, '') + k : teks;
  if (/^-\d+%$/.test(k)) return op ? tekan(teks.slice(0, -1), k) : teks ? teks.replace(/\.$/, '') + k : teks;
  if (k === '%') return angka && !akhir.endsWith('%') ? teks.replace(/\.$/, '') + '%' : teks;
  if (akhir.endsWith('%')) return teks;
  if (k === '.') return akhir.includes('.') ? teks : teks + (angka ? '.' : '0.');
  if (/^0+$/.test(k) && !angka) return teks + '0';
  if (akhir === '0') return /^0+$/.test(k) ? teks : teks.slice(0, -1) + k;
  const [bulat, des] = (akhir + k).split('.'); return (angka && (bulat.length > 9 || des?.length > 2)) ? teks : teks + k;
}
