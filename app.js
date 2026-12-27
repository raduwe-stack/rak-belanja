// Rak Belanja v0.1 - layar dan alur aplikasi
import { CAT, EXTRA, ROOMS, ROLES, COL } from './katalog.js';
import { baca, tulis, hapus } from './simpan.js';

const VERSI = '0.1';
const $ = i => document.getElementById(i), app = $('app');
const IK = [['lain', 'Kardus', '']].concat(EXTRA, CAT.map(c => [c[0], c[1], c[1] + ' ' + c[5]]));
const IKSET = new Set(IK.map(k => k[0]));

/* ---------- alat bantu ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const id3 = n => Math.abs(n).toLocaleString('id-ID'), rp = n => 'Rp' + id3(n);
const num = s => Math.min(+String(s).replace(/\D/g, '') || 0, 999999999);
const hari = (d = new Date()) => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-');
const tgl = t => { const [y, m, d] = t.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }); };

/* ---------- data ---------- */
const fresh = () => ({ v: 1, rev: 0, step: 'wel', room: 'dapur', mem: [{ id: 'm1', r: 'I', n: '' }], items: null, budget: 0, seq: 1, hist: [], cadang: '', calm: false });
let s = fresh();

// Memeriksa data dari memori HP atau file cadangan. Yang tidak dikenali dibuang.
function bersih(o) {
  if (!o || typeof o !== 'object' || !Array.isArray(o.mem)) return null;
  const str = (v, n) => typeof v === 'string' ? v.slice(0, n) : '', ang = (v, d = 0) => Number.isFinite(v) && v >= 0 ? Math.min(Math.round(v), 999999999) : d;
  const day = v => /^\d{4}-\d\d-\d\d$/.test(v) ? v : '';
  const mem = o.mem.filter(m => m && ROLES[m.r] && /^m\d{1,6}$/.test(m.id)).slice(0, 8).map(m => ({ id: m.id, r: m.r, n: str(m.n, 20) }));
  const seen = new Set();
  const items = Array.isArray(o.items) ? o.items.filter(i => i && /^[a-z0-9]{1,24}$/i.test(i.id) && str(i.n, 40).trim() && !seen.has(i.id) && seen.add(i.id)).slice(0, 600).map(i => ({
    id: i.id, n: str(i.n, 40), rm: ROOMS[i.rm] ? i.rm : 'dapur', own: mem.some(m => m.id === i.own) ? i.own : 'K', w: i.w ? 1 : 0, p: ang(i.p), q: Math.min(999, Math.max(1, ang(i.q, 1))),
    ic: IKSET.has(i.ic) ? i.ic : 'lain', need: !!i.need, later: !!i.later, done: Number.isFinite(i.done) ? i.done : 0, last: ang(i.last), del: !!i.del, hid: !!i.hid
  })) : null;
  const hist = Array.isArray(o.hist) ? o.hist.filter(h => h && day(h.d) && Array.isArray(h.i)).slice(-36).map(h => ({ d: h.d, i: h.i.filter(x => Array.isArray(x) && typeof x[0] === 'string').slice(0, 600).map(x => [x[0].slice(0, 24), ang(x[1]), ang(x[2], 1)]) })) : [];
  return { ...fresh(), rev: Number.isFinite(o.rev) ? o.rev : 0, step: items ? (['mem', 'cek', 'atur', 'toko', 'harga', 'lain'].includes(o.step) ? o.step : 'cek') : o.step === 'mem' ? 'mem' : 'wel',
    room: ROOMS[o.room] ? o.room : 'dapur', mem, items, budget: ang(o.budget), seq: Math.max(ang(o.seq, 1), ...mem.map(m => +m.id.slice(1))), hist, cadang: day(o.cadang) || '', calm: !!o.calm };
}
let antre = Promise.resolve(), gagalSimpan = false;
function save() {
  s.rev++;
  const salin = structuredClone(s);
  antre = antre.then(() => tulis(salin)).then(() => { gagalSimpan = false; }, () => { if (!gagalSimpan) bar('Data gagal disimpan. Periksa sisa memori HP.'); gagalSimpan = true; });
}

