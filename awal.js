// Rak Belanja v1.1.3 - animasi versi 3D: keluarga dan rak terisi (versi ringannya di awal2d.js)
import{T,m,G,add,rb,cy,lat,warp,H,basket}from'./bentuk.js';
import{RoomEnvironment}from'./three/RoomEnvironment.js';
import{WARNA_RAMBUT,WARNA_KERUDUNG,KULIT,BAJU,BAJU_ASLI,kerudung}from'./katalog.js';
const cl=(t,a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a))),out=x=>1-(1-x)**3,io=x=>x*x*(3-2*x),back=x=>{const c=1.9;return 1+(c+1)*(x-1)**3+c*(x-1)**2};
const bounce=x=>{const n=7.5625,d=2.75;return x<1/d?n*x*x:x<2/d?n*(x-=1.5/d)*x+.75:x<2.5/d?n*(x-=2.25/d)*x+.9375:n*(x-=2.625/d)*x+.984375};
// barang berskala tertentu, berdiri di y=0
const item=(sh,a,h)=>{const g=H[sh](...a),b=new T.Box3().setFromObject(g),z=b.getSize(new T.Vector3),q=h/Math.max(z.y,z.x*.95);g.scale.setScalar(q);g.position.y=-b.min.y*q;const o=G();o.add(g);return o};
const B={beras:['sack',['#fff6e6','#e5432d']],minyak:['bottle',['#ffb81c','#ffffff','#e5432d']],telur:['eggs',['#e9a877','#7d8bd8']],susu:['carton',['#ffffff','#2f7de1']],sampo:['pump',['#8a5cf0','#ffffff']],sabun:['soap',['#ff9fb8','#ffffff']],odol:['tube',['#ffffff','#e5432d']],detergen:['pouch',['#2f7de1','#ffffff']],lantai:['bottle',['#38c5c0','#ffffff','#2f7de1']],tisu:['tissue',['#38c5c0','#ffffff']],popok:['pack',['#6cc8ff','#ffffff']],buku:['book',['#2f7de1','#ffd23f']],apel:['apel',[]],wortel:['wortel',[]],kopi:['jar',['#5a2d1a','#ffd9a0','#2b130b']],teh:['box',['#2f9e62','#ffe9a8']],roti:['roti',[]],boneka:['boneka',[]]};
const it=(k,h)=>item(...B[k],h);
const floor=(g,c)=>{const f=add(g,new T.CircleGeometry(30,48),new T.ShadowMaterial({color:'#431533',opacity:.16}),[0,0,0],[-Math.PI/2,0,0]);f.castShadow=false;return f};

