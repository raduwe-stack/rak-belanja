// Rak Belanja v1.0.0 - animasi 3D: keluarga dan rak terisi
import{T,m,G,add,rb,cy,lat,warp,H,basket}from'./bentuk.js';
import{RoomEnvironment}from'./three/RoomEnvironment.js';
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
const KULIT=['#f2c39b','#d99a6c','#a86b43','#fbdcc0'],BAJU=['','#d63a80','#2467c9','#2f9e62','#e5432d','#7a48d8','#ffffff'];
function orang(o){const g=G(),b=G();g.add(b);const S=(p,r,c,q,s,rt)=>add(p,new T.SphereGeometry(r,32,24),c,q,rt||[0,0,0],s||[1,1,1]);
 const sk=m(o.skin,{roughness:.6,clearcoat:.15}),tp=m(o.top);
 if(!o.dress)for(const x of[-.17,.17]){add(b,new T.CapsuleGeometry(.14,.3,8,20),o.pants||tp,[x,.36,0])}
 for(const x of[-.17,.17])S(b,.17,o.shoe||'#431533',[x,.1,.07],[1,.7,1.4]);
 add(b,lat(o.dress?[[0,.16],[.5,.16],[.5,.22],[.4,.7],[.3,1.1],[.2,1.28],[0,1.3]]:[[0,.42],[.34,.42],[.38,.5],[.36,.8],[.3,1.1],[.2,1.28],[0,1.3]]),tp);
 const arm=s=>{const p=G();p.position.set(s*.3,1.13,0);b.add(p);add(p,new T.CapsuleGeometry(.1,.36,8,20),tp,[0,-.22,0]);S(p,.115,sk,[0,-.5,0]);p.rotation.z=s*.35;return p};const L=arm(-1),R=arm(1);
 const h=G();h.position.y=1.66;b.add(h);S(h,.48,sk,[0,0,0],[1,.95,.95]);
 for(const x of[-.17,.17]){S(h,.058,'#2a1420',[x,.02,.45],[1,1.25,.5]);S(h,.018,'#ffffff',[x+.02,.05,.482]);S(h,.075,'#f58a86',[x*1.65,-.11,.385],[1,.65,.4])}
 add(h,new T.TorusGeometry(.1,.02,10,24,Math.PI),'#9c2f3a',[0,-.1,.455],[.1,0,Math.PI]);S(h,.045,sk,[0,-.04,.475]);
 const looks=[];const look=f=>{const q=G();f(q);h.add(q);looks.push(q)};
 const cap=(q,c,th=1.32,tl=-.42,r=.515)=>add(q,new T.SphereGeometry(r,40,28,0,Math.PI*2,0,th),c,[0,.01,-.01],[tl,0,0]);
 const hijab=(q,c)=>{add(q,new T.SphereGeometry(.555,48,36,0,Math.PI*2,.78,Math.PI-.78),c,[0,.02,-.03],[Math.PI/2-.06,0,0]);add(q,new T.TorusGeometry(.395,.045,12,48),c,[0,0,.36],[-.06,0,0]);add(q,lat([[.36,-.3],[.44,-.42],[.52,-.62],[.5,-.68],[0,-.6]]),c,[0,-.02,.0],[0,0,0],[1,1,.85])};
 o.looks({look,cap,hijab,S,add:(q,...a)=>add(q,...a)});looks.forEach((q,i)=>q.visible=!i);
 g.scale.setScalar(o.k);return{g,b,h,L,R,looks,sk,tp}}

