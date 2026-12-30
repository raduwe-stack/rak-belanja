// Rak Belanja v1.1.4 - layar dan alur aplikasi
import { CAT, EXTRA, ROOMS, ROLES, COL, WARNA, SATUAN, UKURAN, NAMA_GAYA, WARNA_RAMBUT, WARNA_KERUDUNG, KULIT, BAJU, BAJU_ASLI, kerudung, bisaJenis, pilihan, rapikan, gayaAwal } from './katalog.js';
import { baca, tulis, hapus } from './simpan.js';
import { hitung, tekan, pecah } from './hitung.js';
import { tenang, naik, catat, lanjut, gulir, geserTutup, bisaNyala, nyala, getar } from './gerak.js';

// UJI 0 = versi resmi; di atas 0 = kiriman uji coba. Samakan dengan sw.js
const VERSI = '1.1.4', UJI = 0;
const $ = i => document.getElementById(i), app = $('app');
const IK = [['lain', 'Kardus', '']].concat(EXTRA, CAT.map(c => [c[0], c[1], c[1] + ' ' + c[5]]));
const IKSET = new Set(IK.map(k => k[0]));

/* ---------- alat bantu ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const id3 = n => Math.abs(n).toLocaleString('id-ID'), rp = n => 'Rp' + id3(n);
const num = s => Math.min(+String(s).replace(/\D/g, '') || 0, 999999999);
// Jumlah boleh desimal: 0,5 atau 0.5. Titik ribuan seperti 1.500 dibaca seribu lima ratus.
// Angka dari memori sudah pasti desimal, jadi hanya teks ketikan yang diperiksa titik ribuannya.
const jml = t => { const angkaAsli = typeof t === 'number'; t = String(t).trim(); t = !angkaAsli && /^[1-9]\d{0,2}\.\d{3}$/.test(t) ? t.replace('.', '') : t.replace(',', '.'); const n = Math.round(parseFloat(t) * 1000) / 1000; return n > 0 ? Math.min(n, 9999) : 0; };
const ang3 = n => n.toLocaleString('id-ID', { maximumFractionDigits: 3 });
const hari = (d = new Date()) => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-');
const tgl = t => { const [y, m, d] = t.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }); };

/* ---------- data ---------- */
const fresh = () => ({ v: 1, rev: 0, step: 'wel', room: 'dapur', mem: [{ id: 'm1', r: 'I', n: '', t: gayaAwal('I') }], items: null, kat: [], budget: 0, seq: 1, toko: [''], hist: [], cadang: '', calm: false, nyala: true, awal: 'keluarga', mutu: 'auto', tawar: false, buka: '' });
let s = fresh();

// Memeriksa data dari memori HP atau file cadangan. Yang tidak dikenali dibuang.
function bersih(o) {
  if (!o || typeof o !== 'object' || !Array.isArray(o.mem)) return null;
  const str = (v, n) => typeof v === 'string' ? v.slice(0, n) : '', nil = v => Number.isFinite(v) && v >= 0 ? Math.min(v, 999999999) : 0, ang = (v, d = 0) => Number.isFinite(v) && v >= 0 ? Math.min(Math.round(v), 999999999) : d;
  const day = v => /^\d{4}-\d\d-\d\d$/.test(v) ? v : '';
  const mem = o.mem.filter(m => m && ROLES[m.r] && /^m\d{1,6}$/.test(m.id)).slice(0, 8).map(m => ({ id: m.id, r: m.r, n: str(m.n, 20), t: m.t ? rapikan(m.r, m.t) : gayaAwal(m.r, Array.isArray(m.g) ? m.g : []) }));
  const kat = (Array.isArray(o.kat) ? o.kat : []).filter(k => k && /^k\d{1,6}$/.test(k.id) && str(k.n, 24).trim()).slice(0, 12).map(k => ({ id: k.id, n: str(k.n, 24), c: WARNA.includes(k.c) ? k.c : WARNA[0] }));
  const adaR = v => typeof v === 'string' && (Object.hasOwn(ROOMS, v) || kat.some(k => k.id === v));
  const toko = Array.isArray(o.toko) && o.toko.length ? o.toko.slice(0, 9).map(n => str(n, 24)) : [''];
  const seen = new Set();
  const items = Array.isArray(o.items) ? o.items.filter(i => i && /^[a-z0-9]{1,24}$/i.test(i.id) && str(i.n, 40).trim() && !seen.has(i.id) && seen.add(i.id)).slice(0, 600).map(i => ({
    id: i.id, n: str(i.n, 40), b: str(i.b, 30).trim(), rm: adaR(i.rm) ? i.rm : 'dapur', own: mem.some(m => m.id === i.own) ? i.own : 'K', w: i.w ? 1 : 0, p: nil(i.p), q: jml(i.q ?? 1) || 1,
    u: SATUAN.includes(i.u) ? i.u : i.p ? 'pcs' : UKURAN[i.id] || 'pcs', // data lama yang sudah berharga tetap dihitung per pcs
    ic: IKSET.has(i.ic) ? i.ic : 'lain', need: !!i.need, later: !!i.later, done: Number.isFinite(i.done) ? i.done : 0, t: Math.min(ang(i.t), toko.length - 1), last: nil(i.last), del: !!i.del, hid: !!i.hid
  })) : null;
  const hist = Array.isArray(o.hist) ? o.hist.filter(h => h && day(h.d) && Array.isArray(h.i)).slice(-36).map(h => ({ d: h.d, i: h.i.filter(x => Array.isArray(x) && typeof x[0] === 'string').slice(0, 600).map(x => [x[0].slice(0, 24), nil(x[1]), jml(x[2] ?? 1) || 1, SATUAN.includes(x[3]) ? x[3] : 'pcs', ...(Number.isFinite(x[4]) ? [Math.min(ang(x[4]), 8)] : [])]), ...(Array.isArray(h.t) ? { t: h.t.slice(0, 9).map(n => str(n, 24)) } : {}) })) : [];
  return { ...fresh(), rev: Number.isFinite(o.rev) ? o.rev : 0, step: items ? (['mem', 'cek', 'atur', 'toko', 'harga', 'lain'].includes(o.step) ? o.step : 'cek') : o.step === 'mem' ? 'mem' : 'wel',
    room: adaR(o.room) ? o.room : 'dapur', mem, items, kat, toko, budget: ang(o.budget), seq: Math.max(ang(o.seq, 1), ...mem.map(m => +m.id.slice(1)), ...kat.map(k => +k.id.slice(1))), hist, cadang: day(o.cadang) || '', calm: !!o.calm, nyala: o.nyala !== false, awal: ['keluarga', 'rak', 'mati'].includes(o.awal) ? o.awal : 'keluarga', mutu: ['auto', '2d', '3d'].includes(o.mutu) ? o.mutu : 'auto', tawar: !!o.tawar, buka: day(o.buka) || '' };
}
let antre = Promise.resolve(), gagalSimpan = false;
function save() {
  s.rev++;
  const salin = structuredClone(s);
  antre = antre.then(() => tulis(salin)).then(() => { gagalSimpan = false; }, () => { if (!gagalSimpan) bar('Data gagal disimpan. Periksa sisa memori HP.'); gagalSimpan = true; });
}