function rumah(){
 const g=G(),W=3.6,HH=1.55,D=1.3;const h=G();g.add(h);
 const wl='#fff4dc';for(const x of[-W/2,0,W/2])add(h,rb(.1,HH*2+.1,D,.03),wl,[x,HH+.08,0]);for(const y of[0,HH,HH*2])add(h,rb(W+.1,.12,D,.03),'#f3b27a',[0,y+.06,0]);add(h,rb(W,HH*2,.06,.02),wl,[0,HH+.1,-D/2]);
 const rs=new T.Shape([[-W/2-.25,0],[W/2+.25,0],[0,1.25]].map(a=>new T.Vector2(...a)));add(h,new T.ExtrudeGeometry(rs,{depth:D+.25,bevelSize:.06,bevelThickness:.06,bevelSegments:4}),'#e5432d',[0,HH*2+.2,-D/2-.1]);
 add(h,cy(.26,.26,.08),'#ffe08a',[0,HH*2+.68,D/2+.23],[Math.PI/2,0,0]);add(h,rb(.36,.8,.36,.05),'#b5553c',[1.05,HH*2+1,-.2]);
 [-1,1].forEach(s=>{const p=G(),w=W/2;p.position.set(s*(W/2+.02),.06,D/2+.04);h.add(p);const q=G();q.position.x=-s*w/2;p.add(q);add(q,rb(w,HH*2+.1,.09,.03),'#ffb25e',[0,HH+.05,0]);
  for(const[y,hh]of[[HH*1.5,.72],...(s<0?[[HH*.55,.72]]:[])]){add(q,rb(.86,hh+.14,.05,.02),'#ffffff',[0,y,.05]);add(q,rb(.7,hh,.05,.02),m('#8fd0f5',{roughness:.1}),[0,y,.065]);add(q,rb(.05,hh,.05,.01),'#ffffff',[0,y,.08]);add(q,rb(.7,.05,.05,.01),'#ffffff',[0,y,.08]);add(q,rb(.96,.16,.2,.05),'#e5432d',[0,y-hh/2-.1,.12]);for(const x of[-.3,-.1,.1,.3])add(q,new T.SphereGeometry(.09,16,12),x%.2?'#4cae3a':'#ff8fb3',[x,y-hh/2+.02,.14])}
  if(s>0){add(q,rb(.72,1.15,.08,.05),'#2f7de1',[0,.6,.05]);add(q,new T.SphereGeometry(.06,16,12),m('#ffd23f',{metalness:.5}),[-.24,.58,.12])}});
 for(const[x,z,r]of[[-2.35,.5,.36],[2.4,.35,.42],[2.75,.8,.26]]){add(g,new T.SphereGeometry(r,24,18),'#4cae3a',[x,r*.8,z])}
 g.rotation.y=.12;return g}