const brg = id => s.items.find(i => i.id === id);
const live = () => (s.items || []).filter(i => !i.del && !i.hid), need = () => live().filter(i => i.need), buy = () => need().filter(i => !i.later);
const sum = l => l.reduce((a, i) => a + i.p * i.q, 0), noP = l => l.filter(i => !i.p).length, qt = i => i.q > 1 ? ' ×' + i.q : '';
const diff = i => i.last && i.p && i.p !== i.last ? (i.p > i.last ? 'naik ' : 'turun ') + rp(i.p - i.last) : '';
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
    return own ? { id, n, rm, own, w, p: 0, q: 1, ic: id, need: false, later: false, done: 0, last: 0, del: false, hid: false } : null;
  }).filter(Boolean).concat(old.filter(o => !CAT.some(c => c[0] === o.id)).map(o => ada(o.own) ? o : { ...o, own: 'K' }));
}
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
let spin = null, drop = null, last = '';
const sp = (i, c = '') => `<i class="sp ${c}" style="background-image:url(ikon/${esc(i)}.webp)"></i>`;
const pin = i => `<input class="pi" id="p-${i.id}" data-p="${i.id}" inputmode="numeric" maxlength="11" autocomplete="off" enterkeyhint="next" placeholder="Harga" aria-label="Harga satuan ${esc(i.n)}" value="${i.p ? id3(i.p) : ''}">`;
const nav = () => `<nav>${[['cek', 'Cek'], ['atur', 'Atur'], ['toko', 'Belanja'], ['lain', 'Lainnya']].map(([k, t]) => `<button id="n-${k}" data-a="step" data-v="${k}" aria-pressed="${s.step === k || (k === 'toko' && s.step === 'harga')}">${t}</button>`).join('')}</nav>`;
const POS = [[50, 22, -10], [122, 4, 4], [192, 22, 11], [84, 48, -14], [156, 46, 8], [210, 58, 14], [42, 60, -5], [120, 62, 0]];
const basket = (l, anim) => `<div class="bk" aria-hidden="true"><img class="b" src="ikon/keranjang-belakang.webp" alt="">${l.slice(-8).map((i, k) => `<div class="${anim === 'all' || anim === i.id ? 'drop' : ''}" style="left:${POS[k][0] - 14}px;top:${POS[k][1]}px;${anim === 'all' ? `animation-delay:${k * .12}s;animation-fill-mode:backwards` : ''}"><div style="rotate:${POS[k][2]}deg">${sp(i.ic || i)}</div></div>`).join('')}<img class="b" src="ikon/keranjang-depan.webp" alt=""></div>`;
const kosong = (h, p) => `<div class="scr pad"><h1>${h}</h1><p>${p}</p><button class="go" style="margin-top:18px" data-a="step" data-v="cek">Buka rak</button></div>`;

