// Rak Belanja v1.1.4 - animasi versi 2D yang ringan: gambar vektor, tanpa pustaka 3D
import { WARNA_RAMBUT, WARNA_KERUDUNG, KULIT, BAJU, BAJU_ASLI, kerudung } from './katalog.js';
const rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), hex = a => '#' + a.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
const campur = (c, d, f) => hex(rgb(c).map((v, i) => v + (rgb(d)[i] - v) * f)), gelap = (c, f = .2) => campur(c, '#2a1030', f), terang = (c, f = .3) => campur(c, '#ffffff', f);
const esc = s => String(s).replace(/[^\w-]/g, '');
let nomor = 0;
// Warna diberi gradasi lembut supaya kesan mainannya sama dengan versi 3D
function kuas() {
  const p = 'g' + (++nomor), ada = new Map();
  const f = c => { if (!ada.has(c)) ada.set(c, p + ada.size); return `url(#${ada.get(c)})`; };
  f.defs = () => [...ada].map(([c, id]) => `<radialGradient id="${id}" cx=".36" cy=".26" r=".85"><stop offset="0" stop-color="${terang(c, .26)}"/><stop offset=".45" stop-color="${c}"/><stop offset="1" stop-color="${gelap(c, .26)}"/></radialGradient>`).join('');
  return f;
}
const el = (x, y, rx, ry, c, r = 0) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"${r ? ` transform="rotate(${r} ${x} ${y})"` : ''}/>`, bl = (x, y, r, c) => el(x, y, r, r, c), jl = (d, c, x = '') => `<path d="${d}" fill="${c}" ${x}/>`, gr = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
// Batok rambut: h = tinggi garis dahi, s = tinggi sisi
const batok = (c, h = -28, s = -4, r = 51) => { const x = Math.sqrt(r * r - s * s); return jl(`M${-x},${s}A${r},${r} 0 ${s > 0 ? 1 : 0} 1 ${x},${s}Q${x - 5},${h + 3} ${x * .55},${h}Q0,${h - 5} ${-x * .55},${h}Q${-x + 5},${h + 3} ${-x},${s}Z`, c); };
const cermin = x => x + `<g transform="scale(-1 1)">${x}</g>`;
const PINK = '#ff5f94', simpul = (x, y, f, k = 1) => el(x - 11 * k, y, 11 * k, 8 * k, f(PINK), 18) + el(x + 11 * k, y, 11 * k, 8 * k, f(PINK), -18) + bl(x, y, 5 * k, '#fff');
// Tiap gaya: [bagian belakang kepala, bagian depan]
const RAMBUT = {
  samping: (c, f, w) => ['', batok(c, -31, -8) + el(-33, -35, 17, 12, c, -42) + el(12, -40, 42, 16, c, 13) + gr('M-23,-47Q-8,-56 18,-50', terang(w, .22), 2)],
  belakang: (c, f, w) => ['', batok(c, -33, -8) + jl('M-46,-26Q-44,-68 0,-70Q44,-68 46,-26Q24,-36 0,-37Q-24,-36 -46,-26Z', c) + [-28, -14, 0, 14, 28].map(x => gr(`M${x},${-37 + Math.abs(x) * .12}Q${x * 1.02},-54 ${x * .72},-65`, terang(w, .28), 2)).join('')],
  jambul: (c) => ['', batok(c, -31, -8) + [[-25, -39, 14, 19], [-9, -46, 16, 22], [8, -52, 17, 24], [24, -51, 15, 21]].map(([x, y, a, b]) => el(x, y, a, b, c, 30)).join('')],
  cepak: (c) => ['', batok(c, -33, -13, 50)],
  ikal: (c) => ['', batok(c, -30, -8) + [186, 202, 218, 234, 250, 270, 290, 306, 322, 338, 354].map(a => bl(Math.cos(a * Math.PI / 180) * 49, Math.sin(a * Math.PI / 180) * 50, 13, c)).join('') + [216, 238, 260, 282, 304, 326].map(a => bl(Math.cos(a * Math.PI / 180) * 38, Math.sin(a * Math.PI / 180) * 41, 12, c)).join('')],
  poni: (c) => ['', jl('M-50.6,6A51,51 0 1 1 50.6,6Q49,-12 46,-14L-46,-14Q-49,-12 -50.6,6Z', c) + '<path d="M-26,-15v-9M-9,-15v-11M9,-15v-11M26,-15v-9" stroke="#0003" stroke-width="2" stroke-linecap="round"/>'],
  jambulsamping: (c, f, w) => ['', batok(c, -31, -8, 49.5) + jl('M-46,-22C-54,-58 -22,-76 14,-70C42,-68 56,-48 47,-20C45,-36 35,-42 24,-36C8,-28 -14,-29 -26,-36C-34,-34 -42,-30 -46,-22Z', c) + gr('M-34,-44Q-16,-62 16,-58M-20,-42Q2,-52 32,-46', terang(w, .24), 2.5)],
  jambulanak: (c, f, w) => ['', batok(c, -30, -6, 49.5) + jl('M-36,-34C-42,-50 -38,-62 -28,-67C-25,-59 -20,-55 -14,-54C-14,-67 -6,-77 4,-81C5,-70 10,-61 16,-56C21,-62 28,-65 35,-64C33,-54 38,-46 38,-33Z', c, `stroke="${w}" stroke-width="3" stroke-linejoin="round"`) + gr('M-2,-60Q-1,-68 2,-73M-26,-50Q-28,-56 -27,-60M27,-48Q28,-54 31,-58', terang(w, .24), 2.5)],
  belahtengah: (c, f, w) => ['', batok(c, -34, -8, 49.5) + cermin(jl('M1,-60C-34,-72 -58,-42 -49,-10C-45,-28 -24,-28 1,-46Z', c) + gr('M-6,-55Q-32,-54 -42,-30', terang(w, .24), 2.5))],
  terurai: (c) => [jl('M-52,-8Q-66,44 -52,62Q-40,70 -28,58L28,58Q40,70 52,62Q66,44 52,-8Q0,-60 -52,-8Z', c), batok(c, -27, 2)],
  sanggul: (c, f) => [bl(0, -62, 21, c) + el(0, -46, 15, 6, f(PINK)), batok(c)],
  bob: (c) => [jl('M-50,-10Q-70,26 -52,36Q-36,42 -28,26L28,26Q36,42 52,36Q70,26 50,-10Z', c), batok(c, -20, 4)],
  kuncirbahu: (c, f) => ['', batok(c, -27, 2) + [[46, 47, 13], [47, 62, 14], [45, 77, 11], [42, 89, 7.5]].map(([x, y, r]) => bl(x, y, r, c)).join('') + bl(46, 33, 7, f(PINK))],
  kuncirdua: (c, f) => [[-1, 1].map(s => el(s * 58, -12, 18, 21, c) + bl(s * 64, 10, 12, c)).join(''), batok(c) + bl(-46, -20, 7, f(PINK)) + bl(46, -20, 7, f(PINK))],
  kuncirkuda: (c, f) => [[[41, -52, 16], [56, -39, 16.5], [65, -19, 14.5], [67, 1, 11], [66, 15, 7]].map(([x, y, r]) => bl(x, y, r, c)).join(''), batok(c) + bl(31, -43, 7, f(PINK))],
  bando: (c, f) => [RAMBUT.terurai(c)[0], batok(c, -24, 2) + gr('M-50,-14A52,52 0 0 1 50,-14', PINK, 9) + simpul(26, -47, f, .85)],
  sejumput: (c, f, w) => ['', gr('M0,-47q-3,-15 7,-15q9,1 5,9q-3,4 -7,1', w, 5)], pita: (c, f) => ['', simpul(0, -47, f)]
};
const juntai = (l, b, c) => jl(`M-42,28Q-${l - 6},${(b + 28) / 2} -${l},${b - 6}Q0,${b + 12} ${l},${b - 6}Q${l - 6},${(b + 28) / 2} 42,28Z`, c);
const cincin = (c, w) => `<path fill-rule="evenodd" d="M0,-58A56,58 0 0 1 0,58A56,58 0 0 1 0,-58ZM0,-39A40,41 0 0 0 0,43A40,41 0 0 0 0,-39Z" fill="${c}"/><ellipse cy="2" rx="40" ry="41" fill="none" stroke="${gelap(w, .1)}" stroke-width="7"/>`;
// Kerudung: [bagian di atas baju, bagian kepala]
const HIJAB = {
  bergo: (c, f, w) => [juntai(56, 86, c), cincin(c, w)],
  // satu lembar kain: ujung depannya menyatu dan membulat di dada, lipatan disemat bros
  segiempat: (c, f, w) => [jl('M-42,26C-50,40 -57,52 -58,64C-46,72 -28,84 -12,101Q0,112 12,101C28,84 46,72 58,64C57,52 50,40 42,26Z', c) + jl('M34,34C28,56 4,76 -13,100Q-5,107 2,106.5C14,84 40,62 44,32Z', gelap(w, .12), 'opacity=".45"') + gr('M33,38C26,58 4,78 -11,98M-34,46C-30,58 -24,68 -17,76M-46,48C-45,56 -42,62 -38,68', gelap(w, .2), 1.8) + bl(17, 60, 5, f('#f0b93a')) + bl(15.5, 58.5, 1.5, '#fff'), cincin(c, w)],
  pashmina: (c, f, w) => [juntai(50, 62, c) + `<g transform="rotate(-5 24 90)"><rect x="10" y="46" width="28" height="78" rx="5" fill="${f(gelap(w, .1))}"/><path d="M15,126v8M21,126v8M27,126v8M33,126v8" stroke="${w}" stroke-width="3.5" stroke-linecap="round"/></g>` + el(0, 47, 45, 14, f(gelap(w, .1))) + gr('M-36,44Q0,58 38,42', gelap(w, .28), 2), cincin(c, w)],
  syari: (c, f, w) => [juntai(72, 110, c) + gr('M-26,60Q-34,86 -38,104M26,60Q34,86 38,104', gelap(w, .22), 2), cincin(c, w)]
};
const TUTUP = {
  peci: (f) => jl('M-47,-22L-42,-64Q0,-71 42,-64L47,-22Q0,-33 -47,-22Z', f('#26222c')) + gr('M-41,-62Q0,-55 41,-62', '#ffffff22', 2),
  topi: (f) => jl('M-54,-18A54,54 0 0 1 54,-18Z', f('#e5432d')) + jl('M-55,-19Q0,-32 55,-19Q44,-8 0,-9Q-44,-8 -55,-19Z', f('#b8321f')) + bl(0, -71, 5, '#fff')
};
// Jenggot digambar sebelum mulut. Rambut samping menyambung ke jenggot mengikuti bentuk wajah.
const cambang = w => cermin(jl('M-36,-36C-46,-26 -49.5,-14 -49.3,-2Q-49,6 -47.6,11Q-43.5,4 -42.5,-7Q-41,-20 -30,-31Z', w));
const jenggot = w => w === WARNA_RAMBUT[0] ? '#3d2417' : gelap(w, .1);
const JENGGOT = {
  tipis: (f, w) => cambang(w) + `<g opacity=".38">${jl('M-48,0A48,48 0 0 0 48,0C46,11 41,18 34,19C25,19 19,7 9,5.5Q0,3 -9,5.5C-19,7 -25,19 -34,19C-41,18 -46,11 -48,0Z', jenggot(w))}</g>`,
  dagu: (f, w) => jl('M-14,31Q0,26 14,31C18,42 10,56 0,57C-10,56 -18,42 -14,31Z', f(jenggot(w))),
  rahang: (f, w) => cambang(w) + jl('M-48.7,0A48.7,48.7 0 0 0 48.7,0C47,14 40,26 30,32C20,37 12,35 0,35C-12,35 -20,37 -30,32C-40,26 -47,14 -48.7,0Z', f(jenggot(w)))
};
const AKS = {
  kacamata: () => '<g fill="#ffffff30" stroke="#23304f" stroke-width="4"><circle cx="-17" cy="-2" r="12.5"/><circle cx="17" cy="-2" r="12.5"/></g><path d="M-5,-3h10" stroke="#23304f" stroke-width="4"/>',
  kumis: (c) => el(-8, 9, 10, 4.5, c, -14) + el(8, 9, 10, 4.5, c, 14),
  anting: (c, f) => [-1, 1].map(s => bl(s * 46, 14, 3.5, f('#f0b93a')) + el(s * 47, 24, 5, 7, f('#f0b93a'))).join('')
};
const TINGGI = { I: 1.08, S: 1.2, A: .82, L: .7, B: .62 };
function orang2d(peran, t, f, gerak = {}) {
  const w = WARNA_RAMBUT[t.w], c = f(w), kulit = KULIT[t.s], sk = f(kulit), baju = BAJU[t.b] || BAJU_ASLI[peran], tp = f(baju), besar = 'ISO'.includes(peran), gaun = besar && t.j === 'P', hj = kerudung(t.p);
  const tutup = !hj && t.p !== 'tanpa', gaya = !tutup ? t.r : t.j === 'L' ? 'cepak' : ['sanggul', 'kuncirkuda', 'bando'].includes(t.r) ? 'terurai' : t.r;
  const [belakang, depan] = hj ? ['', ''] : RAMBUT[gaya](c, f, w), [jt, ck] = hj ? HIJAB[t.p](f(WARNA_KERUDUNG[t.k]), f, WARNA_KERUDUNG[t.k]) : ['', ''];
  const cl = f(peran === 'B' ? baju : besar ? '#23304f' : peran === 'L' ? '#2f7de1' : '#e5432d'), sp = f(peran === 'B' ? '#ffffff' : '#431533');
  const tangan = (s, isi = '') => `<g transform="translate(${s * 31} -112)"><g class="tg ${s < 0 ? gerak.kiri || '' : gerak.kanan || ''}" style="--r:${s * (isi ? -30 : -18)}deg">${isi}<path d="M0,2V42" stroke="${baju}" stroke-width="21" stroke-linecap="round"/><path d="M-4,4V38" stroke="${terang(baju, .25)}" stroke-width="4" stroke-linecap="round" opacity=".6"/>${bl(0, 53, 11.5, sk)}</g></g>`;
  const badan = gaun ? 'M-19,-130Q-32,-122 -35,-100Q-40,-66 -52,-24Q0,-10 52,-24Q40,-66 35,-100Q32,-122 19,-130Z' : 'M-19,-130Q-32,-122 -34,-100Q-37,-74 -40,-48Q0,-36 40,-48Q37,-74 34,-100Q32,-122 19,-130Z';
  return `<g class="nf"><g transform="translate(0 -166)">${belakang}</g>${peran === 'A' ? `<rect x="-42" y="-120" width="84" height="58" rx="16" fill="${f('#2f9e62')}"/>` : ''}${gaun ? '' : `<rect x="-32" y="-64" width="29" height="58" rx="13" fill="${cl}"/><rect x="3" y="-64" width="29" height="58" rx="13" fill="${cl}"/>`}${el(-18, -8, 20, 11.5, sp)}${el(18, -8, 20, 11.5, sp)}${tangan(-1)}<path d="${badan}" fill="${tp}"/>${tangan(1, gerak.bawa || '')}<g transform="translate(0 -166)">${jt}<g class="kp">${bl(0, 0, 48, sk)}
<g class="mt"><ellipse cx="-17" cy="-2" rx="5.8" ry="7.4" fill="#2a1420"/><ellipse cx="17" cy="-2" rx="5.8" ry="7.4" fill="#2a1420"/><circle cx="-15" cy="-5" r="2" fill="#fff"/><circle cx="19" cy="-5" r="2" fill="#fff"/></g>${el(-29, 11, 7.5, 5, '#f58a86')}${el(29, 11, 7.5, 5, '#f58a86')}${JENGGOT[t.a]?.(f, w) || ''}${gr('M-10,11A10.5,10.5 0 0 0 10,11', '#9c2f3a', 4)}${bl(0, 4, 4.6, f(gelap(kulit, .06)))}
${ck}${depan}${tutup ? TUTUP[t.p](f) : ''}${AKS[t.a]?.(c, f) || ''}${peran === 'B' ? '<circle cy="16" r="10" fill="#fff"/><circle cy="18" r="6.5" fill="none" stroke="#ffd23f" stroke-width="4.5"/>' : ''}</g></g></g>`;
}
const keranjang = f => `<g transform="translate(0 56) rotate(30)"><path d="M-24,34Q-22,0 0,0Q22,0 24,34" fill="none" stroke="#431533" stroke-width="5"/>${bl(-9, 26, 11, f('#e5262d'))}<rect x="2" y="14" width="15" height="26" rx="3" fill="${f('#ffffff')}"/><rect x="2" y="26" width="15" height="7" fill="#2f7de1"/><path d="M-32,34H32L27,66H-27Z" fill="${f('#ee4b32')}"/><rect x="-35" y="30" width="70" height="9" rx="4" fill="${f('#ff6a50')}"/><path d="M-18,44l2,16M-6,44l1,16M6,44l-1,16M18,44l-2,16" stroke="#b62d18" stroke-width="4" stroke-linecap="round"/></g>`;
const rumah = f => { const j = (x, y) => `<rect x="${x - 34}" y="${y}" width="68" height="60" rx="5" fill="#fff"/><rect x="${x - 28}" y="${y + 6}" width="56" height="48" rx="3" fill="${f('#8fd0f5')}"/><path d="M${x},${y + 6}v48M${x - 28},${y + 30}h56" stroke="#fff" stroke-width="5"/><rect x="${x - 38}" y="${y + 58}" width="76" height="12" rx="5" fill="#e5432d"/>` + [-24, -8, 8, 24].map((d, i) => bl(x + d, y + 55, 8, i % 2 ? '#ff8fb3' : '#4cae3a')).join('');
  return `<rect x="70" y="-400" width="32" height="70" rx="4" fill="${f('#b5553c')}"/><rect x="-150" y="-262" width="300" height="262" rx="6" fill="${f('#ffb25e')}"/><path d="M-182,-256L0,-392L182,-256Z" fill="${f('#e5432d')}" stroke="${'#e5432d'}" stroke-width="14" stroke-linejoin="round"/>${bl(0, -302, 24, '#ffe08a')}${j(-76, -222)}${j(76, -222)}${j(-76, -112)}<rect x="46" y="-104" width="60" height="104" rx="8" fill="${f('#2f7de1')}"/>${bl(58, -50, 5, '#ffd23f')}`; };