/* ---------- Tokoh ---------- */
const gelap=(c,f=.75)=>'#'+new T.Color(c).multiplyScalar(f).getHexString(),emas=()=>m('#f0b93a',{metalness:.65,roughness:.25});
// q = grup kepala. Pusat kepala di 0,0,0 dengan jari-jari .48, wajah menghadap +z.
const bola=(q,r,c,p,s=[1,1,1],rt=[0,0,0],d=24)=>add(q,new T.SphereGeometry(r,d,Math.round(d*.7)),c,p,rt,s);
const batok=(q,c,th=1.32,tl=-.42,r=.515)=>add(q,new T.SphereGeometry(r,40,24,0,Math.PI*2,0,th),c,[0,.01,-.01],[tl,0,0]);
const ikat=(q,p,c='#ff5f94')=>bola(q,.07,c,p,[1,1,1],[0,0,0],16);
const RAMBUT={
 samping(q,c){batok(q,c,1.3,-.42);bola(q,.3,c,[.13,.37,.2],[1.3,.52,.95],[.25,0,-.3]);bola(q,.19,c,[-.31,.33,.17],[.75,.62,1.05],[.2,0,.75]);add(q,new T.TorusGeometry(.5,.013,6,24,.75).rotateZ(1.0),gelap(c,.45),[-.17,.05,.0],[0,-Math.PI/2,0])},
 belakang(q,c){batok(q,c,1.3,-.62);bola(q,.44,c,[0,.24,-.1],[1.02,.86,1.02]);const g=c===WARNA_RAMBUT[3]?gelap(c,.7):'#7a5a48';for(const x of[-.26,-.13,0,.13,.26])add(q,new T.TorusGeometry(.42*Math.sqrt(1-(x/.449)**2),.012,6,30,1.7).rotateZ(.35),g,[x,.24,-.1],[0,-Math.PI/2,0],[1.08,.91,1])},
 jambul(q,c){batok(q,c,1.18,-.4);for(const[x,y,z,s]of[[-.24,.38,.24,.15],[-.09,.45,.27,.18],[.08,.51,.27,.19],[.24,.5,.22,.17]])bola(q,s,c,[x,y,z],[.85,1.25,.95],[-.25,0,-.55])},
 cepak(q,c){batok(q,c,1.2,-.34,.497)},
 ikal(q,c){batok(q,c,1.25,-.42);const n=44;for(let i=0;i<n;i++){const y=1-i/n*.98,f=i*2.4,s=Math.sqrt(1-y*y),v=new T.Vector3(Math.cos(f)*s,y,Math.sin(f)*s).applyAxisAngle(new T.Vector3(1,0,0),-.62).multiplyScalar(.52);bola(q,.125,c,v.toArray(),[1,1,1],[0,0,0],12)}},
 poni(q,c){batok(q,c,1.5,-.5);batok(q,c,1.27,-.08,.525)},
 jambulsamping(q,c){batok(q,c,1.3,-.42);bola(q,.35,c,[.04,.37,.18],[1.32,.56,1],[.25,0,-.14]);bola(q,.13,c,[.43,.26,.17],[.75,1.25,.95],[0,0,.25]);bola(q,.14,c,[-.4,.24,.13],[.7,1.1,1],[0,0,-.3])},
 jambulanak(q,c){batok(q,c,1.22,-.38);bola(q,.32,c,[0,.38,.1],[1.15,.62,1]);for(const[x,y,z,h,k]of[[-.21,.47,.2,1.7,.12],[-.02,.52,.23,2.3,-.12],[.2,.47,.19,1.8,-.32]])add(q,warp(new T.SphereGeometry(.15,22,18),v=>{if(v.y>0){const f=1-.8*(v.y/.15)**1.3;v.x*=f;v.z*=f;v.y*=h}}),c,[x,y,z],[-.15,0,k])},
 belahtengah(q,c){batok(q,c,1.3,-.5);for(const x of[-1,1]){bola(q,.3,c,[x*.23,.35,.17],[1.08,.6,1],[.2,0,x*-.62]);bola(q,.13,c,[x*.44,.13,.13],[.6,1.35,1],[0,0,x*.12])}},
 terurai(q,c){batok(q,c,1.36);bola(q,.3,c,[0,-.14,-.3],[1.5,1.7,.8]);for(const x of[-1,1])bola(q,.15,c,[x*.45,-.24,-.02],[.75,2.5,1.05],[0,0,x*.06])},
 sanggul(q,c){batok(q,c);bola(q,.21,c,[0,.58,-.12]);add(q,new T.TorusGeometry(.13,.035,10,28),'#ff5f94',[0,.45,-.1],[Math.PI/2-.2,0,0])},
 bob(q,c){batok(q,c,1.45,-.4);batok(q,c,1.2,-.1,.52);bola(q,.42,c,[0,-.08,-.17],[1.2,.98,.9]);for(const x of[-1,1])bola(q,.18,c,[x*.44,-.17,.02],[.7,1.65,1.4],[0,0,x*-.12])},
 kuncirbahu(q,c){batok(q,c,1.36);bola(q,.2,c,[.38,-.24,-.14]);ikat(q,[.45,-.33,-.03]);for(const[x,y,z,r]of[[.47,-.45,.08,.13],[.47,-.6,.17,.135],[.45,-.75,.22,.11],[.43,-.87,.24,.075]])bola(q,r,c,[x,y,z])},
 kuncirdua(q,c){batok(q,c);for(const x of[-1,1]){bola(q,.18,c,[x*.56,.12,-.08],[1,1.15,1]);bola(q,.12,c,[x*.62,-.07,-.06]);ikat(q,[x*.45,.19,-.02])}},
 kuncirkuda(q,c){batok(q,c);ikat(q,[.27,.47,-.12]);for(const[x,y,z,r]of[[.4,.52,-.17,.16],[.55,.38,-.18,.165],[.63,.18,-.16,.145],[.65,-.01,-.13,.11],[.64,-.15,-.11,.07]])bola(q,r,c,[x,y,z])},
 bando(q,c){RAMBUT.terurai(q,c);add(q,new T.TorusGeometry(.53,.04,12,40,2.5).rotateZ(.32),'#ff5f94',[0,0,.08],[-.12,0,0]);for(const x of[-1,1])bola(q,.1,'#ff5f94',[.24+x*.09,.5,.14],[1,.75,.6],[0,0,x*.5-.4]);bola(q,.05,'#ffffff',[.24,.5,.19])},
 sejumput(q,c){add(q,new T.TorusGeometry(.09,.03,10,24,4.6),c,[0,.5,.06])},
 pita(q){for(const x of[-1,1])bola(q,.12,'#ff5f94',[x*.13,.46,.1],[1,.8,.6]);bola(q,.06,'#ffffff',[0,.46,.14])}
};
// Kerudung: bagian kepala sama, bagian depan dan bawah berbeda
const kepalaKerudung=(q,c)=>{add(q,new T.SphereGeometry(.555,44,32,0,Math.PI*2,.78,Math.PI-.78),c,[0,.02,-.03],[Math.PI/2-.06,0,0]);add(q,new T.TorusGeometry(.395,.045,12,44),c,[0,0,.36],[-.06,0,0])};
const juntai=(q,c,p)=>add(q,lat(p),c,[0,-.02,0],[0,0,0],[1,1,.85]);
const PENUTUP={
 peci(q){add(q,cy(.41,.46,.32),'#1d1a22',[0,.4,-.03],[-.06,0,0])},
 topi(q){const c='#e5432d';add(q,new T.SphereGeometry(.54,40,20,0,Math.PI*2,0,1.38),c,[0,.09,-.03],[-.16,0,0]);add(q,cy(.36,.36,.05),gelap(c,.8),[0,.235,.45],[.12,0,0],[1.05,1,.85]);bola(q,.05,'#ffffff',[0,.62,-.11],[1,1,1],[0,0,0],14)},
 bergo(q,c){kepalaKerudung(q,c);juntai(q,c,[[.36,-.3],[.45,-.42],[.55,-.68],[.57,-.82],[.54,-.86],[0,-.7]])},
 segiempat(q,c){kepalaKerudung(q,c);const k=warp(lat([[.36,-.3],[.42,-.38],[.48,-.47],[.53,-.56],[.56,-.65],[.57,-.72],[.55,-.755],[.5,-.76],[.44,-.7],[0,-.58]]),v=>{const r=Math.hypot(v.x,v.z)||1,d=Math.max(0,v.z/r),s=T.MathUtils.smoothstep(-v.y,.4,.74);v.y-=.36*s*d**2.6;v.z-=.05*s*d**3});add(q,k,c,[0,-.02,0],[0,0,0],[1,1,.88]);
  for(const[x,y,z,h,r]of[[.13,-.66,.475,.24,-.62],[-.24,-.66,.43,.16,.5]])add(q,new T.CapsuleGeometry(.016,h,4,10),gelap(c,.9),[x,y,z],[-.12,0,r]);bola(q,.05,emas(),[.2,-.56,.48],[1,1,.6],[0,0,0],16)},
 pashmina(q,c){kepalaKerudung(q,c);juntai(q,c,[[.36,-.3],[.44,-.42],[.5,-.56],[.48,-.62],[0,-.5]]);const d=gelap(c,.86);add(q,new T.TorusGeometry(.4,.1,14,44),d,[0,-.44,.02],[Math.PI/2+.22,.12,0],[1,.92,1]);add(q,rb(.27,.78,.09,.04),d,[.23,-.84,.42],[-.08,0,.1]);for(let i=0;i<4;i++)add(q,rb(.035,.1,.04,.012),c,[.18+i*.066,-1.25+i*.006,.45],[0,0,.1])},
 syari(q,c){kepalaKerudung(q,c);juntai(q,c,[[.36,-.3],[.5,-.44],[.62,-.72],[.71,-1.0],[.72,-1.06],[.68,-1.09],[0,-.95]])}
};
const jenggot=c=>c===WARNA_RAMBUT[0]?'#3d2417':gelap(c,.88);
const kulitBawah=(q,c,mulai,r)=>add(q,new T.SphereGeometry(r,40,16,0,Math.PI*2,mulai,Math.PI-mulai),m(c,{roughness:.75,clearcoat:.1}),[0,0,0],[0,0,0],[1,.95,.95]);
// rambut samping mengikuti lengkung wajah supaya menyambung ke jenggot
const cambang=(q,c,akhir)=>{for(const p of[.06,Math.PI-.5])add(q,new T.SphereGeometry(.493,14,18,p,.44,.95,akhir-.93),c,[0,0,0],[0,0,0],[1,.95,.95])};
const AKSESORI={
 kacamata(q){for(const x of[-.17,.17])add(q,new T.TorusGeometry(.115,.02,10,32),'#23304f',[x,.02,.47]);add(q,rb(.1,.025,.025,.01),'#23304f',[0,.03,.49])},
 kumis(q,c){for(const x of[-1,1])bola(q,.075,c,[x*.075,-.095,.465],[1.35,.5,.5],[0,0,x*-.28],16)},
 tipis(q,c,t){cambang(q,c,1.72);kulitBawah(q,'#'+new T.Color(KULIT[t.s]).lerp(new T.Color('#3d2417'),.42).getHexString(),1.72,.483)},
 dagu(q,c){bola(q,.14,jenggot(c),[0,-.41,.29],[1,1.05,.75],[-.45,0,0])},
 rahang(q,c){cambang(q,c,2.2);kulitBawah(q,jenggot(c),2.16,.49)},
 anting(q){for(const x of[-1,1]){bola(q,.035,emas(),[x*.45,-.13,.19],[1,1,1],[0,0,0],12);bola(q,.055,emas(),[x*.455,-.23,.2],[.8,1.2,.8],[0,0,0],14)}}
};
const TINGGI={I:1.08,S:1.2,A:.82,L:.7,B:.62};
function orang(peran,t){
 const g=G(),b=G();g.add(b);const c=WARNA_RAMBUT[t.w],sk=m(KULIT[t.s],{roughness:.6,clearcoat:.15}),tp=m(BAJU[t.b]||BAJU_ASLI[peran]),besar='ISO'.includes(peran),gaun=besar&&t.j==='P';
 if(!gaun){const cl=peran==='B'?tp:m(besar?'#23304f':peran==='L'?'#2f7de1':'#e5432d');for(const x of[-.17,.17])add(b,new T.CapsuleGeometry(.14,.3,8,20),cl,[x,.36,0])}
 for(const x of[-.17,.17])bola(b,.17,peran==='B'?'#ffffff':'#431533',[x,.1,.07],[1,.7,1.4]);
 add(b,lat(gaun?[[0,.16],[.5,.16],[.5,.22],[.4,.7],[.3,1.1],[.2,1.28],[0,1.3]]:[[0,.42],[.34,.42],[.38,.5],[.36,.8],[.3,1.1],[.2,1.28],[0,1.3]]),tp);
 const arm=s=>{const p=G();p.position.set(s*.3,1.13,0);b.add(p);add(p,new T.CapsuleGeometry(.1,.36,8,20),tp,[0,-.22,0]);bola(p,.115,sk,[0,-.5,0]);p.rotation.z=s*.35;return p},L=arm(-1),R=arm(1);
 const h=G();h.position.y=1.66;b.add(h);bola(h,.48,sk,[0,0,0],[1,.95,.95],[0,0,0],36);
 for(const x of[-.17,.17]){bola(h,.058,'#2a1420',[x,.02,.45],[1,1.25,.5]);bola(h,.018,'#ffffff',[x+.02,.05,.482],[1,1,1],[0,0,0],10);bola(h,.075,'#f58a86',[x*1.65,-.11,.385],[1,.65,.4])}
 add(h,new T.TorusGeometry(.1,.02,10,24,Math.PI),'#9c2f3a',[0,-.1,.455],[.1,0,Math.PI]);bola(h,.045,sk,[0,-.04,.475]);
 if(kerudung(t.p))PENUTUP[t.p](h,WARNA_KERUDUNG[t.k]);
 else{ // rambut tinggi diganti yang pendek kalau memakai peci atau topi
  const tutup=t.p!=='tanpa',r=!tutup?t.r:t.j==='L'?'cepak':['sanggul','kuncirkuda','bando'].includes(t.r)?'terurai':t.r;RAMBUT[r](h,c);if(tutup)PENUTUP[t.p](h)}
 AKSESORI[t.a]?.(h,c,t);
 if(peran==='A')add(b,rb(.5,.6,.26,.1),'#2f9e62',[0,.88,-.36]);
 if(peran==='B'){add(h,new T.TorusGeometry(.07,.025,10,24),'#ffd23f',[0,-.16,.52]);add(h,cy(.1,.1,.04),'#ffffff',[0,-.14,.48],[Math.PI/2,0,0])}
 g.scale.setScalar(TINGGI[peran]||(t.j==='P'?1.02:1.12));return{g,b,h,L,R}}