/* ---------- layar ---------- */
const V = {
  wel: () => `<div class="scr"><div class="wel pad"><h1>Belanja bulanan tanpa ada yang terlewat</h1><p>Lihat rak di rumah, atur anggaran, lalu berangkat.</p>${ios && !terpasang() ? pasang() : ''}${basket(['beras', 'minyak', 'susu', 'telur', 'detergen', 'popok'], 'all')}<button class="go" data-a="step" data-v="mem">${ios && !terpasang() ? 'Lanjut tanpa memasang' : 'Mulai'}</button>${tawaran && !terpasang() ? '<button style="width:100%;margin-top:10px" data-a="pasang">Pasang di HP</button>' : ''}<p style="text-align:center;font-size:14px"><button style="background:none;min-height:44px" data-a="pulih">Punya file cadangan? Pulihkan</button></p></div></div>`,

  mem: () => `<div class="scr pad"><h1>Siapa saja di rumah?</h1><p>Isi rak menyesuaikan pilihanmu. Nama boleh dikosongkan.</p><div class="roles">${Object.entries(ROLES).map(([k, t]) => `<button id="r-${k}" data-a="addm" data-v="${k}">+ ${t}</button>`).join('')}</div><div style="margin-top:18px">${s.mem.map((m, i) => `<div class="mem"><i class="dot" style="background:${COL[i % COL.length]}"></i><b>${ROLES[m.r]}</b><input id="nm-${m.id}" data-m="${m.id}" value="${esc(m.n)}" placeholder="Nama" aria-label="Nama ${ROLES[m.r]}" maxlength="20" autocomplete="off"><button class="x" data-a="delm" data-v="${m.id}" aria-label="Hapus ${ROLES[m.r]}">×</button></div>`).join('')}</div></div><div class="foot"><button class="go" data-a="fill">${s.items ? 'Simpan' : 'Isi rak saya'}</button></div>`,

  cek: () => {
    const cell = [...live().filter(i => i.rm === s.room), null], rows = []; while (cell.length) rows.push(cell.splice(0, 3));
    const n = need().length;
    return `<div style="padding:18px 18px 0"><h1>Apa yang habis?</h1><p>Ketuk barangnya. Ketuk namanya untuk mengubah.</p></div>
<div class="tabs" id="tabs">${Object.entries(ROOMS).filter(([k]) => k !== 'anak' || live().some(i => i.rm === 'anak') || s.room === 'anak').map(([k, [t]]) => { const c = need().filter(i => i.rm === k).length; return `<button id="t-${k}" data-a="room" data-v="${k}" aria-pressed="${s.room === k}">${esc(t)}${c ? ` (${c})` : ''}</button>`; }).join('')}</div>
<div class="scr">${rows.map(r => `<div class="shelf"><div class="sh">${r.map(i => i
      ? `<button class="it ${i.need ? 'out' : ''}" id="i-${i.id}" data-a="need" data-v="${i.id}" aria-pressed="${i.need}" aria-label="${esc(i.n)}, ${i.need ? 'habis' : 'masih ada'}">${sp(i.ic, spin === i.id ? 'spin' : '')}</button>`
      : `<button class="it" id="new" data-a="new" aria-label="Tambah barang lain">${sp('lain')}</button>`).join('')}</div><div class="sh pl">${r.map(i => {
        if (!i) return '<button class="lb" data-a="new">+ Barang lain</button>';
        const w = who(i.own);
        return `<button class="lb ${i.need ? 'need' : ''}" id="l-${i.id}" data-a="edit" data-v="${i.id}" aria-label="Ubah ${esc(i.n)}">${esc(i.n)}${qt(i)}<small><i class="dot" style="background:${w.c}"></i>${esc(w.n)}</small></button>`;
      }).join('')}</div></div>`).join('')}</div>
<div class="foot"><button class="go" data-a="step" data-v="atur">${n ? `Atur ${n} barang` : 'Belum ada yang habis'}</button></div>`;
  },

  atur: () => {
    const l = need(); if (!l.length) return kosong('Belum ada daftar', 'Tandai dulu barang yang habis di Cek.');
    const row = i => `<div class="r"><button class="rb" id="a-${i.id}" data-a="later" data-v="${i.id}" aria-pressed="${i.later}">${sp(i.ic)}<span><mark>${esc(i.n)}${qt(i)}</mark>${diff(i) ? `<small>${diff(i)}</small>` : ''}</span></button>${i.later ? '<em>Tunda</em>' : `<button class="pr ${i.p ? '' : 'no'}" id="q-${i.id}" data-a="edit" data-v="${i.id}" aria-label="Harga ${esc(i.n)}">${i.p ? rp(i.p * i.q) : 'Isi harga'}</button>`}</div>`;
    const vd = verd(), g = ['K', ...s.mem.map(m => m.id)].map(w => [w, sum(buy().filter(i => i.own === w))]).filter(x => x[1]), mx = Math.max(1, ...g.map(x => x[1]));
    const msg = 'Daftar belanja:\n' + buy().map(i => '- ' + i.n + (i.q > 1 ? ' (' + i.q + ')' : '')).join('\n');
    return `<div class="scr pad"><h1>Beli atau tunda?</h1><p>Ketuk barang yang bisa ditunda. Isi harga yang kamu ingat saja.</p>
<div class="struk" ${spin === 'x' ? 'style="animation:none"' : ''}>${[[1, 'Wajib'], [0, 'Bisa ditunda']].map(([k, h]) => { const x = l.filter(i => i.w === k); return x.length ? `<h2>${h}</h2>${x.map(row).join('')}` : ''; }).join('')}
<div class="tot"><div><label for="bg">Anggaran</label><input id="bg" inputmode="numeric" maxlength="11" autocomplete="off" placeholder="Rp" value="${s.budget ? id3(s.budget) : ''}"></div><div style="margin-top:6px"><span>Perkiraan</span><b>${rp(sum(buy()))}</b></div></div>
<p class="miss">${vd[2]}</p><div id="ver" class="${vd[1]}">${vd[0]}</div></div><div class="zig"></div>
${g.length ? `<div class="who"><h2>Untuk siapa</h2>${g.map(([w, v]) => { const o = who(w); return `<div><p><span>${esc(o.n)}</span><span>${rp(v)}</span></p><i style="width:${v / mx * 100}%;background:${o.c}"></i></div>`; }).join('')}</div>` : ''}
${buy().length ? `<a class="wa" href="https://wa.me/?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">Kirim daftar lewat WhatsApp</a>` : ''}</div>
<div class="foot"><button class="go" data-a="step" data-v="toko">Mulai belanja</button></div>`;
  },

  toko: () => {
    const l = buy(), dn = l.filter(i => i.done), left = l.length - dn.length;
    if (!need().length) return kosong('Belum ada daftar', 'Tandai dulu barang yang habis di Cek.');
    if (!l.length) return kosong('Semua ditunda', 'Tidak ada yang perlu dibeli sekarang.');
    return `<div class="scr"><div style="padding:18px 18px 0"><h1>${left ? left + ' barang lagi' : 'Semua sudah masuk!'}</h1><p><span id="hs">${rp(sum(dn))}</span>${s.budget ? ' dari anggaran ' + rp(s.budget) : ' di keranjang'}</p></div>
<div style="height:250px;overflow:hidden;display:flex"><div style="margin:auto;scale:.8">${basket([...dn].sort((a, b) => a.done - b.done), drop)}</div></div>
<div class="list">${[...l.filter(i => !i.done), ...dn].map(i => `<div class="cr"><button class="ck" role="checkbox" id="c-${i.id}" data-a="done" data-v="${i.id}" aria-checked="${!!i.done}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l5 5 9-11"/></svg><span>${esc(i.n)}${qt(i)}</span>${i.done ? '' : sp(i.ic)}</button>${i.done ? pin(i) : ''}</div>`).join('')}${dn.length ? `<button class="go" style="margin-top:18px" data-a="step" data-v="harga">${left ? 'Selesai belanja' : 'Selesai, lanjut isi harga'}</button>` : ''}</div></div>`;
  },

  harga: () => {
    const l = buy().filter(i => i.done); if (!l.length) return V.toko();
    return `<div class="scr pad"><h1>Isi harga dari struk</h1><p>Ketik harga satuannya. Yang tidak tahu boleh dilewati, dan bulan depan harga ini muncul otomatis.</p>
<div class="struk" style="padding-top:8px">${l.map(i => `<div class="r">${sp(i.ic)}<span>${esc(i.n)}${qt(i)}<small id="d-${i.id}">${diff(i)}</small></span>${pin(i)}</div>`).join('')}<div class="tot"><div><span>Total belanja</span><b id="ht">${rp(sum(l))}</b></div></div><div style="height:18px"></div></div><div class="zig"></div></div>
<div class="foot"><button class="go" data-a="fin">Simpan, mulai bulan baru</button></div>`;
  },

  lain: () => {
    const x = (s.items || []).filter(i => i.del).length;
    return `<div class="scr pad"><h1>Lainnya</h1>${pasang()}
<div class="card"><h2>Keluarga</h2><p>${s.mem.map(m => esc(who(m.id).n)).join(', ') || 'Belum ada anggota'}</p><button data-a="step" data-v="mem">Ubah anggota keluarga</button></div>
<div class="card"><h2>Cadangan data</h2><p>${s.cadang ? 'Terakhir dicadangkan ' + tgl(s.cadang) + '.' : 'Belum pernah dicadangkan.'} Data hanya ada di HP ini, jadi simpan salinannya untuk ganti HP.</p><button class="go" data-a="kirim">Kirim ke WhatsApp atau Drive</button><button data-a="unduh">Simpan file di HP</button><button data-a="pulih">Pulihkan dari file</button></div>
<div class="card"><label class="sw"><span>Kurangi efek dan animasi</span><input type="checkbox" id="calm" ${s.calm ? 'checked' : ''}></label>${x ? `<button data-a="balik">Munculkan lagi ${x} barang yang dihapus</button>` : ''}</div>
<div class="card"><h2>Privasi</h2><p>Aplikasi ini tidak mengirim data ke mana pun. Tidak ada login, iklan, atau pelacak.</p><button class="del" data-a="kosongkan">Hapus semua data</button></div>
<div class="vr"><img src="merek/logo-vrata-coklat.svg" alt="VRATA">Rak Belanja versi ${VERSI}<br>Dibuat oleh VRATA</div></div>`;
  }
};
const WALL = { atur: '#b9e0ff', toko: '#ffc8a2', harga: '#bfeedd', lain: '#dccfff' };