const CSS = `
.jj{animation:jalan 1.15s cubic-bezier(.35,0,.3,1) both}@keyframes jalan{from{transform:translateX(var(--x))}}
.lp{animation:loncat .29s ease-in-out 4 alternate}@keyframes loncat{from{transform:rotate(-4deg)}to{transform:translateY(-11px) rotate(4deg)}}
.nf{animation:napas 1.5s ease-in-out infinite alternate}@keyframes napas{to{transform:scaleY(1.015)}}
.tg{transform:rotate(var(--r))}.ay{animation:ayun .29s ease-in-out 4 alternate;animation-delay:var(--d)}@keyframes ayun{from{transform:rotate(-34deg)}to{transform:rotate(34deg)}}
.lm{animation:ayun .29s ease-in-out 4 alternate,angkat .3s ease-out both,lambai .32s ease-in-out infinite alternate;animation-delay:var(--d),var(--w),calc(var(--w) + .3s)}@keyframes angkat{from{transform:rotate(var(--r))}to{transform:rotate(calc(var(--r)*7))}}@keyframes lambai{from{transform:rotate(calc(var(--r)*7))}to{transform:rotate(calc(var(--r)*8.6))}}
.kp{animation:kepala 2.4s ease-in-out infinite alternate}@keyframes kepala{from{transform:rotate(-2.5deg)}to{transform:rotate(2.5deg)}}
.mt{animation:kedip 3.6s infinite}@keyframes kedip{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}
.aw{animation:awan 14s ease-in-out infinite alternate}@keyframes awan{to{transform:translateX(26px)}}
.ld{animation:angkat .3s ease-out both,lambai .32s ease-in-out infinite alternate;animation-delay:var(--w),calc(var(--w) + .3s)}
.jt{animation:jatuh .75s both}@keyframes jatuh{0%{transform:translateY(-90vh) rotate(var(--m));animation-timing-function:ease-in}45%{transform:none;animation-timing-function:ease-out}62%{transform:translateY(-26px);animation-timing-function:ease-in}78%{transform:none;animation-timing-function:ease-out}88%{transform:translateY(-7px);animation-timing-function:ease-in}100%{transform:none}}

.hp{animation:lompat .45s ease-out}@keyframes lompat{40%{transform:translateY(-32px)}}`;
/* ---------- keluarga ---------- */
function keluarga(kotak, wadah, mem, opsi) {
  const D = 112, orang = mem.map(m => ({ ...m })), P = [], blk = ['S', 'O', 'I'].flatMap(r => orang.filter(m => m.r === r)), dp = ['A', 'L', 'B'].flatMap(r => orang.filter(m => m.r === r));
  // orang dewasa di belakang, anak di sela-sela depan
  blk.forEach((m, i) => P.push({ m, x: (i - (blk.length - 1) / 2) * D, y: -30 }));
  dp.forEach((m, i) => P.push({ m, x: (i - (dp.length - 1) / 2) * D - (blk.length && blk.length % 2 === dp.length % 2 ? D / 2 : 0), y: 42 }));
  const xs = P.map(p => p.x), mid = (Math.min(...xs) + Math.max(...xs)) / 2, W = Math.max(...xs) - Math.min(...xs) + 205, bawa = orang.find(m => m.r === 'I') || blk[0], akhir = (P.length - 1) * .24 + 1.9;
  let jalan = !opsi.mulai;
  function gambar(lompat) {
    const w = wadah.clientWidth, h = wadah.clientHeight; if (!w || !h) return;
    const f = kuas(), top = (wadah.querySelector('.aj')?.offsetHeight || 90) + 8, bot = opsi.bawah?.() ?? 104, z = Math.min(w / Math.max(310, W), Math.max(150, h - top - bot) / 400), y0 = Math.min(h - bot - 62 * z, top + (h - top - bot) / 2 + 175 * z), hz = y0 - 120 * z, mulai = jalan ? akhir - .9 : .05;
    const awan = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="aw">${el(0, 0, 34, 24, '#fff')}${el(-30, 6, 24, 17, '#fff')}${el(29, 6, 25, 17, '#fff')}</g></g>`;
    const isi = P.map((p, i) => {
      const m = p.m, k = TINGGI[m.r] || (m.t.j === 'P' ? 1.02 : 1.12), d = i * .24, anak = m.r === 'A' || m.r === 'L', ayah = m === blk[0] && m !== bawa, ay = jalan ? 'ay' : '', lm = jalan ? 'lm' : 'ld';
      return `<g transform="translate(${w / 2 + (p.x - mid) * z} ${y0 + p.y * z}) scale(${z * k})" data-id="${esc(m.id)}" style="--d:${d}s;--w:${mulai + i * .05}s"><g class="${jalan ? 'jj' : ''}" style="--x:${-(w / z / k + 120)}px;animation-delay:${d}s"><ellipse cy="0" rx="58" ry="11" fill="#43153326"/><g class="${jalan ? 'lp' : lompat === m.id ? 'hp' : ''}" ${jalan ? `style="animation-delay:${d}s"` : ''}>${orang2d(m.r, m.t, f, { kiri: ayah ? lm : ay, kanan: m === bawa ? '' : anak ? lm : ay, bawa: m === bawa ? keranjang(f) : '' })}</g></g></g>`;
    }).join('');
    const latar = `<rect y="${hz}" width="${w}" height="${h - hz}" fill="#a3dd80"/><rect y="${hz}" width="${w}" height="${14 * z}" fill="#8ccd6a"/>${awan(w * .16, top + 34 * z, z * .9)}${awan(w * .86, top + 12 * z, z * .8)}<path d="M${w / 2 + 46 * z},${hz + 4}h${42 * z}l${90 * z},${h - hz}h${-190 * z}Z" fill="#f3dcb0"/>${bl(w / 2 - 108 * z, hz, 24 * z, f('#4cae3a'))}${bl(w / 2 + 146 * z, hz, 26 * z, f('#4cae3a'))}<g transform="translate(${w / 2 + 20 * z} ${hz + 6 * z}) scale(${z * .52})">${rumah(f)}</g>`;
    kotak.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><style>${CSS}</style><defs>${f.defs()}</defs>${latar}${isi}</svg>`;
  }
  return { akhir, gambar,
    tokoh: (x, y) => document.elementFromPoint(x, y)?.closest('[data-id]')?.dataset.id,
    gaya(id, t) { const m = orang.find(m => m.id === id); if (m) { m.t = { ...t }; jalan = false; gambar(id); } },
    contoh(id, daftar, lebar) {
      const m = orang.find(m => m.id === id); if (!m) return [];
      return daftar.map(t => { const v = document.createElement('div'), f = kuas(), g = orang2d(m.r, t, f); v.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${lebar ? '-110 -245 220 220' : '-80 -262 160 160'}" aria-hidden="true"><defs>${f.defs()}</defs>${g}</svg>`; return v.firstChild; });
    } };
}
/* ---------- rak terisi: memakai gambar ikon yang sudah ada ---------- */
function rak(kotak, wadah) {
  const isi = [['sampo', 'popok', 'tisu', 'boneka'], ['susu', 'telur', 'roti', 'teh'], ['beras', 'minyak', 'kopi', 'apel']], urut = [2, 0, 3, 1];
  function gambar() {
    const w = wadah.clientWidth, h = wadah.clientHeight, top = (wadah.querySelector('.aj')?.offsetHeight || 90) + 16, L = Math.min(w - 28, 420, (h - top - 110) * .92), u = (L - 24) / 4, b = u * 1.22;
    kotak.innerHTML = `<style>${CSS}</style><div style="position:absolute;left:${(w - L) / 2}px;top:${top + Math.max(0, (h - top - 100 - b * 3 - 20) / 2)}px;width:${L}px;height:${b * 3 + 14}px;background:#ffe3c2;border:12px solid #f08a4b;border-radius:12px;box-shadow:0 14px 0 -4px #43153322">${isi.map((r, j) => `<div style="position:absolute;left:0;right:0;top:${(j + 1) * b - 16}px;height:12px;background:${j < 2 ? '#f08a4b' : 'none'}"></div>${r.map((n, i) => `<div class="jt" style="position:absolute;left:${i * u}px;top:${j * b + b - 16 - u * .97}px;animation-delay:${.15 + ((2 - j) * 4 + urut[i]) * .16}s;--m:${i % 2 ? 40 : -40}deg"><i class="sp" style="--w:${u}px;background-image:url(ikon/${n}.webp)"></i></div>`).join('')}`).join('')}</div>`;
  }
  return { akhir: 3, gambar, tokoh() { }, gaya() { }, contoh: () => [] };
}
export function putar(wadah, jenis, mem, opsi = {}) {
  const kotak = document.createElement('div'); kotak.style.cssText = 'position:absolute;inset:0;overflow:hidden'; kotak.className = 'dua'; wadah.prepend(kotak);
  const c = jenis === 'rak' ? rak(kotak, wadah) : keluarga(kotak, wadah, mem, opsi); c.gambar();
  let lw = wadah.clientWidth; const ro = new ResizeObserver(() => { if (wadah.clientWidth !== lw) { lw = wadah.clientWidth; c.gambar(); } }); ro.observe(wadah);
  const jam = opsi.selesai && setTimeout(opsi.selesai, (opsi.mulai === 'singkat' ? .9 : c.akhir) * 1000);
  return { tokoh: c.tokoh, gaya: c.gaya, contoh: c.contoh, tutup() { clearTimeout(jam); ro.disconnect(); kotak.remove(); } };
}