const buang=o=>o.traverse(x=>{x.geometry?.dispose();x.material?.dispose?.()});

function keluarga(mem){
 const g=G(),gr=add(g,new T.CircleGeometry(40,64),m('#9ad977',{roughness:1,clearcoat:0}),[0,-.01,0],[-Math.PI/2,0,0]);gr.castShadow=false;
 const hs=rumah();hs.scale.setScalar(.7);hs.position.set(.3,0,-3.6);g.add(hs);add(g,rb(1.1,.04,5,.02),'#f3dcb0',[1.1,0,-1.1],[0,-.06,0]);
 const hand=G();
 const isi=p=>{hand.removeFromParent();if(p.o){p.o.g.removeFromParent();buang(p.o.g)}p.o=orang(p.r,p.t);Object.assign(p,{b:p.o.b,h:p.o.h,L:p.o.L,R:p.o.R});p.g.add(p.o.g);p.o.g.traverse(q=>q.userData.p=p);if(bawa)bawa.R.add(hand)};
 let bawa=null;const P=mem.map(x=>{const p={id:x.id,r:x.r,t:{...x.t},g:G()};g.add(p.g);isi(p);return p});
 // orang dewasa di belakang, anak di sela-sela depan
 const bl=['S','O','I'].flatMap(r=>P.filter(p=>p.r===r)),dp=['A','L','B'].flatMap(r=>P.filter(p=>p.r===r)),D=1.2;
 bl.forEach((p,i)=>{p.x=(i-(bl.length-1)/2)*D;p.z=-.3});dp.forEach((p,i)=>{p.x=(i-(dp.length-1)/2)*D-(bl.length&&bl.length%2===dp.length%2?D/2:0);p.z=.65});
 const xs=P.map(p=>p.x),mid=(Math.min(...xs)+Math.max(...xs))/2,W=Math.max(...xs)-Math.min(...xs);[...bl,...dp].forEach((p,i)=>{p.x-=mid;p.d=i*.24;p.n=i});
 bawa=P.find(p=>p.r==='I')||bl[0];if(bawa){const bk=G();bk.add(basket(false),basket(true));[['susu',-.55],['roti',.05],['apel',.6]].forEach(([k,x],i)=>{const q=it(k,1);q.position.set(x,-.35,0);q.rotation.z=(i-1)*-.12;bk.add(q)});bk.scale.setScalar(.34);bk.position.set(-.02,-.86,.1);bawa.R.add(hand);hand.add(bk)}
 const end=(P.length-1)*.24+1.9;
 return{g,end,w:Math.max(3.1,W+1.65),cy:1.5,bg:'#b9e0ff',P,isi,at(t){
  for(const p of P){const i=p.n,k=cl(t,p.d,p.d+1.15),e=io(k),mv=Math.sin(k*Math.PI),ph=t*13;p.g.position.set(p.x-(5.2+W/2)*(1-e),0,p.z);
   const j=cl(t,p.d+1.1,p.d+1.5);p.b.position.y=Math.abs(Math.sin(ph))*.13*mv+Math.sin(j*Math.PI)*.18+(p.hop!=null?Math.sin(cl(t,p.hop,p.hop+.45)*Math.PI)*.3:0);p.b.rotation.z=Math.sin(ph)*.09*mv;p.g.rotation.y=.95*mv-p.x*.1;p.b.scale.y=1+Math.sin(t*2.2+i)*.012;
   p.L.rotation.set(Math.sin(ph)*.7*mv,0,-.35);p.R.rotation.set(p===bawa?0:-Math.sin(ph)*.7*mv,0,p===bawa?.62:.35);p.h.rotation.set(0,Math.sin(t*.8+i)*.12,Math.sin(t*1.3+i*1.7)*.05);
   const w=cl(t,end-.9+i*.05,end-.55+i*.05);if(p===bl[0]&&p!==bawa)p.L.rotation.z-=w*(2+Math.sin(t*7)*.2);else if(p.r==='A'||p.r==='L')p.R.rotation.z+=w*(2.1+Math.sin(t*9+i)*.3)}
  hand.rotation.z=-.62}}}