function draw(simpan = true) {
  const f = document.activeElement?.id, y = app.querySelector('.scr')?.scrollTop || 0, x = $('tabs')?.scrollLeft || 0, kini = s.step + s.room, same = last === kini; last = kini;
  const w = s.step === 'cek' ? ROOMS[s.room][1] : WALL[s.step] || '#ffe08a';
  document.body.style.setProperty('--wall', w); document.querySelector('meta[name=theme-color]').content = w;
  document.documentElement.classList.toggle('calm', s.calm);
  app.innerHTML = V[s.step]() + (s.items && s.step !== 'wel' && s.step !== 'mem' ? nav() : '');
  if (same) app.querySelector('.scr').scrollTop = y;
  if ($('tabs')) { $('tabs').scrollLeft = x; if (!same) $('t-' + s.room)?.scrollIntoView({ inline: 'center', block: 'nearest' }); }
  if (f) $(f)?.focus({ preventScroll: true });
  spin = drop = null; if (simpan) save();
}
function party() {
  if (s.calm) return;
  for (let i = 0; i < 36; i++) { const e = document.createElement('i'); e.className = 'cf'; e.style.cssText = `left:${Math.random() * 100}%;background:${COL[i % 7]};animation-delay:${Math.random() * .7}s`; document.body.append(e); setTimeout(() => e.remove(), 3400); }
}