const brg = id => s.items.find(i => i.id === id);
const live = () => (s.items || []).filter(i => !i.del && !i.hid), need = () => live().filter(i => i.need), buy = () => need().filter(i => !i.later);
// p = harga per satuan, dihitung dari total yang dibayar dibagi jumlah
const tot = i => Math.round(i.p * i.q), setTot = (i, t) => { i.p = t / i.q; };
const ruang = () => [...Object.entries(ROOMS).map(([id, [n, c]]) => ({ id, n, c })), ...s.kat];
const sum = l => l.reduce((a, i) => a + tot(i), 0), noP = l => l.filter(i => !i.p).length, qt = i => i.u === 'pcs' ? (i.q === 1 ? '' : ' ×' + ang3(i.q)) : ` ${ang3(i.q)} ${i.u}`;
// Tombol kecil untuk memindahkan barang ke toko lain, hanya ada kalau belanja di lebih dari satu toko
const gnt = i => s.toko.length > 1 && i.done ? `<button class="gt" id="g-${i.id}" data-a="pindah" data-v="${i.id}" aria-label="${esc(i.n)} dibeli di ${esc(namaT(i.t))}, ganti toko">${esc(namaT(i.t))} · <u>ganti</u></button>` : '';
const mrk = i => i.b ? `<small class="mr">${esc(i.b)}</small>` : '';
const diff = i => { const d = i.last && i.p ? Math.round(i.p - i.last) : 0; return d ? (d > 0 ? 'naik ' : 'turun ') + rp(d) + (i.u === 'pcs' && i.q === 1 ? '' : ' per ' + i.u) : ''; };
const langkah = u => u === 'liter' || u === 'kg' ? .5 : u === 'ml' || u === 'gram' ? 100 : 1;
function who(w) {
  const i = s.mem.findIndex(m => m.id === w); if (i < 0) return { n: 'Keluarga', c: '#8b7383' };
  const m = s.mem[i], k = s.mem.filter(x => x.r === m.r);
  return { n: m.n.trim() || ROLES[m.r] + (k.length > 1 ? ' ' + (k.indexOf(m) + 1) : ''), c: COL[i % COL.length] };
}
// Menyesuaikan isi rak dengan anggota rumah, tanpa menghapus harga dan tanda yang sudah ada
function fill() {
  const old = s.items || [], ada = w => s.mem.some(m => m.id === w);
  s.items = CAT.map(([id, n, rm, r, w]) => {
    const o = old.find(x => x.id === id), m = s.mem.find(x => x.r === r), own = r === 'K' ? 'K' : m?.id;
    if (o) return { ...o, own: ada(o.own) ? o.own : own || 'K', hid: r !== 'K' && !m && !ada(o.own) };
    return own ? { id, n, b: '', rm, own, w, p: 0, q: 1, u: UKURAN[id] || 'pcs', ic: id, need: false, later: false, done: 0, t: 0, last: 0, del: false, hid: false } : null;
  }).filter(Boolean).concat(old.filter(o => !CAT.some(c => c[0] === o.id)).map(o => ada(o.own) ? o : { ...o, own: 'K' }));
}
// Satu kali belanja bisa di beberapa toko. s.toko berisi nama tokonya, dan i.t menunjuk toko tempat barang dibeli.
const kini = () => s.toko.length - 1, namaT = t => s.toko[t].trim() || 'Toko ' + (t + 1), buka = new Set();
const bagi = l => s.toko.map((_, t) => [t, l.filter(i => i.t === t)]).filter(x => x[1].length);
function verd() {
  const l = buy(), d = s.budget - sum(l), k = noP(l), info = k ? `${k} barang belum ada harganya, jadi total bisa bertambah.` : '';
  if (!s.budget) return ['Isi anggaran untuk melihat sisanya', 'ver', info];
  return [d < 0 ? 'Lebih ' + rp(d) : k === l.length ? 'Belum ada harga' : (k ? 'Sisa sementara ' : 'Cukup, sisa ') + rp(d), d < 0 ? 'ver over' : 'ver', info];
}

/* ---------- pemasangan ---------- */
const terpasang = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
let tawaran = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); tawaran = e; if (['wel', 'lain'].includes(s.step)) draw(false); });
addEventListener('appinstalled', () => { tawaran = null; navigator.storage?.persist?.(); bar('Rak Belanja sudah terpasang. Buka dari layar utama HP.'); draw(false); });
const pasang = () => terpasang() ? '' : ios
  ? `<div class="card"><h2>Pasang dulu di iPhone</h2><p>Tanpa dipasang, data bisa terhapus sendiri oleh Safari.</p><ol><li>Buka halaman ini di Safari</li><li>Tekan tombol Bagikan</li><li>Pilih <b>Tambah ke Layar Utama</b></li></ol></div>`
  : tawaran ? `<div class="card"><h2>Pasang di HP</h2><p>Ikonnya muncul di layar utama dan bisa dibuka tanpa internet.</p><button class="go" data-a="pasang">Pasang</button></div>`
  : `<div class="card"><h2>Pasang di HP</h2><p>Di Chrome, buka menu titik tiga, lalu pilih <b>Tambahkan ke layar utama</b>.</p></div>`;

/* ---------- potongan tampilan ---------- */
let spin = null, drop = null, last = '', langkahL = '';
const sp = (i, c = '') => `<i class="sp ${c}" style="background-image:url(ikon/${esc(i)}.webp)"></i>`;
const KAL = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="2.5" width="16" height="19" rx="3.5"/><path d="M8 7h8M8.2 12h.01M12 12h.01M15.8 12h.01M8.2 16.5h.01M12 16.5h.01M15.8 16.5h.01"/></svg>';
const pin = i => `<div class="pw"><button class="kl" id="h-${i.id}" data-a="kalk" data-v="${i.id}" aria-label="Hitung harga ${esc(i.n)}">${KAL}</button><input class="pi" id="p-${i.id}" data-p="${i.id}" inputmode="numeric" maxlength="11" autocomplete="off" enterkeyhint="next" placeholder="Total" aria-label="Total harga ${esc(i.n + qt(i))}" value="${i.p ? id3(tot(i)) : ''}"></div>`;
const URUT = ['cek', 'atur', 'toko', 'harga', 'lain'], NAV = { cek: 0, atur: 1, toko: 2, harga: 2, lain: 3 };
const lencana = () => { const n = buy().filter(i => !i.done).length; return n ? `<small class="ln" aria-label=", ${n} barang belum dibeli">${n > 99 ? '99+' : n}</small>` : ''; };
const nav = () => `<nav><i class="nv" data-v="${NAV[s.step]}" style="--v:${NAV[s.step]}"></i>${[['cek', 'Cek'], ['atur', 'Atur'], ['toko', 'Belanja'], ['lain', 'Lainnya']].map(([k, t]) => `<button id="n-${k}" data-a="step" data-v="${k}" aria-pressed="${s.step === k || (k === 'toko' && s.step === 'harga')}">${t}${k === 'toko' ? lencana() : ''}</button>`).join('')}</nav>`;
const POS = [[50, 22, -10], [122, 4, 4], [192, 22, 11], [84, 48, -14], [156, 46, 8], [210, 58, 14], [42, 60, -5], [120, 62, 0]];
const basket = (l, anim) => `<div class="bk" aria-hidden="true"><img class="b" src="ikon/keranjang-belakang.webp" alt="">${l.slice(-8).map((i, k) => `<div class="${anim === 'all' ? 'drop' : anim === i.id ? 'jt' : ''}" style="left:${POS[k][0] - 14}px;top:${POS[k][1]}px;${anim === 'all' ? `animation-delay:${k * .12}s;animation-fill-mode:backwards` : ''}"><div style="rotate:${POS[k][2]}deg">${sp(i.ic || i)}</div></div>`).join('')}<img class="b" src="ikon/keranjang-depan.webp" alt=""></div>`;
const kosong = (h, p) => `<div class="scr pad"><h1>${h}</h1><p>${p}</p><button class="go" style="margin-top:18px" data-a="step" data-v="cek">Buka rak</button></div>`;