function rak(){
 const g=G(),W=3.7,ys=[0,1.45,2.9];floor(g);
 for(const x of[-W/2,W/2])add(g,rb(.16,4.3,1,.06),'#f08a4b',[x,2.15,0]);add(g,rb(W,4.2,.08,.03),'#ffe3c2',[0,2.12,-.46]);
 for(const y of[...ys,4.3])add(g,rb(W+.1,.16,1.04,.06),'#e5733a',[0,y+.08,.01]);
 const N=[['beras','minyak','kopi','apel'],['susu','telur','roti','teh'],['sampo','popok','tisu','boneka']],A=[];
 N.forEach((r,j)=>r.forEach((k,i)=>{const q=it(k,.84);const n=j*4+[2,0,3,1][i];q.x=(i-1.5)*.88;q.y=ys[j]+.16;q.d=.25+n*.17;q.r=(i%2?1:-1)*(1.1+i*.3);g.add(q);A.push(q)}));
 return{g,end:3.5,w:4.5,cy:2.2,bg:'#ffc8a2',h:'Rak penuh lagi!',s:'Belanja bulan ini selesai.',at(t,cam){
  for(const q of A){const k=cl(t,q.d,q.d+.85),b=bounce(k);q.visible=k>0;q.position.set(q.x,q.y+(1-b)*4.6,.02+(1-cl(k,.32,.365))*1.2);q.rotation.z=q.r*(1-out(cl(k,0,.55)))*1.4;const sq=k>.34&&k<.5?Math.sin((k-.34)/.16*Math.PI)*.14:0;const hp=q.hop!=null?cl(t,q.hop,q.hop+.6):1;q.position.y+=Math.sin(hp*Math.PI)*.3;q.rotation.y=-.3+(hp<1?io(hp)*Math.PI*2:0);q.scale.set(1+sq,1-sq,1+sq)}
  g.rotation.y=Math.sin(t*.6)*.07},A}}