/* ---------- pesan dan pertanyaan ---------- */
let bt;
function bar(teks, tombol, aksi) {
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
  let best = 'lain', top = 0;
  for (const k of IK) { const ks = k[2].toLowerCase().split(/[^a-z]+/), n = w.filter(x => ks.some(y => y === x || (x.length > 3 && y.startsWith(x)))).length; if (n > top) { top = n; best = k[0]; } }
  return best;
}
function mark(go) { for (const b of $('ik').children) { const on = b.dataset.i === ic; b.setAttribute('aria-checked', on); if (on && go) $('ik').scrollTop = b.offsetTop - $('ik').offsetTop - 40; } }
$('ik').onclick = e => { const b = e.target.closest('button'); if (b) { ic = b.dataset.i; picked = true; mark(); } };
$('dn').oninput = e => { if (!picked) { ic = guess(e.target.value); mark(true); } };
function dlg(id) {
  ed = id; const i = (id && brg(id)) || { n: '', own: 'K', p: 0, q: 1, w: 1 };
  if (!$('ik').children.length) $('ik').innerHTML = IK.map(k => `<button type="button" role="radio" data-i="${k[0]}">${sp(k[0])}${esc(k[1])}</button>`).join('');
  $('dt').textContent = id ? 'Ubah barang' : 'Barang lain'; $('dx').hidden = !id; $('dn').value = i.n; $('dp').value = i.p ? id3(i.p) : ''; $('dq').value = i.q; $('dr').value = i.w;
  $('dw').innerHTML = ['K', ...s.mem.map(m => m.id)].map(w => `<option value="${w}">${esc(who(w).n)}</option>`).join(''); $('dw').value = i.own;
  ic = i.ic || 'lain'; picked = !!id; $('dg').showModal(); $('dg').scrollTop = 0; mark(true);
}
$('dc').onclick = () => $('dg').close();
$('dx').onclick = () => { const i = brg(ed); i.del = true; $('dg').close(); draw(); bar(i.n + ' dihapus.', 'Urungkan', () => { i.del = false; draw(); }); bt = setTimeout(() => { $('bar').hidden = true; }, 8000); };
$('fm').onsubmit = e => {
  e.preventDefault(); const n = $('dn').value.trim(); if (!n) return;
  const v = { n, ic, own: $('dw').value, p: num($('dp').value), q: Math.min(999, Math.max(1, num($('dq').value))), w: +$('dr').value };
  if (ed) Object.assign(brg(ed), v); else s.items.push({ id: 'u' + Date.now().toString(36), rm: s.room, need: true, later: false, done: 0, last: 0, del: false, hid: false, ...v });
  $('dg').close(); draw();
};

