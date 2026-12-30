// Rak Belanja v1.1.4 - gerakan halus. Semuanya berhenti saat "Kurangi efek" dinyalakan atau HP meminta gerakan dikurangi.
export const tenang = () => document.documentElement.classList.contains('calm') || matchMedia('(prefers-reduced-motion:reduce)').matches;
const rp = n => 'Rp' + Math.round(n).toLocaleString('id-ID');

/* ---------- angka naik ---------- */
const angka = new Map(); // id elemen -> angka yang sedang terlihat
let hitungan = 0;
export function naik(el, tuju, dari = angka.get(el.id)) {
  const tanda = el.dataset.k = String(++hitungan);
  if (tenang() || dari === undefined || dari === tuju) { angka.set(el.id, tuju); el.textContent = rp(tuju); return; }
  const t0 = performance.now();
  (function jalan(t) {
    if (!el.isConnected || el.dataset.k !== tanda) return;
    const p = Math.min(1, Math.max(0, (t - t0) / 380)), n = p === 1 ? tuju : dari + (tuju - dari) * (1 - (1 - p) ** 3);
    angka.set(el.id, n); el.textContent = rp(n); if (p < 1) requestAnimationFrame(jalan);
  })(t0);
}

/* ---------- perpindahan antar gambar ulang ---------- */
let lama = { posisi: new Map(), ikon: null, bar: null, nav: null };
// Dipanggil sebelum layar digambar ulang: mencatat letak baris dan ikon yang baru dicentang
export function catat(app, id) {
  const posisi = new Map(); for (const c of app.querySelectorAll('.cr')) posisi.set(c.querySelector('.ck').id, c.getBoundingClientRect().top);
  const sp = id && document.getElementById('c-' + id)?.querySelector('.sp');
  lama = { ...lama, posisi, ikon: sp ? { r: sp.getBoundingClientRect(), bg: sp.style.backgroundImage } : null };
}
// Dipanggil sesudahnya. sama = layar yang sama digambar ulang, arah = 1 maju, -1 mundur
export function lanjut(app, { sama, arah }) {
  const diam = tenang();
  app.classList.toggle('kn', !sama && arah > 0); app.classList.toggle('kr', !sama && arah < 0);
  for (const e of app.querySelectorAll('[data-n]')) { if (!sama) angka.delete(e.id); naik(e, +e.dataset.n); }
  geserLebar(app.querySelector('.pg i'), 'bar', sama); geserLebar(app.querySelector('.nv'), 'nav', true);
  if (diam || !sama) { lama.ikon = null; return; }
  const h = innerHeight;
  for (const c of app.querySelectorAll('.cr')) {
    const y0 = lama.posisi.get(c.querySelector('.ck').id), y1 = c.getBoundingClientRect().top, d = y0 - y1;
    if (y0 === undefined || Math.abs(d) < 2 || (Math.min(y0, y1) > h || Math.max(y0, y1) < 0)) continue;
    c.animate([{ transform: `translateY(${Math.max(-h, Math.min(h, d))}px)` }, { transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' });
  }
  if (lama.ikon) terbang(app, lama.ikon); lama.ikon = null;
}
function geserLebar(el, nama, pakai) {
  if (!el) { lama[nama] = null; return; }
  const v = el.dataset.v, dulu = lama[nama]; lama[nama] = v;
  if (pakai && dulu !== null && dulu !== v && !tenang()) { el.style.transition = 'none'; el.style.setProperty('--v', dulu); el.getBoundingClientRect(); el.style.transition = ''; }
  el.style.setProperty('--v', v);
}
// Ikon melayang dari barisnya ke keranjang. Kalau keranjang sudah tergulir, tujuannya keranjang kecil di atas.
function terbang(app, { r, bg }) {
  const slot = app.querySelector('.bk .jt'), kecil = app.querySelector('.mk'), kep = app.querySelector('.tkh')?.getBoundingClientRect().bottom || 0;
  let t = slot?.getBoundingClientRect(); const mini = !t || t.top + t.height / 2 < kep + 10; if (mini) t = kecil?.getBoundingClientRect(); if (!t?.width) return;
  const e = document.createElement('i'); e.className = 'tb'; e.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;background-image:${bg.replace(/"/g, "'")}`; document.body.append(e);
  const x = t.left + t.width / 2 - r.left - r.width / 2, y = t.top + t.height / 2 - r.top - r.height / 2, z = mini ? .5 : t.width / r.width;
  const muncul = mini ? null : slot.animate([{ opacity: 0 }, { opacity: 0 }], { duration: 460 });
  const a = e.animate([{ transform: 'none', easing: 'ease-out' }, { transform: `translate(${x * .55}px,${Math.min(y * .75, y + 40) - 34}px) scale(${(1 + z) / 2 + .15}) rotate(-14deg)`, offset: .55, easing: 'ease-in' }, { transform: `translate(${x}px,${y}px) scale(${z})` }], { duration: 480 });
  a.onfinish = a.oncancel = () => { e.remove(); muncul?.cancel(); if (e.isConnected || !kecil?.isConnected) return; (mini ? kecil : app.querySelector('.bk')).animate([{ transform: 'none' }, { transform: 'scale(1.06,.95)' }, { transform: 'none' }], { duration: 220 }); };
}

/* ---------- kepala layar Belanja mengecil saat digulir ---------- */
export function gulir(app) {
  const s = app.querySelector('.scr'), k = app.querySelector('.kj'); if (!k) return app.classList.remove('kc');
  const y = s.scrollTop; app.classList.toggle('kc', app.classList.contains('kc') ? y > 24 : y > 110 && s.scrollHeight - s.clientHeight > 200);
  k.style.setProperty('--g', tenang() ? 0 : Math.min(1, y / 230).toFixed(3));
}

/* ---------- geser untuk menutup ---------- */
export function geserTutup(el, { arah, tutup, boleh = () => true }) {
  let a = null;
  const lepas = () => { el.style.transition = el.style.transform = ''; a = null; };
  el.addEventListener('touchstart', e => { if (a) lepas(); a = e.touches.length === 1 && boleh(e.target) ? { x: e.touches[0].clientX, y: e.touches[0].clientY, t: e.timeStamp, d: 0, on: false } : null; }, { passive: true });
  el.addEventListener('touchmove', e => {
    if (!a) return; const x = e.touches[0].clientX - a.x, y = e.touches[0].clientY - a.y;
    if (!a.on) {
      if (Math.hypot(x, y) < 9) return;
      const cocok = arah === 'bawah' ? y > 0 && y > Math.abs(x) * 1.3 && el.scrollTop <= 0 : y < Math.abs(x) || y < 0;
      if (!cocok || !e.cancelable) { a = null; return; } a.on = true; a.datar = arah !== 'bawah' && Math.abs(x) > Math.abs(y); el.style.transition = 'none';
    }
    e.preventDefault(); a.d = arah === 'bawah' ? Math.max(0, y) : a.datar ? x : Math.min(0, y); a.akhir = e.timeStamp;
    el.style.transform = a.datar ? `translateX(${a.d}px)` : `translateY(${a.d}px)`;
  }, { passive: false });
  el.addEventListener('touchend', () => {
    if (!a?.on) { a = null; return; }
    const cepat = Math.abs(a.d) / Math.max(1, a.akhir - a.t) > .55 && Math.abs(a.d) > 30, jadi = cepat || Math.abs(a.d) > (arah === 'bawah' ? Math.min(150, el.offsetHeight * .3) : 60); lepas(); if (jadi) tutup();
  });
  el.addEventListener('touchcancel', lepas);
}

/* ---------- layar tetap menyala dan getar ---------- */
let kunci = null, ingin = false;
export const bisaNyala = 'wakeLock' in navigator;
export async function nyala(mau) {
  ingin = mau && !document.hidden; if (!bisaNyala) return;
  if (!ingin) { const k = kunci; kunci = null; k?.release?.().catch(() => { /* sudah lepas */ }); return; }
  if (kunci) return; kunci = {};
  try { const k = await navigator.wakeLock.request('screen'); if (!ingin) { kunci = null; return void k.release(); } kunci = k; k.addEventListener('release', () => { if (kunci === k) kunci = null; }); }
  catch { kunci = null; /* baterai hemat atau tidak diizinkan */ }
}
export const getar = pola => { if (!tenang()) try { navigator.vibrate?.(pola); } catch { /* tidak didukung */ } };