// Bentuk tiap anggota rumah: tinggi, warna bawaan, dan tiga gaya rambut
const IBU={k:1.08,top:'#d63a80',dress:1,looks({look,cap,hijab,S,add}){look(q=>hijab(q,'#8a5cf0'));look(q=>{cap(q,'#3a1c12');S(q,.3,'#3a1c12',[0,-.12,-.32],[1.45,1.5,.75])});look(q=>{cap(q,'#5a2d1a');S(q,.2,'#5a2d1a',[0,.56,-.16])})}},AYAH={k:1.2,top:'#2467c9',pants:'#23304f',looks({look,cap,S,add}){const gl=q=>{for(const x of[-.17,.17])add(q,new T.TorusGeometry(.115,.02,10,32),'#23304f',[x,.02,.47]);add(q,rb(.1,.025,.025,.01),'#23304f',[0,.03,.49])};look(q=>{cap(q,'#22130d',1.15,-.35);gl(q)});look(q=>{add(q,cy(.4,.45,.3),'#22130d',[0,.4,-.03])});look(q=>{cap(q,'#22130d',1.15,-.35);add(q,new T.SphereGeometry(.16,24,16),'#22130d',[0,-.3,.4],[0,0,0],[1.2,.6,.5])})}},ANAK={k:.82,top:'#ffb81c',pants:'#e5432d',looks({look,cap,S,add}){look(q=>{cap(q,'#3a1c12',1.2,-.3);add(q,cy(.5,.52,.14),'#e5432d',[0,.3,-.02],[-.12,0,0]);add(q,new T.SphereGeometry(.49,32,16,0,Math.PI*2,0,1.35),'#e5432d',[0,.24,-.02],[-.12,0,0]);add(q,rb(.6,.06,.4,.03),'#ffffff',[0,.28,.52],[.1,0,0])});look(q=>{cap(q,'#3a1c12');for(const x of[-1,1]){S(q,.17,'#3a1c12',[x*.52,.12,-.08]);S(q,.07,'#ff5f94',[x*.44,.14,.0])}});look(q=>cap(q,'#3a1c12',1.25,-.3))}},BAYI={k:.62,top:'#8fd6ff',shoe:'#ffffff',looks({look,S,add}){look(q=>{add(q,new T.TorusGeometry(.09,.03,10,24,4.6),'#5a2d1a',[0,.5,.06]);});look(q=>{S(q,.12,'#ff5f94',[-.13,.46,.1],[1,.8,.6]);S(q,.12,'#ff5f94',[.13,.46,.1],[1,.8,.6]);S(q,.06,'#ffffff',[0,.46,.14])})}};
const PERAN={I:IBU,S:AYAH,O:{...AYAH,k:1.1,top:'#7a48d8',looks:IBU.looks},A:ANAK,L:{...ANAK,k:.7,top:'#b5e36b',pants:'#2f7de1',looks:ANAK.looks},B:BAYI};
export const JUMLAH={gaya:3,kulit:KULIT.length,baju:BAJU.length};
function pakai(p){const[l,k,b]=p.g3;p.looks.forEach((q,i)=>q.visible=i===l%p.looks.length);p.sk.color.set(KULIT[k]||KULIT[0]);p.tp.color.set(BAJU[b]||p.asli)}