/* ---------- aksi ---------- */
const ke = v => { if (v !== s.step) { s.step = v; history.pushState({ step: v }, ''); } };
const A = {
  step: v => ke(v),
  room: v => { s.room = v; },
  addm: v => { if (s.mem.length < 8) s.mem.push({ id: 'm' + (++s.seq), r: v, n: '' }); else bar('Paling banyak 8 anggota.'); },
  delm: v => { s.mem = s.mem.filter(m => m.id !== v); },
  fill: () => { fill(); if (s.room === 'anak' && !live().some(i => i.rm === 'anak')) s.room = 'dapur'; ke('cek'); navigator.storage?.persist?.(); },
  need: v => { const i = brg(v); i.need = !i.need; i.later = false; i.done = 0; spin = v; },
  later: v => { const i = brg(v); i.later = !i.later; i.done = 0; spin = 'x'; },
  done: v => { const i = brg(v); i.done = i.done ? 0 : Date.now(); if (i.done) { drop = v; if (buy().every(x => x.done)) party(); } },
  balik: () => { for (const i of s.items) i.del = false; bar('Barang sudah dimunculkan lagi.'); },
  fin: () => {
    s.hist = [...s.hist, { d: hari(), i: buy().filter(i => i.done).map(i => [i.id, i.p, i.q]) }].slice(-36);
    for (const i of s.items) { if (i.done) { i.need = false; if (i.p) i.last = i.p; } i.later = false; i.done = 0; }
    ke('cek');
    tanya('Belanja selesai!', 'Barang yang ditunda atau belum terbeli tetap ada di daftar berikutnya. Simpan cadangan data sekarang?', 'Cadangkan', 'Nanti').then(y => { if (y) kirim(); });
  }
};
// Aksi yang tidak langsung menggambar ulang layar
const B = {
  new: () => dlg(null), edit: v => dlg(v), kirim, unduh, pulih: () => $('berkas').click(),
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
  if (t.id === 'bg') { s.budget = num(t.value); save(); const v = verd(); $('ver').className = v[1]; $('ver').textContent = v[0]; }
  if (t.dataset.p) { const i = brg(t.dataset.p); i.p = num(t.value); save(); ($('ht') || $('hs')).textContent = rp(sum(buy().filter(x => x.done))); if ($('d-' + i.id)) $('d-' + i.id).textContent = diff(i); }
};
app.onkeydown = e => { if (e.key === 'Enter' && e.target.dataset.p) { const l = [...app.querySelectorAll('.pi')], n = l[l.indexOf(e.target) + 1]; if (n) n.focus(); else e.target.blur(); } };
app.onchange = e => {
  const t = e.target; if (t.dataset.p || t.id === 'bg') { const p = num(t.value); t.value = p ? id3(p) : ''; }
  if (t.id === 'calm') { s.calm = t.checked; draw(); }
};
addEventListener('popstate', e => { const v = e.state?.step; if (!v || !V[v] || (!s.items && !['wel', 'mem'].includes(v)) || (s.items && v === 'wel')) return; s.step = v; draw(); });
// Bila aplikasi terbuka di dua jendela, pakai data yang paling baru
document.addEventListener('visibilitychange', async () => {
  if (document.hidden) return; await antre; const d = bersih(await baca().catch(() => null));
  if (d && d.rev > s.rev && !$('dg').open && !$('tq').open) { s = d; last = ''; draw(false); }
});

/* ---------- mulai ---------- */
s = bersih(await baca().catch(() => null)) || s;
history.replaceState({ step: s.step }, ''); draw(false);

if ('serviceWorker' in navigator) {
  const lama = !!navigator.serviceWorker.controller; let muat = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (lama && !muat) { muat = true; location.reload(); } });
  navigator.serviceWorker.register('sw.js').then(r => {
    const siap = w => bar('Versi baru sudah siap.', 'Perbarui', () => w.postMessage('perbarui'));
    if (r.waiting && lama) siap(r.waiting);
    r.addEventListener('updatefound', () => { const w = r.installing; w?.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) siap(w); }); });
  }).catch(() => { /* tetap jalan tanpa mode offline */ });
}