/* ---------- layar ---------- */
const V = {
  wel: () => `<div class="scr"><div class="wel pad"><h1>Belanja bulanan tanpa ada yang terlewat</h1><p>Lihat rak di rumah, atur anggaran, lalu berangkat.</p>${ios && !terpasang() ? pasang() : ''}${basket(['beras', 'minyak', 'susu', 'telur', 'detergen', 'popok'], 'all')}${tawaran && !terpasang() ? '<button style="width:100%;margin-top:10px" data-a="pasang">Pasang di HP</button>' : ''}<p style="text-align:center;font-size:14px"><button style="background:none;min-height:44px" data-a="pulih">Punya file cadangan? Pulihkan</button></p></div></div><div class="foot"><button class="go" data-a="step" data-v="mem">${ios && !terpasang() ? 'Lanjut tanpa memasang' : 'Mulai'}</button></div>`,

  mem: () => `<div class="scr pad"><h1>Siapa saja di rumah?</h1><p>Isi rak menyesuaikan pilihanmu. Nama boleh dikosongkan.</p><div class="roles">${Object.entries(ROLES).map(([k, t]) => `<button id="r-${k}" data-a="addm" data-v="${k}">+ ${t}</button>`).join('')}</div><div style="margin-top:18px">${s.mem.map((m, i) => `<div class="mem"><i class="dot" style="background:${COL[i % COL.length]}"></i><b>${ROLES[m.r]}</b><input id="nm-${m.id}" data-m="${m.id}" value="${esc(m.n)}" placeholder="Nama" aria-label="Nama ${ROLES[m.r]}" maxlength="20" autocomplete="off"><button class="x" data-a="delm" data-v="${m.id}" aria-label="Hapus ${ROLES[m.r]}">×</button></div>`).join('')}</div>${s.mem.length ? '<button style="width:100%;margin-top:12px" data-a="gaya">Atur gaya keluarga</button>' : ''}</div><div class="foot"><button class="go" data-a="fill">${s.items ? 'Simpan' : 'Isi rak saya'}</button></div>`,

  cek: () => {
    const cell = [...live().filter(i => i.rm === s.room), null], rows = []; while (cell.length) rows.push(cell.splice(0, 3));
    const n = need().length;
    return `<div style="padding:18px 18px 0"><h1>Apa yang habis?</h1><p>Ketuk barangnya. Ketuk namanya untuk mengubah jumlah atau harga.</p></div>
<div class="tabs" id="tabs">${ruang().filter(k => k.id !== 'anak' || s.room === 'anak' || live().some(i => i.rm === 'anak')).map(k => { const c = need().filter(i => i.rm === k.id).length; return `<button id="t-${k.id}" data-a="room" data-v="${k.id}" aria-pressed="${s.room === k.id}">${esc(k.n)}${c ? ` (${c})` : ''}</button>`; }).join('')}<button id="tk" data-a="kbaru">+ Kategori</button></div>
<div class="scr">${rows.map(r => `<div class="shelf"><div class="sh">${r.map(i => i
      ? `<button class="it ${i.need ? 'out' : ''}" id="i-${i.id}" data-a="need" data-v="${i.id}" aria-pressed="${i.need}" aria-label="${esc(i.n)}, ${i.need ? 'habis' : 'masih ada'}">${sp(i.ic, spin === i.id ? 'spin' : '')}</button>`
      : `<button class="it" id="new" data-a="new" aria-label="Tambah barang lain">${sp('lain')}</button>`).join('')}</div><div class="sh pl">${r.map(i => {
        if (!i) return '<button class="lb" data-a="new">+ Barang lain</button>';
        const w = who(i.own);
        return `<button class="lb ${i.need ? 'need' : ''}" id="l-${i.id}" data-a="edit" data-v="${i.id}" aria-label="Ubah ${esc(i.n)}">${esc(i.n)}${qt(i)}${mrk(i)}<small><i class="dot" style="background:${w.c}"></i>${esc(w.n)}</small></button>`;
      }).join('')}</div></div>`).join('')}${s.kat.some(k => k.id === s.room) ? '<div style="padding:4px 18px 20px"><button style="width:100%" data-a="kubah">Ubah kategori ini</button></div>' : ''}</div>
<div class="foot"><button class="go" data-a="step" data-v="atur">${n ? `Atur ${n} barang` : 'Belum ada yang habis'}</button></div>`;
  },

  atur: () => {
    const l = need(); if (!l.length) return kosong('Belum ada daftar', 'Tandai dulu barang yang habis di Cek.');
    const row = i => `<div class="r"><button class="rb" id="a-${i.id}" data-a="later" data-v="${i.id}" aria-pressed="${i.later}">${sp(i.ic)}<span><mark>${esc(i.n)}${qt(i)}</mark>${mrk(i)}${diff(i) ? `<small>${diff(i)}</small>` : ''}</span></button>${i.later ? '<em>Tunda</em>' : `<div class="hk"><button class="pr ${i.p ? '' : 'no'}" id="q-${i.id}" data-a="edit" data-v="${i.id}" aria-label="Harga ${esc(i.n)}">${i.p ? rp(tot(i)) : 'Isi harga'}</button><div class="qk"><button id="k-${i.id}" data-a="kurang" data-v="${i.id}" aria-label="Kurangi ${esc(i.n)}" ${i.q <= langkah(i.u) ? 'disabled' : ''}>−</button><button id="b-${i.id}" data-a="tambah" data-v="${i.id}" aria-label="Tambah ${esc(i.n)}">+</button></div></div>`}</div>`;
    const vd = verd(), g = ['K', ...s.mem.map(m => m.id)].map(w => [w, sum(buy().filter(i => i.own === w))]).filter(x => x[1]), mx = Math.max(1, ...g.map(x => x[1]));
    const kirimL = buy().filter(i => !i.done), msg = 'Daftar belanja:\n' + kirimL.map(i => '- ' + i.n + qt(i) + (i.b ? ` (${i.b})` : '')).join('\n');
    return `<div class="scr pad"><h1>Beli atau tunda?</h1><p>Ketuk barang yang bisa ditunda. Isi harga yang kamu ingat saja.</p>
<div class="struk" ${spin === 'x' ? 'style="animation:none"' : ''}>${[[1, 'Wajib'], [0, 'Bisa ditunda']].map(([k, h]) => { const x = l.filter(i => i.w === k); return x.length ? `<h2>${h}</h2>${x.map(row).join('')}` : ''; }).join('')}
<div class="tot"><div><label for="bg">Anggaran</label><input id="bg" inputmode="numeric" maxlength="11" autocomplete="off" placeholder="Rp" value="${s.budget ? id3(s.budget) : ''}"></div><div style="margin-top:6px"><span>Perkiraan</span><b id="pk" data-n="${sum(buy())}">${rp(sum(buy()))}</b></div></div>
<p class="miss">${vd[2]}</p><div id="ver" class="${vd[1]}">${vd[0]}</div></div><div class="zig"></div>
${g.length ? `<div class="who"><h2>Untuk siapa</h2>${g.map(([w, v]) => { const o = who(w); return `<div><p><span>${esc(o.n)}</span><span>${rp(v)}</span></p><i style="width:${v / mx * 100}%;background:${o.c}"></i></div>`; }).join('')}</div>` : ''}
${kirimL.length ? `<a class="wa" href="https://wa.me/?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">Kirim daftar lewat WhatsApp</a>` : ''}</div>
<div class="foot"><button class="go" data-a="step" data-v="toko">Mulai belanja</button></div>`;
  },

  toko: () => {
    const l = buy(), k = kini(), dn = l.filter(i => i.done && i.t === k), dulu = l.filter(i => i.done && i.t < k), sisa = l.filter(i => !i.done), left = sisa.length;
    if (!need().length) return kosong('Belum ada daftar', 'Tandai dulu barang yang habis di Cek.');
    if (!l.length) return kosong('Semua ditunda', 'Tidak ada yang perlu dibeli sekarang.');
    const baris = i => `<div class="cr${drop === i.id ? ' br' : ''}"><div class="kt"><button class="ck" role="checkbox" id="c-${i.id}" data-a="done" data-v="${i.id}" aria-checked="${!!i.done}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l5 5 9-11" pathLength="1"/></svg><span><u>${esc(i.n)}${qt(i)}</u>${mrk(i)}</span>${i.done ? '' : sp(i.ic)}</button>${gnt(i)}</div>${i.done ? pin(i) : ''}</div>`;
    const angg = s.budget ? ' dari anggaran ' + rp(s.budget) : '';
    const semua = l.length, dapat = semua - left, n = (id, v) => `<span id="${id}" data-n="${v}">${rp(v)}</span>`;
    return `<div class="tkh"><div class="ats"><div class="mk" aria-hidden="true"><img src="ikon/keranjang-belakang.webp" alt=""><img src="ikon/keranjang-depan.webp" alt=""></div><h1>${left ? left + ' barang lagi' : 'Semua sudah masuk!'}</h1><button id="hk" data-a="kalk" aria-label="Kalkulator">${KAL}<span>Kalkulator</span></button><p>${dulu.length ? `${esc(namaT(k))}: ${n('hs', sum(dn))}<br>Semua toko: ${n('ha', sum(dn) + sum(dulu))}${angg}` : `${n('hs', sum(dn))}${angg || ' di keranjang'}`}</p></div>
<div class="pgb"><div class="pg" role="progressbar" aria-label="Barang yang sudah dapat" aria-valuemin="0" aria-valuemax="${semua}" aria-valuenow="${dapat}"><i data-v="${dapat / semua}" style="--v:${dapat / semua}"></i></div><small>${dapat} dari ${semua}</small></div></div>
<div class="scr"><div class="kj"><div>${basket([...dn].sort((a, b) => a.done - b.done), drop)}</div></div>
<div class="list">${[...sisa, ...dn].map(baris).join('')}${bagi(dulu).map(([t, x]) => `<button class="lt" id="lt-${t}" data-a="lipat" data-v="${t}" aria-expanded="${buka.has(t)}"><span>${esc(namaT(t))}<small>${x.length} barang</small></span><b id="st-${t}" data-n="${sum(x)}">${rp(sum(x))}</b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>${buka.has(t) ? x.map(baris).join('') : ''}`).join('')}</div></div>
${dn.length || dulu.length ? `<div class="foot"><button class="go" id="us" data-a="usai">${left ? 'Selesai belanja' : 'Selesai, lanjut isi harga'}</button></div>` : ''}`;
  },

  harga: () => {
    const l = buy().filter(i => i.done), g = bagi(l), banyak = g.length > 1; if (!l.length) return V.toko();
    return `<div class="scr pad"><h1>Isi harga dari struk</h1><p>Ketik total yang dibayar untuk tiap barang. Yang tidak tahu boleh dilewati, dan bulan depan harga ini muncul otomatis.</p>
<div class="struk" style="padding-top:8px">${g.map(([t, x]) => `${banyak ? `<div class="nt"><input id="nt-${t}" data-t="${t}" value="${esc(s.toko[t])}" placeholder="Toko ${t + 1}" aria-label="Nama toko ${t + 1}" maxlength="24" autocomplete="off"><b id="st-${t}" data-n="${sum(x)}">${rp(sum(x))}</b></div>` : ''}${x.map(i => `<div class="r">${sp(i.ic)}<span>${esc(i.n)}${qt(i)}${mrk(i)}<small id="d-${i.id}">${diff(i)}</small>${gnt(i)}</span>${pin(i)}</div>`).join('')}`).join('')}<div class="tot"><div><span>Total ${banyak ? 'semua toko' : 'belanja'}</span><b id="ha" data-n="${sum(l)}">${rp(sum(l))}</b></div></div><div style="height:18px"></div></div><div class="zig"></div></div>
<div class="foot"><button class="go" data-a="fin">Simpan, mulai bulan baru</button></div>`;
  },

  lain: () => {
    const x = (s.items || []).filter(i => i.del).length;
    return `<div class="scr pad"><h1>Lainnya</h1>${pasang()}
<div class="card"><h2>Keluarga</h2><p>${s.mem.map(m => esc(who(m.id).n)).join(', ') || 'Belum ada anggota'}</p><button data-a="step" data-v="mem">Ubah anggota keluarga</button></div>
<div class="card"><h2>Cadangan data</h2><p>${s.cadang ? 'Terakhir dicadangkan ' + tgl(s.cadang) + '.' : 'Belum pernah dicadangkan.'} Data hanya ada di HP ini, jadi simpan salinannya untuk ganti HP.</p><button class="go" data-a="kirim">Kirim ke WhatsApp atau Drive</button><button data-a="unduh">Simpan file di HP</button><button data-a="pulih">Pulihkan dari file</button></div>
<div class="card"><h2>Tampilan awal</h2><label>Saat aplikasi dibuka<select id="aw">${[['keluarga', 'Keluarga'], ['rak', 'Rak terisi'], ['mati', 'Tanpa animasi']].map(([k, t]) => `<option value="${k}" ${s.awal === k ? 'selected' : ''}>${t}</option>`).join('')}</select></label><label style="display:block;margin-top:12px">Kualitas animasi<select id="mu">${[['auto', 'Otomatis'], ['2d', '2D, ringan untuk semua HP'], ['3d', '3D, untuk HP yang kuat']].map(([k, t]) => `<option value="${k}" ${s.mutu === k ? 'selected' : ''}>${t}</option>`).join('')}</select></label>${s.awal === 'mati' ? '' : '<button data-a="lihat">Lihat animasinya</button>'}<button data-a="gaya">Atur gaya keluarga</button></div>
<div class="card"><label class="sw"><span>Kurangi efek dan animasi</span><input type="checkbox" id="calm" ${s.calm ? 'checked' : ''}></label>${bisaNyala ? `<label class="sw"><span>Layar tetap menyala saat belanja</span><input type="checkbox" id="ny" ${s.nyala ? 'checked' : ''}></label>` : ''}${x ? `<button data-a="balik">Munculkan lagi ${x} barang yang dihapus</button>` : ''}</div>
<div class="card"><h2>Privasi</h2><p>Aplikasi ini tidak mengirim data ke mana pun. Tidak ada login, iklan, atau pelacak.</p><button class="del" data-a="kosongkan">Hapus semua data</button></div>
<div class="vr"><img src="merek/logo-vrata-coklat.svg" alt="VRATA">Rak Belanja versi ${VERSI}${UJI ? ` (uji ${UJI})` : ''}<br>Dibuat oleh VRATA</div></div>`;
  }
};
const WALL = { atur: '#b9e0ff', toko: '#ffc8a2', harga: '#bfeedd', lain: '#dccfff' };