function keluarga(mem){
 const g=G(),gr=add(g,new T.CircleGeometry(40,64),m('#9ad977',{roughness:1,clearcoat:0}),[0,-.01,0],[-Math.PI/2,0,0]);gr.castShadow=false;
 const hs=rumah();hs.scale.setScalar(.7);hs.position.set(.3,0,-3.6);g.add(hs);add(g,rb(1.1,.04,5,.02),'#f3dcb0',[1.1,0,-1.1],[0,-.06,0]);
 const P=mem.map(x=>{const o=PERAN[x.r],p=orang({...o,skin:KULIT[0]});p.asli=o.top;p.id=x.id;p.r=x.r;p.g3=[...x.g];if(x.r==='A')add(p.b,rb(.5,.6,.26,.1),'#2f9e62',[0,.88,-.36]);
  if(x.r==='B'){add(p.h,new T.TorusGeometry(.07,.025,10,24),'#ffd23f',[0,-.16,.52]);add(p.h,cy(.1,.1,.04),'#ffffff',[0,-.14,.48],[Math.PI/2,0,0])}pakai(p);p.g.traverse(q=>q.userData.p=p);g.add(p.g);return p});
 // orang dewasa di belakang, anak di sela-sela depan
 const bl=['S','O','I'].flatMap(r=>P.filter(p=>p.r===r)),dp=['A','L','B'].flatMap(r=>P.filter(p=>p.r===r)),D=1.2;
 bl.forEach((p,i)=>{p.x=(i-(bl.length-1)/2)*D;p.z=-.3});dp.forEach((p,i)=>{p.x=(i-(dp.length-1)/2)*D-(bl.length&&bl.length%2===dp.length%2?D/2:0);p.z=.65});
 const xs=P.map(p=>p.x),mid=(Math.min(...xs)+Math.max(...xs))/2,W=Math.max(...xs)-Math.min(...xs);[...bl,...dp].forEach((p,i)=>{p.x-=mid;p.d=i*.24;p.n=i});
 const bawa=P.find(p=>p.r==='I')||bl[0],hand=G();if(bawa){const bk=G();bk.add(basket(false),basket(true));[['susu',-.55],['roti',.05],['apel',.6]].forEach(([k,x],i)=>{const q=it(k,1);q.position.set(x,-.35,0);q.rotation.z=(i-1)*-.12;bk.add(q)});bk.scale.setScalar(.34);bk.position.set(-.02,-.86,.1);bawa.R.add(hand);hand.add(bk)}
 const end=(P.length-1)*.24+1.9;
 return{g,end,w:Math.max(3.1,W+1.65),cy:1.5,bg:'#b9e0ff',P,at(t){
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
 const c=jenis==='rak'?rak():keluarga(mem);sc.add(c.g);let t=opsi.mulai==='akhir'?c.end:opsi.mulai==='singkat'?c.end-.9:0,lalu=0,usai=false,hidup=true;
 const ukur=()=>{const w=wadah.clientWidth,h=wadah.clientHeight;if(!w||!h)return;rd.setSize(w,h,false);cam.aspect=w/h;const top=(wadah.querySelector('.aj')?.offsetHeight||90)+6,bot=opsi.bawah||104,free=Math.max(160,h-top-bot),tan=Math.tan(cam.fov*Math.PI/360),d=Math.max(c.w/2/tan/cam.aspect,(c.cy*2+.5)/2/tan*h/free),y=c.cy+(top+free/2-h/2)/h*2*d*tan;cam.position.set(0,y+d*.12,d);cam.lookAt(0,y,0);cam.updateProjectionMatrix()};
 const gambar=()=>{c.at(t);rd.render(sc,cam);if(!usai&&t>=c.end){usai=true;opsi.selesai?.()}};
 const ro=new ResizeObserver(()=>{ukur();if(hidup)gambar()});ro.observe(wadah);ukur();rd.compile(sc,cam);gambar();
 rd.setAnimationLoop(n=>{if(document.hidden){lalu=n;return}t+=lalu?Math.min(.05,(n-lalu)/1000):0;lalu=n;gambar()});
 return{latar:c.bg,
  tokoh(x,y){const r=wadah.getBoundingClientRect(),q=new T.Raycaster;q.setFromCamera(new T.Vector2((x-r.left)/r.width*2-1,1-(y-r.top)/r.height*2),cam);const o=q.intersectObject(c.g,true).find(o=>o.object.userData.p)?.object.userData.p;if(o)o.hop=t;return o?.id},
  gaya(id,g3){const p=c.P?.find(p=>p.id===id);if(p){p.g3=[...g3];p.hop=t;pakai(p)}},
  tutup(){hidup=false;rd.setAnimationLoop(null);ro.disconnect();c.g.traverse(o=>{o.geometry?.dispose();o.material?.dispose?.()});rd.dispose();rd.forceContextLoss();rd.domElement.remove()}}}