/* ---------- Pemutar ---------- */
// wadah: elemen berisi .aj (judul). Mengembalikan kendali, atau melempar galat bila HP tidak mendukung 3D.
export function putar(wadah,jenis,mem,opsi={}){
 const rd=new T.WebGLRenderer({antialias:true,alpha:true});wadah.prepend(rd.domElement);rd.setPixelRatio(Math.min(devicePixelRatio,2));rd.toneMapping=T.NeutralToneMapping;rd.shadowMap.enabled=true;rd.shadowMap.type=T.PCFSoftShadowMap;
 const sc=new T.Scene,cam=new T.PerspectiveCamera(26,1,.1,100),pm=new T.PMREMGenerator(rd);sc.environment=pm.fromScene(new RoomEnvironment,.04).texture;sc.environmentIntensity=.6;pm.dispose();
 const L=new T.DirectionalLight(0xfff4e0,2.2);L.position.set(-4,8,8);L.castShadow=true;L.shadow.mapSize.set(1024,1024);Object.assign(L.shadow.camera,{left:-6,right:6,top:6,bottom:-3,near:1,far:25});L.shadow.radius=5;L.shadow.normalBias=.04;sc.add(L);
 const c=jenis==='rak'?rak():keluarga(mem);sc.add(c.g);let bingkai=0,awalan=0,t=opsi.mulai==='akhir'?c.end:opsi.mulai==='singkat'?c.end-.9:0,lalu=0,usai=false,hidup=true;
 const ukur=()=>{const w=wadah.clientWidth,h=wadah.clientHeight;if(!w||!h)return;rd.setSize(w,h,false);cam.aspect=w/h;const top=(wadah.querySelector('.aj')?.offsetHeight||90)+6,bot=opsi.bawah?.()||104,free=Math.max(160,h-top-bot),tan=Math.tan(cam.fov*Math.PI/360),d=Math.max(c.w/2/tan/cam.aspect,(c.cy*2+.5)/2/tan*h/free),y=c.cy+(top+free/2-h/2)/h*2*d*tan;cam.position.set(0,y+d*.12,d);cam.lookAt(0,y,0);cam.updateProjectionMatrix()};
 const gambar=()=>{c.at(t);rd.render(sc,cam);if(!usai&&t>=c.end){usai=true;opsi.selesai?.()}};
 const ro=new ResizeObserver(()=>{ukur();if(hidup)gambar()});ro.observe(wadah);ukur();rd.compile(sc,cam);gambar();
 rd.setAnimationLoop(n=>{if(document.hidden){lalu=n;return}t+=lalu?Math.min(.05,(n-lalu)/1000):0;lalu=n;gambar();
  // melapor bila gerakannya tersendat di HP ini
  if(opsi.lambat&&awalan>=0){if(!awalan)awalan=n+400;else if(n>awalan){bingkai++;if(n-awalan>1800){if(bingkai/((n-awalan)/1000)<18)opsi.lambat();awalan=-1}}}});
 return{latar:c.bg,
  tokoh(x,y){const r=wadah.getBoundingClientRect(),q=new T.Raycaster;q.setFromCamera(new T.Vector2((x-r.left)/r.width*2-1,1-(y-r.top)/r.height*2),cam);const o=q.intersectObject(c.g,true).find(o=>o.object.userData.p)?.object.userData.p;if(o)o.hop=t;return o?.id},
  gaya(id,x){const p=c.P?.find(p=>p.id===id);if(p){p.t={...x};c.isi(p);p.hop=t;gambar()}},
  // gambar kecil untuk deretan pilihan, dirender dengan mesin yang sama
  contoh(id,daftar,lebar){const p=c.P?.find(p=>p.id===id);if(!p)return[];const S=144,s2=new T.Scene,l=new T.DirectionalLight(0xfff4e0,2.2),k=new T.PerspectiveCamera(26,1,.1,20),y=lebar?1.4:1.68,d=(lebar?2.15:1.5)/2/Math.tan(13*Math.PI/180);
   s2.environment=sc.environment;s2.environmentIntensity=.6;l.position.set(-3,5,7);s2.add(l);k.position.set(.35*d*.4,y+.25,d);k.lookAt(0,y,0);const pr=rd.getPixelRatio();rd.setPixelRatio(1);rd.setSize(S,S,false);
   const hasil=daftar.map(x=>{const o=orang(p.r,x);o.g.scale.setScalar(1);s2.add(o.g);rd.render(s2,k);const v=document.createElement('canvas');v.width=v.height=S;v.getContext('2d').drawImage(rd.domElement,0,0);o.g.removeFromParent();buang(o.g);return v});
   rd.setPixelRatio(pr);ukur();gambar();return hasil},
  tutup(){hidup=false;rd.setAnimationLoop(null);ro.disconnect();buang(c.g);rd.dispose();rd.forceContextLoss();rd.domElement.remove()}}}