function draw(simpan = true) {
  const f = document.activeElement?.id, y = app.querySelector('.scr')?.scrollTop || 0, x = $('tabs')?.scrollLeft || 0, layar = s.step + s.room, same = last === layar; last = layar;
  const w = s.step === 'cek' ? ruang().find(k => k.id === s.room).c : WALL[s.step] || '#ffe08a';
  document.body.style.setProperty('--wall', w); document.querySelector('meta[name=theme-color]').content = w;
  document.documentElement.classList.toggle('calm', s.calm);
  const dari = URUT.indexOf(langkahL), arah = dari < 0 ? 0 : Math.sign(URUT.indexOf(s.step) - dari); langkahL = s.step;
  catat(app, drop); if (!same) app.classList.remove('kc');
  app.innerHTML = V[s.step]() + (s.items && s.step !== 'wel' && s.step !== 'mem' ? nav() : '');
  if (same) app.querySelector('.scr').scrollTop = y;
  if ($('tabs')) { $('tabs').scrollLeft = x; if (!same) $('t-' + s.room)?.scrollIntoView({ inline: 'center', block: 'nearest' }); }
  if (f) $(f)?.focus({ preventScroll: true });
  gulir(app); lanjut(app, { sama: same, arah }); nyala(s.step === 'toko' && s.nyala);
  spin = drop = null; if (simpan) save();
}
function party() {
  if (s.calm) return;
  for (let i = 0; i < 36; i++) { const e = document.createElement('i'); e.className = 'cf'; e.style.cssText = `left:${Math.random() * 100}%;background:${COL[i % 7]};animation-delay:${Math.random() * .7}s`; document.body.append(e); setTimeout(() => e.remove(), 3400); }
}

/* ---------- pesan dan pertanyaan ---------- */
let bt, urungT = false; // urungT: pesan yang tampil adalah urungkan pindah toko
const tutupUrung = () => { if (urungT) { urungT = false; $('bar').hidden = true; } };
function bar(teks, tombol, aksi) {
  urungT = false;
  $('bar').firstElementChild.textContent = teks; $('bb').textContent = tombol || 'Tutup'; $('bar').hidden = false;
  $('bb').onclick = () => { $('bar').hidden = true; aksi?.(); }; clearTimeout(bt); if (!aksi) bt = setTimeout(() => { $('bar').hidden = true; }, 6000);
}
const tanya = (judul, isi, ya, tidak = 'Batal') => new Promise(ok => {
  $('th').textContent = judul; $('tp').textContent = isi; $('ty').textContent = ya; $('tn').textContent = tidak;
  let hasil = false; $('ty').onclick = () => { hasil = true; $('tq').close(); }; $('tn').onclick = () => $('tq').close();
  $('tq').onclose = () => ok(hasil); $('tq').showModal();
});

