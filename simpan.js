// Rak Belanja v1.1.2 - penyimpanan di memori HP (IndexedDB, cadangan localStorage)
const NAMA = 'rak-belanja', KUNCI = 'data';
let buka;
const db = () => buka ||= new Promise((ok, gagal) => {
  const r = indexedDB.open(NAMA, 1);
  r.onupgradeneeded = () => r.result.createObjectStore('simpan');
  r.onsuccess = () => { r.result.onversionchange = () => { r.result.close(); buka = null; }; ok(r.result); };
  r.onerror = () => gagal(r.error);
}).catch(e => { buka = null; throw e; });
const jalan = (mode, f) => db().then(d => new Promise((ok, gagal) => {
  const t = d.transaction('simpan', mode), r = f(t.objectStore('simpan'));
  t.oncomplete = () => ok(r.result); t.onerror = t.onabort = () => gagal(t.error);
}));
const lokal = () => { try { return JSON.parse(localStorage.getItem(NAMA)); } catch { return null; } };

export async function baca() {
  let a = null;
  try { a = await jalan('readonly', s => s.get(KUNCI)); } catch { /* pakai localStorage */ }
  const b = lokal();
  return (b?.rev || 0) > (a?.rev || 0) ? b : a || b;
}
export async function tulis(data) {
  try { await jalan('readwrite', s => s.put(data, KUNCI)); try { localStorage.removeItem(NAMA); } catch { /* abaikan */ } }
  catch { localStorage.setItem(NAMA, JSON.stringify(data)); }
}
export async function hapus() {
  try { localStorage.removeItem(NAMA); } catch { /* abaikan */ }
  await jalan('readwrite', s => s.clear());
}