/* ---------- cadangan ---------- */
const isiCadangan = () => JSON.stringify({ aplikasi: 'rak-belanja', versi: VERSI, tanggal: hari(), data: { ...s, step: 'cek' } });
const tandai = () => { s.cadang = hari(); draw(); };
function unduh() {
  const a = document.createElement('a'), u = URL.createObjectURL(new Blob([isiCadangan()], { type: 'application/json' }));
  a.href = u; a.download = `rak-belanja-${hari()}.json`; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 30000);
  tandai(); bar('File cadangan disimpan di folder unduhan.');
}
async function kirim() {
  // Menu bagikan di HP menerima .txt, sedangkan .json sering ditolak
  const f = new File([isiCadangan()], `rak-belanja-${hari()}.txt`, { type: 'text/plain' });
  if (!navigator.canShare?.({ files: [f] })) return unduh();
  try { await navigator.share({ files: [f], title: 'Cadangan Rak Belanja' }); tandai(); }
  catch (e) { if (e.name !== 'AbortError') unduh(); }
}
$('berkas').onchange = async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  let o, d; try { if (f.size > 2e7) throw 0; o = JSON.parse(await f.text()); if (o.aplikasi === 'rak-belanja') d = bersih(o.data); } catch { /* ditangani di bawah */ }
  if (!d?.items) return bar('File ini bukan cadangan Rak Belanja.');
  const t = /^\d{4}-\d\d-\d\d$/.test(o.tanggal) ? ' tanggal ' + tgl(o.tanggal) : '';
  if (s.items && !await tanya('Pulihkan cadangan?', `Cadangan${t} berisi ${d.items.filter(i => !i.del && !i.hid).length} barang. Data di HP ini akan diganti.`, 'Pulihkan')) return;
  const rev = s.rev; s = d; s.rev = rev; s.step = 'cek'; if (t) s.cadang = o.tanggal; last = ''; draw(); bar('Data sudah dipulihkan.');
};

/* ---------- jendela barang ---------- */
let ed = null, ic = 'lain', picked = false;
function guess(t) {
  const w = t.toLowerCase().split(/[^a-z]+/).filter(x => x.length > 2); if (!w.length) return 'lain';
  const q = w.join(' '), e = CAT.find(c => q.includes(c[1].toLowerCase())); if (e) return e[0];
  let best = 'lain', top = 0; // kata pertama paling menentukan: "kerupuk udang" adalah kerupuk, bukan udang
  for (const k of IK) { const ks = k[2].toLowerCase().split(/[^a-z]+/), n = w.reduce((a, x, i) => a + (ks.some(y => y === x || (x.length > 3 && y.startsWith(x))) ? (i ? 1 : 2.5) : 0), 0); if (n > top) { top = n; best = k[0]; } }
  return best;
}
function mark(go) {
  const nama = IK.find(k => k[0] === ic)[1]; $('ikl').textContent = 'Ikon: ' + nama; $('ib').innerHTML = sp(ic) + '<span>Ganti</span>'; $('ib').setAttribute('aria-label', `Ikon ${nama}, ganti`);
  for (const b of $('ik').children) { const on = b.dataset.i === ic; b.setAttribute('aria-checked', on); if (on && go) $('ik').scrollTop = b.offsetTop - $('ik').offsetTop - 40; } }
$('ik').onclick = e => { const b = e.target.closest('button'); if (b) { ic = b.dataset.i; picked = true; mark(); pilihIkon(false); } };
// Daftar ikon hanya dibuka saat diperlukan, supaya seluruh isian muat tanpa menggulir
function pilihIkon(buka) { $('ikp').hidden = !buka; $('ib').setAttribute('aria-expanded', buka); if (buka) { document.activeElement?.blur(); mark(true); } }
$('ib').onclick = () => pilihIkon($('ikp').hidden);
$('dn').oninput = e => { if (!picked) { ic = guess(e.target.value); mark(true); } };
// Total ikut berubah saat jumlah diganti, kecuali harganya baru saja diketik
let hs = 0, ubahH = false;
function perSat() { const q = jml($('dq').value), t = num($('dp').value); $('ds').textContent = q && t && q !== 1 ? `${rp(Math.round(t / q))} per ${$('du').value}` : ''; }
$('dq').oninput = () => { const q = jml($('dq').value); if (hs && !ubahH && q) $('dp').value = id3(Math.round(hs * q)); perSat(); };
$('dp').oninput = () => { ubahH = true; perSat(); };
$('dp').onchange = () => { const p = num($('dp').value); $('dp').value = p ? id3(p) : ''; };
$('du').onchange = () => { ubahH = true; perSat(); };
function dlg(id) {
  ed = id; const i = (id && brg(id)) || { n: '', b: '', own: 'K', p: 0, q: 1, u: 'pcs', w: 1, rm: s.room };
  if (!$('ik').children.length) $('ik').innerHTML = IK.map(k => `<button type="button" role="radio" data-i="${k[0]}" aria-label="${esc(k[1])}">${sp(k[0])}</button>`).join('');
  $('dt').textContent = id ? 'Ubah barang' : 'Barang lain'; $('dx').hidden = !id; $('dn').value = i.n; $('dm').value = i.b || ''; hs = i.p; ubahH = false; $('dp').value = i.p ? id3(tot(i)) : ''; $('dq').value = ang3(i.q).replace(/\./g, '');
  $('du').innerHTML = SATUAN.map(u => `<option>${u}</option>`).join(''); $('du').value = i.u; $('dk').innerHTML = ruang().map(k => `<option value="${k.id}">${esc(k.n)}</option>`).join(''); $('dk').value = i.rm; perSat(); $('dr').value = i.w;
  $('dw').innerHTML = ['K', ...s.mem.map(m => m.id)].map(w => `<option value="${w}">${esc(who(w).n)}</option>`).join(''); $('dw').value = i.own;
  ic = i.ic || 'lain'; picked = !!id; pilihIkon(false); mark(); $('dg').showModal(); $('dg').scrollTop = 0;
  if (!id) $('dn').focus(); // papan ketik hanya terbuka sendiri untuk barang baru
}
$('dc').onclick = () => $('dg').close();
$('dx').onclick = () => { const i = brg(ed); i.del = true; $('dg').close(); draw(); bar(i.n + ' dihapus.', 'Urungkan', () => { const b = brg(i.id); if (b) b.del = false; draw(); }); bt = setTimeout(() => { $('bar').hidden = true; }, 8000); };
$('fm').onsubmit = e => {
  e.preventDefault(); const n = $('dn').value.trim(); if (!n) return;
  const q = jml($('dq').value) || 1, v = { n, b: $('dm').value.trim(), ic, own: $('dw').value, rm: $('dk').value, q, u: $('du').value, w: +$('dr').value, p: num($('dp').value) / q };
  if (ed) { const i = brg(ed); if (!ubahH && hs && v.p) v.p = hs; if (i.u !== v.u || (i.b && i.b !== v.b)) i.last = 0; // satuan atau merek berganti, harga lamanya tidak sebanding
    Object.assign(i, v); }
  else s.items.push({ id: 'u' + Date.now().toString(36), need: true, later: false, done: 0, t: 0, last: 0, del: false, hid: false, ...v });
  $('dg').close(); draw();
};

/* ---------- kalkulator ---------- */
// Dibuka dari layar Belanja (hanya menghitung) atau dari kolom harga (hasilnya bisa langsung dipakai)
let ht = '', selesaiH = false, pakai = null;
const angkaH = t => { const p = t.endsWith('%') ? '%' : '', [a, b] = t.replace('%', '').split('.'); return id3(+a) + (b === undefined ? '' : ',' + b) + p; };
const OPH = { '+': ' + ', '-': ' − ', '*': ' × ', '/': ' ÷ ' };
function gambarH() {
  const r = hitung(ht), n = r?.hasil ?? 0, bisa = !!pakai && !!r && !r.galat && Math.round(n) > 0 && n <= 999999999;
  $('he').textContent = pecah(ht).map(t => OPH[t] || angkaH(t)).join('') || (pakai ? 'Ketik harga, lalu pilih diskonnya' : 'Ketik angkanya'); $('he').scrollLeft = 9999;
  $('hr').textContent = r?.galat || (n < 0 ? '−' : '') + Math.abs(n).toLocaleString('id-ID', { maximumFractionDigits: 2 }); $('hr').classList.toggle('kecil', !!r?.galat);
  $('hm').textContent = r?.hemat > 0 ? 'Hemat ' + rp(Math.round(r.hemat)) : '';
  $('hp').hidden = !pakai; $('hp').disabled = !bisa; $('hp').textContent = bisa ? 'Pakai ' + rp(Math.round(n)) : 'Pakai harga ini';
}
function tombolH(k) {
  if (k === '=') { const r = hitung(ht); if (r && !r.galat && r.hasil >= 0) { ht = String(r.hasil); selesaiH = true; } return gambarH(); }
  if (selesaiH && /^[\d.]/.test(k)) ht = ''; // setelah =, angka baru memulai hitungan baru
  selesaiH = false; ht = tekan(ht, k); gambarH();
}
function kalk(judul, awal, fn) { pakai = fn; ht = awal ? String(awal) : ''; selesaiH = !!awal; $('hj').textContent = judul; gambarH(); $('hd').showModal(); }
$('hd').onclick = e => { const b = e.target.closest('[data-k]'); if (b) tombolH(b.dataset.k); };
$('hd').onkeydown = e => {
  const k = { Enter: '=', Backspace: 'hapus', Delete: 'C', ',': '.', x: '*' }[e.key] || e.key;
  if (e.ctrlKey || e.metaKey || (e.key === 'Enter' && e.target.closest('button') && e.target.id !== 'hd') || !/^([\d.+\-*/%=C]|hapus)$/.test(k)) return;
  e.preventDefault(); tombolH(k);
};
$('hc').onclick = () => $('hd').close();
$('hp').onclick = () => { const n = Math.round(hitung(ht).hasil); $('hd').close(); pakai(n); };
$('dh').innerHTML = KAL; $('dh').onclick = () => kalk('Total harga ' + ($('dn').value.trim() || 'barang'), num($('dp').value), n => { $('dp').value = id3(n); ubahH = true; perSat(); });

/* ---------- pindah toko ---------- */
// Daftar yang belum dapat bisa dicentang di sini, untuk barang yang sudah masuk keranjang tetapi lupa dicentang
let sisaT = [];
function tdlg() { sisaT = buy().filter(i => !i.done).map(i => i.id); $('tdn').value = s.toko[kini()]; isiT(); $('td').showModal(); $('tdk').scrollTop = 0; }
function isiT() {
  const l = buy(), n = l.filter(i => !i.done).length, k = kini(), ada = l.some(i => i.done && i.t === k);
  $('tdt').textContent = n ? n + ' barang belum dapat' : 'Semua sudah dapat';
  $('tdk').innerHTML = sisaT.map(brg).filter(Boolean).map(i => `<button type="button" class="ck" role="checkbox" id="x-${i.id}" data-x="${i.id}" aria-checked="${!!i.done}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l5 5 9-11" pathLength="1"/></svg><span><u>${esc(i.n)}${qt(i)}</u>${mrk(i)}</span>${sp(i.ic)}</button>`).join('');
  $('tdl').hidden = !ada; $('tdp').hidden = !n || !ada || k >= 8; $('tdn').placeholder = 'Toko ' + (k + 1); $('tds').textContent = n ? 'Selesai belanja' : 'Lanjut isi harga'; $('tds').classList.toggle('go', $('tdp').hidden);
}
$('tdk').onclick = e => {
  const b = e.target.closest('[data-x]'); if (!b) return; const i = brg(b.dataset.x), nama = $('tdn').value;
  if (!s.items.some(x => x.done)) s.toko = ['']; i.done = i.done ? 0 : Date.now(); if (i.done) { i.t = kini(); getar(18); }
  isiT(); $('tdn').value = nama; $('x-' + i.id)?.focus({ preventScroll: true }); draw();
};
// Memilih toko untuk barang yang terlanjur tercatat di toko lain
let bp = null;
function ptdlg(id) {
  bp = id; const i = brg(id); $('ptt').textContent = i.n + qt(i) + ' dibeli di mana?';
  $('ptk').innerHTML = s.toko.map((_, t) => `<button type="button" role="radio" data-t="${t}" aria-checked="${t === i.t}">${esc(namaT(t))}</button>`).join(''); $('pt').showModal();
}
$('ptk').onclick = e => {
  const b = e.target.closest('[data-t]'); if (!b) return; const i = brg(bp), t = +b.dataset.t, beda = t !== i.t; $('pt').close(); if (!beda) return;
  i.t = t; draw(); bar(`${i.n} dipindah ke ${namaT(t)}.`);
};
$('ptc').onclick = () => $('pt').close();
const namai = () => { if (!$('tdl').hidden) s.toko[kini()] = $('tdn').value.trim(); $('td').close(); };
$('tdp').onclick = () => {
  namai(); const lama = namaT(kini()); s.toko.push(''); last = ''; draw();
  bar(lama + ' disimpan. Lanjut cari sisanya.', 'Urungkan', () => { if (s.toko.length > 1 && !s.items.some(i => i.done && i.t === kini())) { s.toko.pop(); draw(); } }); urungT = true; bt = setTimeout(() => { $('bar').hidden = true; }, 8000);
};
$('tds').onclick = () => { namai(); ke('harga'); draw(); };
$('tdc').onclick = () => $('td').close();

/* ---------- jendela kategori ---------- */
let ek = null, kc = WARNA[0];
function kdlg(id) {
  ek = id; const k = s.kat.find(x => x.id === id); if (!id && s.kat.length >= 12) return bar('Paling banyak 12 kategori tambahan.');
  kc = k?.c || WARNA[s.kat.length % WARNA.length]; $('kt').textContent = id ? 'Ubah kategori' : 'Kategori baru'; $('kn').value = k?.n || ''; $('kx').hidden = !id;
  $('kw').innerHTML = WARNA.map((c, i) => `<button type="button" role="radio" aria-label="Warna ${i + 1}" aria-checked="${c === kc}" data-c="${c}" style="background:${c}"></button>`).join(''); $('kd').showModal(); if (!id) $('kn').focus();
}
$('kw').onclick = e => { const b = e.target.closest('button'); if (!b) return; kc = b.dataset.c; for (const x of $('kw').children) x.setAttribute('aria-checked', x === b); };
$('kc').onclick = () => $('kd').close();
$('kn').oninput = () => $('kn').setCustomValidity('');
$('kf').onsubmit = e => {
  e.preventDefault(); const n = $('kn').value.trim(); if (!n) return;
  if (ruang().some(k => k.id !== ek && k.n.toLowerCase() === n.toLowerCase())) { $('kn').setCustomValidity('Kategori itu sudah ada.'); return $('kn').reportValidity(); }
  if (ek) Object.assign(s.kat.find(k => k.id === ek), { n, c: kc }); else { const id = 'k' + (++s.seq); s.kat.push({ id, n, c: kc }); s.room = id; }
  $('kd').close(); draw();
};
$('kx').onclick = async () => {
  $('kd').close(); const k = s.kat.find(x => x.id === ek), l = s.items.filter(i => i.rm === ek);
  if (!await tanya(`Hapus kategori ${k.n}?`, l.length ? `${l.length} barang di dalamnya dipindahkan ke Dapur.` : 'Kategori ini masih kosong.', 'Hapus')) return;
  for (const i of l) i.rm = 'dapur'; s.kat = s.kat.filter(x => x !== k); s.room = 'dapur'; draw();
};

/* ---------- tampilan awal ---------- */
const CONTOH = [['I', 0, 0], ['S', 0, 1], ['A', 0, 0], ['B', 0, 0]].map(([r, a, b], i) => ({ id: 'c' + i, r, t: gayaAwal(r, [a, b]) }));
const tunggu = ms => new Promise(ok => setTimeout(ok, ms));
function sapa() {
  const j = new Date().getHours(), w = j < 11 ? 'pagi' : j < 15 ? 'siang' : j < 18 ? 'sore' : 'malam', ibu = s.mem.find(m => m.r === 'I');
  return `Selamat ${w}${ibu ? ', Bu' + (ibu.n.trim() ? ' ' + ibu.n.trim() : '') : ''}!`;
}
// HP dianggap kuat bila memori dan prosesornya cukup besar serta mendukung WebGL 2
function kuat() {
  if ((navigator.deviceMemory ?? 8) < 6 || (navigator.hardwareConcurrency || 2) < (navigator.deviceMemory ? 8 : 6)) return false;
  try { const g = document.createElement('canvas').getContext('webgl2'); g?.getExtension('WEBGL_lose_context')?.loseContext(); return !!g; } catch { return false; }
}
const sebentar = () => { clearTimeout(bt); bt = setTimeout(() => { $('bar').hidden = true; }, 10000); };
let tersendat = false;
function saran() {
  if (tersendat) { tersendat = false; bar('Animasi 3D tersendat di HP ini.', 'Pakai 2D', () => { s.mutu = '2d'; draw(); }); return sebentar(); }
  if (s.mutu !== 'auto' || s.tawar || !s.items || !kuat()) return;
  s.tawar = true; save(); bar('HP-mu cukup kuat untuk animasi 3D.', 'Coba 3D', () => { s.mutu = '3d'; draw(); pembuka('keluarga', { paksa: true }); }); sebentar();
}
// Otomatis selalu memakai 2D sampai pengguna menerima tawaran 3D. File 3D baru diunduh saat dipakai,
// dan kalau gagal dimuat, versi 2D yang tampil.
async function panggung(jenis, judul, isi, mem, opsi) {
  $('ah').textContent = judul; $('as').textContent = isi; $('awal').style.background = jenis === 'rak' ? '#ffc8a2' : '#b9e0ff'; $('awal').classList.remove('pergi'); $('awal').hidden = false; document.querySelector('meta[name=theme-color]').content = jenis === 'rak' ? '#ffc8a2' : '#b9e0ff';
  if (s.mutu === '3d') {
    try {
      const m = await Promise.race([import('./awal.js'), tunggu(8000)]); await Promise.race([document.fonts.ready, tunggu(500)]);
      if (m) return m.putar($('awal'), jenis, mem, { ...opsi, lambat: () => { tersendat = true; } });
    } catch { $('awal').querySelector(':scope>canvas')?.remove(); }
  }
  const m = await import('./awal2d.js'); await Promise.race([document.fonts.ready, tunggu(500)]);
  return m.putar($('awal'), jenis, mem, opsi);
}
async function turun(k) { $('awal').classList.add('pergi'); document.querySelector('meta[name=theme-color]').content = document.body.style.getPropertyValue('--wall') || '#ffe08a'; await tunggu(tenang() ? 0 : 300); k?.tutup(); $('awal').hidden = true; $('al').hidden = $('ag').hidden = true; }
async function pembuka(jenis, { singkat = false, paksa = false } = {}) {
  if (!$('awal').hidden || (!paksa && (s.awal === 'mati' || tenang()))) return;
  const baru = !s.items; let k, lanjut; const habis = new Promise(ok => { lanjut = ok; });
  $('al').hidden = false; $('awal').onclick = () => lanjut();
  try {
    const siap = panggung(jenis, jenis === 'rak' ? 'Rak penuh lagi!' : baru ? 'Rak Belanja' : sapa(), jenis === 'rak' ? 'Lihat yang habis, beli yang perlu.' : baru ? 'Belanja bulanan untuk seluruh keluarga.' : 'Hari ini mau belanja apa?',
      !baru && s.mem.length ? s.mem : CONTOH, { mulai: singkat ? 'singkat' : '', selesai: () => setTimeout(lanjut, singkat ? 700 : 1300) });
    siap.then(x => { k = x; }, lanjut); await habis; if (!k) siap.then(x => x.tutup(), () => { /* tidak ada yang perlu ditutup */ });
  } catch { /* lanjut ke aplikasi */ }
  $('awal').onclick = null; await turun(k); if (jenis !== 'rak' || paksa) saran();
}
async function aturGaya() {
  if (!s.mem.length || !$('awal').hidden) return;
  let k, m = s.mem[0], jenis = 'r'; const beres = new Promise(ok => { $('gs').onclick = ok; });
  const tab = () => [bisaJenis(m.r) && ['j', 'Jenis'], !kerudung(m.t.p) && ['r', 'Rambut'], !kerudung(m.t.p) && m.r !== 'B' && ['w', 'Warna rambut'], m.r !== 'B' && ['p', 'Penutup kepala'], kerudung(m.t.p) && ['k', 'Warna kerudung'], m.r !== 'B' && ['a', 'Aksesori'], ['s', 'Kulit'], ['b', 'Baju']].filter(Boolean);
  const nilai = () => {
    const o = pilihan(m.r, m.t.j), urut = l => l.map((_, i) => i);
    return { j: ['L', 'P'], r: o.r, p: o.p, a: o.a.filter(a => a !== 'anting' || !kerudung(m.t.p)), w: urut(WARNA_RAMBUT).filter(i => i < 3 || 'ISO'.includes(m.r)), k: urut(WARNA_KERUDUNG), s: urut(KULIT), b: urut(BAJU) }[jenis];
  };
  const warna = v => ({ w: WARNA_RAMBUT, k: WARNA_KERUDUNG, s: KULIT, b: [BAJU_ASLI[m.r], ...BAJU.slice(1)] })[jenis]?.[v];
  // gambar ulang seluruh deretan hanya saat tokoh, tab, atau jenisnya berganti
  function panel(baru) {
    const t = tab(); if (!t.some(x => x[0] === jenis)) { jenis = t.find(x => x[0] === 'p')?.[0] || t[0][0]; baru = true; }
    const pil = m.t[jenis]; $('gn').textContent = who(m.id).n + (NAMA_GAYA[pil] ? ' · ' + NAMA_GAYA[pil] : '');
    $('gt').innerHTML = t.map(([id, n]) => `<button data-t="${id}" aria-pressed="${id === jenis}">${n}</button>`).join('');
    if (baru) {
      const v = nilai(); $('go').replaceChildren(...v.map((x, i) => {
        const b = document.createElement('button'), c = warna(x); b.dataset.i = i; b.setAttribute('role', 'radio');
        if (c) { b.style.background = c; b.setAttribute('aria-label', `Warna ${i + 1}`); b.className = 'cw'; } else if (jenis === 'j') b.textContent = NAMA_GAYA[x]; else b.setAttribute('aria-label', NAMA_GAYA[x]); return b;
      }));
      if (['r', 'p', 'a'].includes(jenis) && k) k.contoh(m.id, v.map(x => rapikan(m.r, { ...m.t, ...(jenis === 'r' ? { p: 'tanpa' } : {}), [jenis]: x })), jenis === 'p' && m.t.j === 'P').forEach((c, i) => $('go').children[i]?.append(c));
      $('go').scrollLeft = 0;
    }
    [...$('go').children].forEach((b, i) => b.setAttribute('aria-checked', nilai()[i] === pil)); $('gt').querySelector('[aria-pressed=true]')?.scrollIntoView({ inline: 'center', block: 'nearest' });
  }
  $('gt').onclick = e => { const b = e.target.closest('button'); if (b) { jenis = b.dataset.t; panel(true); } };
  $('go').onclick = e => {
    const b = e.target.closest('button'); if (!b) return; const v = nilai()[b.dataset.i];
    m.t = rapikan(m.r, { ...m.t, ...(jenis === 'r' ? { p: 'tanpa' } : {}), [jenis]: v }); k?.gaya(m.id, m.t); save(); panel(false);
  };
  $('awal').onclick = e => { if (e.target.closest('#ag') || !k) return; const x = s.mem.find(a => a.id === k.tokoh(e.clientX, e.clientY)); if (x && x !== m) { m = x; panel(true); } };
  $('ag').hidden = false; panel(true);
  try { k = await panggung('keluarga', 'Gaya keluarga', 'Ketuk tokohnya, lalu pilih gayanya.', s.mem, { mulai: 'akhir', bawah: () => $('ag').offsetHeight + 8 }); panel(true); await beres; }
  catch { bar('Gaya keluarga belum bisa dibuka. Coba lagi.'); }
  $('awal').onclick = null; await turun(k);
}

/* ---------- aksi ---------- */
const ke = v => { tutupUrung(); if (v !== s.step) { s.step = v; history.pushState({ step: v }, ''); } };
const A = {
  step: v => ke(v),
  room: v => { s.room = v; },
  addm: v => { if (s.mem.length < 8) s.mem.push({ id: 'm' + (++s.seq), r: v, n: '', t: gayaAwal(v, [s.mem.filter(m => m.r === v).length % 3, v === 'S' ? 1 : 0]) }); else bar('Paling banyak 8 anggota.'); },
  delm: v => { s.mem = s.mem.filter(m => m.id !== v); },
  fill: () => { fill(); if (s.room === 'anak' && !live().some(i => i.rm === 'anak')) s.room = 'dapur'; ke('cek'); navigator.storage?.persist?.(); },
  need: v => { const i = brg(v); i.need = !i.need; i.later = false; i.done = 0; spin = v; },
  kurang: v => { const i = brg(v); i.q = Math.max(langkah(i.u), jml(i.q - langkah(i.u))); spin = 'x'; },
  tambah: v => { const i = brg(v); i.q = jml(i.q + langkah(i.u)); spin = 'x'; },
  later: v => { const i = brg(v); i.later = !i.later; i.done = 0; spin = 'x'; },
  done: v => { tutupUrung(); const i = brg(v); if (!s.items.some(x => x.done)) s.toko = ['']; i.done = i.done ? 0 : Date.now(); if (i.done) { i.t = kini(); drop = v; const beres = buy().every(x => x.done); getar(beres ? [18, 70, 30] : 18); if (beres) party(); } },
  lipat: v => { if (!buka.delete(+v)) buka.add(+v); },
  balik: () => { for (const i of s.items) i.del = false; bar('Barang sudah dimunculkan lagi.'); },
  fin: () => {
    const l = buy().filter(i => i.done), banyak = bagi(l).length > 1;
    s.hist = [...s.hist, { d: hari(), i: l.map(i => [i.id, i.p, i.q, i.u, ...(banyak ? [i.t] : [])]), ...(banyak ? { t: s.toko } : {}) }].slice(-36);
    for (const i of s.items) { if (i.done) { i.need = false; if (i.p) i.last = i.p; } i.later = false; i.done = i.t = 0; }
    s.toko = ['']; buka.clear(); ke('cek');
    pembuka('rak').then(() => tanya('Belanja selesai!', 'Barang yang ditunda atau belum terbeli tetap ada di daftar berikutnya. Simpan cadangan data sekarang?', 'Cadangkan', 'Nanti')).then(y => { if (y) kirim(); });
  }
};
// Aksi yang tidak langsung menggambar ulang layar
const B = {
  pindah: v => ptdlg(v),
  usai: () => { if (buy().some(i => !i.done)) tdlg(); else { ke('harga'); draw(); } },
  kalk: v => { const i = v && brg(v); if (i) kalk('Total harga ' + i.n + qt(i), i.p ? tot(i) : 0, n => { setTot(i, n); draw(); }); else kalk('Kalkulator', 0, null); },
  lihat: () => pembuka(s.awal, { paksa: true }), gaya: aturGaya,
  kbaru: () => kdlg(null), kubah: () => kdlg(s.room), new: () => dlg(null), edit: v => dlg(v), kirim, unduh, pulih: () => $('berkas').click(),
  pasang: async () => { const t = tawaran; if (!t) return; tawaran = null; t.prompt(); await t.userChoice; draw(false); },
  kosongkan: async () => {
    if (!await tanya('Hapus semua data?', 'Daftar, harga, dan nama keluarga di HP ini hilang dan tidak bisa dikembalikan tanpa file cadangan.', 'Hapus')) return;
    await antre; await hapus(); s = fresh(); last = ''; draw(false);
  }
};
app.onclick = e => { const b = e.target.closest('[data-a]'); if (!b) return; const { a, v } = b.dataset; if (B[a]) return B[a](v); A[a](v); draw(); };
app.oninput = e => {
  const t = e.target;
  if (t.dataset.m) { s.mem.find(m => m.id === t.dataset.m).n = t.value; save(); }
  if (t.dataset.t) { s.toko[+t.dataset.t] = t.value; save(); }
  if (t.id === 'bg') { s.budget = num(t.value); save(); const v = verd(); $('ver').className = v[1]; $('ver').textContent = v[0]; }
  if (t.dataset.p) { const i = brg(t.dataset.p); setTot(i, num(t.value)); save(); const l = buy().filter(x => x.done);
    if ($('hs')) naik($('hs'), sum(l.filter(x => x.t === kini()))); if ($('ha')) naik($('ha'), sum(l)); if ($('st-' + i.t)) naik($('st-' + i.t), sum(l.filter(x => x.t === i.t))); if ($('d-' + i.id)) $('d-' + i.id).textContent = diff(i); }
};
app.onkeydown = e => { if (e.key === 'Enter' && e.target.dataset.p) { const l = [...app.querySelectorAll('.pi')], n = l[l.indexOf(e.target) + 1]; if (n) n.focus(); else e.target.blur(); } };
app.onchange = e => {
  const t = e.target; if (t.dataset.p || t.id === 'bg') { const p = num(t.value); t.value = p ? id3(p) : ''; }
  if (t.id === 'aw') { s.awal = t.value; draw(); }
  if (t.id === 'mu') { s.mutu = t.value; draw(); }
  if (t.id === 'ny') { s.nyala = t.checked; draw(); }
  if (t.id === 'calm') { s.calm = t.checked; draw(); }
};
addEventListener('popstate', e => { const v = e.state?.step; if (!v || !V[v] || (!s.items && !['wel', 'mem'].includes(v)) || (s.items && v === 'wel')) return;
  for (const d of document.querySelectorAll('dialog[open]')) d.close();
  if (!$('ag').hidden) $('gs').click();
  if (s.step === 'mem' && s.items) fill(); // keluar lewat tombol kembali tetap menyesuaikan rak
  s.step = v; if (s.room === 'anak' && s.items && !live().some(i => i.rm === 'anak')) s.room = 'dapur'; draw(); });
// Bila aplikasi terbuka di dua jendela, pakai data yang paling baru
document.addEventListener('visibilitychange', async () => {
  nyala(s.step === 'toko' && s.nyala);
  if (document.hidden) return; await antre; const d = bersih(await baca().catch(() => null));
  if (d && d.rev > s.rev && !document.querySelector('dialog[open]')) { s = d; last = ''; draw(false); }
});

/* ---------- gerakan ---------- */
app.addEventListener('scroll', e => { if (e.target.classList?.contains('scr')) gulir(app); }, { capture: true, passive: true });
for (const d of document.querySelectorAll('dialog')) geserTutup(d, { arah: 'bawah', tutup: () => d.close(), boleh: t => !t.closest('input,select,#ik,#tdk') });
geserTutup($('bar'), { arah: 'atas', tutup: () => { $('bar').hidden = true; urungT = false; } });

/* ---------- mulai ---------- */
s = bersih(await baca().catch(() => null)) || s;
history.replaceState({ step: s.step }, ''); draw(false);
{ // animasi lengkap sekali sehari, selebihnya versi singkat
  const singkat = s.buka === hari(); pembuka(s.awal, { singkat });
  if (!singkat) { s.buka = hari(); save(); }
}

if ('serviceWorker' in navigator) {
  const lama = !!navigator.serviceWorker.controller; let muat = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (lama && !muat) { muat = true; location.reload(); } });
  navigator.serviceWorker.register('sw.js').then(r => {
    const siap = w => bar('Versi baru sudah siap.', 'Perbarui', () => w.postMessage('perbarui'));
    if (r.waiting && lama) siap(r.waiting);
    r.addEventListener('updatefound', () => { const w = r.installing; w?.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) siap(w); }); });
  }).catch(() => { /* tetap jalan tanpa mode offline */ });
}
