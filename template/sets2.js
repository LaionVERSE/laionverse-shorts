// ===== cenários novos: escola, hospital, cozinha, supermercado, parque =====
const room=(X,wallCol,floorTex,W_=12,D_=9,Hh=4.2,o={})=>{const wt=o.wallT||paint({color:wallCol});add(new THREE.PlaneGeometry(W_,Hh),wt,[X,Hh/2,-3.6],[0,0,0],false);add(new THREE.PlaneGeometry(D_,Hh),wt,[X-W_/2,Hh/2,-3.6+D_/2],[0,Math.PI/2,0],false);add(new THREE.PlaneGeometry(D_,Hh),wt,[X+W_/2,Hh/2,-3.6+D_/2],[0,-Math.PI/2,0],false);
 add(new THREE.PlaneGeometry(W_,D_),paint({map:floorTex}),[X,0,-3.6+D_/2],[-Math.PI/2,0,0],false).name='piso';add(new THREE.PlaneGeometry(W_,D_),paint({color:o.ceil||'#fbf6ee'}),[X,Hh,-3.6+D_/2],[Math.PI/2,0,0],false);
 box(W_,.14,.04,PM(o.trim||'#ffffff'),[X,.07,-3.58])};
const tiles=(c1,c2,n=8,line_='#00000022')=>{const t=tex(512,512,(g,w,h)=>{const s=w/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){g.fillStyle=(i+j)%2?c1:c2;g.fillRect(i*s,j*s,s,s)}g.strokeStyle=line_;g.lineWidth=3;for(let i=0;i<=n;i++){g.beginPath();g.moveTo(i*s,0);g.lineTo(i*s,h);g.stroke();g.beginPath();g.moveTo(0,i*s);g.lineTo(w,i*s);g.stroke()}});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,2.2);return t};
const woodF=()=>{const t=tex(512,512,(g,w,h)=>{g.fillStyle='#c8945c';g.fillRect(0,0,w,h);brush(g,w,h,'#d4a46c',200,40,.25);for(let i=0;i<=8;i++)line(g,0,i*64,w,i*64,4,'#8a5a32')});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(4,3);return t};
const winSky=(x,y,z,w=1.6,h=1.3)=>{for(const [dx,dy,ww,hh] of[[0,h/2,w+.12,.08],[0,-h/2,w+.12,.08],[-w/2,0,.08,h],[w/2,0,.08,h],[0,0,.05,h],[0,0,w,.05]])box(ww,hh,.08,PM('#ffffff'),[x+dx,y+dy,z+.02]);add(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color('#a8dcff').multiplyScalar(1.15),toneMapped:false}),[x,y,z],[0,0,0],false)};
const signTex=(txt,bg,fg='#fff',w=512,h=160,font='400 96px Anton')=>tex(w,h,(g,W,H)=>{g.fillStyle=bg;g.fillRect(0,0,W,H);g.fillStyle=fg;g.font=font;g.textAlign='center';g.textBaseline='middle';g.fillText(txt,W/2,H/2+4)});
// ---------- ESCOLA (EX2=7000) ----------
const EX2=7000;
room(EX2,'#cfe8c8',woodF(),12,9,4.2,{trim:'#8a5a32'});
const [lsc,lsx,lsT]=canvasTex(1024,512);let lscur='';
const lousa=(lines)=>{const k=lines.join('|');if(k===lscur)return;lscur=k;const g=lsx;g.fillStyle='#2a5a3a';g.fillRect(0,0,1024,512);brush(g,1024,512,'rgba(255,255,255,.05)',120,40,.3);g.fillStyle='#f4f4ec';g.textAlign='center';g.textBaseline='middle';lines.forEach((l,i)=>{g.font=i?'400 74px Anton':'400 96px Anton';g.fillText(l,512,110+i*120)});lsT.needsUpdate=true};lousa(['AULA DE HOJE','VIRALIZAR 101']);
{box(4.2,2.1,.08,PM('#8a5a32'),[EX2,2.25,-3.55]);add(new THREE.PlaneGeometry(4.0,1.9),new THREE.MeshBasicMaterial({map:lsT,toneMapped:false,color:new THREE.Color(.9,.9,.9)}),[EX2,2.25,-3.5],[0,0,0],false);box(4.0,.06,.14,PM('#8a5a32'),[EX2,1.2,-3.45]);
 for(let i=0;i<3;i++)P3(scene,_B,PM(['#ffffff','#ffd24a','#ff8ab8'][i]),[EX2-1.2+i*.12,1.25,-3.43],[.08,.02,.02]);
 const abc=tex(1024,96,(g,w,h)=>{const L='ABCDEFGHIJKLMNOPQRSTUVWXYZ';for(let i=0;i<26;i++){g.fillStyle=['#e84a5f','#ffd24a','#2a9df4','#43d17a'][i%4];g.fillRect(i*w/26,0,w/26-4,h);g.fillStyle='#fff';g.font='400 64px Anton';g.textAlign='center';g.fillText(L[i],i*w/26+w/52,h*.72)}});add(new THREE.PlaneGeometry(9,.32),new THREE.MeshBasicMaterial({map:abc,toneMapped:false,color:new THREE.Color(.9,.9,.9)}),[EX2,3.7,-3.55],[0,0,0],false);
 winSky(EX2-4.6,2.4,-3.56);winSky(EX2+4.6,2.4,-3.56);
 // teacher desk + globe + apple
 nm(box(1.6,.08,.7,PM('#a86a3a'),[EX2+2.6,.78,-2.4],.02),'mesa professor');box(1.5,.7,.6,PM('#8a5030'),[EX2+2.6,.39,-2.4],.02);
 const gl=add(new THREE.SphereGeometry(.16,24,16),new THREE.MeshStandardMaterial({map:typeof earthT!=='undefined'?earthT:null,color:'#4a8ad8'}),[EX2+2.2,1.08,-2.4]);cyl(.015,.015,.22,PM('#d8b050'),[EX2+2.2,.9,-2.4],8);P3(scene,_S,PM('#e84a5f'),[EX2+3.0,.86,-2.3],[.07,.07,.07]);
 // student desks
 for(let r=0;r<2;r++)for(let c=0;c<3;c++){const x=EX2-2.4+c*2.2,z=-.6+r*1.6;nm(box(.9,.06,.6,PM('#d8a868'),[x,.72,z],.02),'carteira');for(const [dx,dz] of[[-.38,-.24],[.38,-.24],[-.38,.24],[.38,.24]])box(.04,.7,.04,PM('#6a6a7a'),[x+dx,.35,z+dz]);
  nm(box(.48,.05,.45,PM(['#2a9df4','#e84a5f','#43d17a'][c]),[x,.44,z+.55],.02),'cadeira escola');box(.48,.45,.04,PM(['#2a9df4','#e84a5f','#43d17a'][c]),[x,.68,z+.78],.02);for(const [dx,dz] of[[-.2,.36],[.2,.36],[-.2,.74],[.2,.74]])box(.03,.42,.03,PM('#6a6a7a'),[x+dx,.21,z+dz]);
  P3(scene,_B,PM(['#ffffff','#ffe8a0','#c8e8ff'][(r+c)%3]),[x-.1,.76,z],[.3,.01,.22],[0,.2,0])}
 // clock + backpack
 cyl(.28,.28,.05,PM('#ffffff'),[EX2+3.6,3.1,-3.55],24).rotation.x=Math.PI/2;P3(scene,_B,PM('#2a2a3a'),[EX2+3.6,3.13,-3.5],[.02,.2,.01]);
 P3(scene,_B,PM('#c86aff'),[EX2-3.9,.25,-1.0],[.35,.5,.22]);
}
function escola(){scene.fog.color.set('#e8f4e0');scene.fog.density=.01;scene.background.set('#e8f4e0');HEMI.color.set('#ffffff');HEMI.groundColor.set('#a8885a');HEMI.intensity=1.15;sun.color.set('#fff4e0');sun.intensity=1.6;shadowBox(EX2,0,-1,8,40);sun.position.set(EX2-3,9,7)}
// ---------- HOSPITAL (HX2=7700) ----------
const HX2=7700;
room(HX2,'#dff0fa',tiles('#eef4f8','#dde8f0',8),12,9,4.2,{trim:'#7ab0d8'});
const [ecg,ecx,ecT]=canvasTex(512,320);
const monitor=t=>{const g=ecx;g.fillStyle='#0a1a14';g.fillRect(0,0,512,320);g.strokeStyle='#43f08a';g.lineWidth=6;g.beginPath();for(let x=0;x<512;x+=4){const u=(x/512*3+t*1.2)%1;let y=180;if(u>.45&&u<.5)y=180-120*Math.sin((u-.45)/.05*Math.PI);else if(u>.5&&u<.54)y=180+40*Math.sin((u-.5)/.04*Math.PI);x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();g.fillStyle='#43f08a';g.font='400 64px Anton';g.fillText('72',400,80);ecT.needsUpdate=true};monitor(0);
{// bed
 const B=grpAt(HX2-.8,0,-2.2);P3(B,_B,PM('#c8d0d8',{metalness:.4}),[0,.45,0],[2.1,.12,1.0]);P3(B,_B,PM('#ffffff'),[0,.58,0],[2.0,.16,.95]);P3(B,_B,PM('#7ab8e8'),[.25,.68,0],[1.45,.06,.97]);P3(B,_B,PM('#ffffff'),[-.78,.72,0],[.4,.12,.6]);
 P3(B,_B,PM('#a8b0b8',{metalness:.4}),[-1.05,.75,0],[.06,.7,1.0]);for(const [x,z] of[[-.95,-.42],[.95,-.42],[-.95,.42],[.95,.42]])P3(B,_C,PM('#8a9098',{metalness:.4}),[x,.2,z],[.03,.4,.03]);nm(B,'cama hospital');
 // IV stand
 cyl(.02,.02,1.9,PM('#b8c0c8',{metalness:.5}),[HX2+.6,.95,-2.6],8).name='soro';P3(scene,_B,new THREE.MeshStandardMaterial({color:'#e8f4ff',transparent:true,opacity:.7}),[HX2+.6,1.7,-2.6],[.16,.24,.06]);cyl(.25,.25,.03,PM('#8a9098'),[HX2+.6,.02,-2.6],16);
 // monitor
 box(.8,.55,.12,PM('#2a2a34'),[HX2+1.4,1.75,-3.45],.03);add(new THREE.PlaneGeometry(.7,.44),new THREE.MeshBasicMaterial({map:ecT,toneMapped:false}),[HX2+1.4,1.75,-3.38],[0,0,0],false);
 // curtain + cabinet + cross sign
 for(let i=0;i<7;i++)box(.3,2.6,.04,PM(i%2?'#9ad0f0':'#aedaf4'),[HX2-3.4+i*.28,1.6,-1.8+Math.sin(i)*.08]);
 nm(box(.9,1.0,.5,PM('#ffffff'),[HX2+3.4,.5,-3.2],.03),'armario');box(.02,.3,.02,PM('#8a9098'),[HX2+3.4,.7,-2.94]);
 const cr=tex(256,256,(g,w,h)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,h);g.fillStyle='#e8202a';g.fillRect(96,40,64,176);g.fillRect(40,96,176,64)});add(new THREE.PlaneGeometry(.6,.6),new THREE.MeshBasicMaterial({map:cr,toneMapped:false}),[HX2+2.6,2.9,-3.55],[0,0,0],false);
 winSky(HX2-2.0,2.5,-3.56);}
function hospital(){scene.fog.color.set('#e8f4fa');scene.fog.density=.01;scene.background.set('#e8f4fa');HEMI.color.set('#ffffff');HEMI.groundColor.set('#a8c0d0');HEMI.intensity=1.2;sun.color.set('#f4fbff');sun.intensity=1.5;shadowBox(HX2,0,-1,8,40);sun.position.set(HX2-3,9,7)}
// ---------- COZINHA (KX2=8400) ----------
const KX2=8400;
{const wt=tex(512,512,(g,w,h)=>{g.fillStyle='#fff6e8';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=64)for(let x=0;x<w;x+=64){g.fillStyle=((x+y)/64)%4===0?'#8ac8e8':'#ffffff';g.fillRect(x+3,y+3,58,58)}});wt.wrapS=wt.wrapT=THREE.RepeatWrapping;wt.repeat.set(6,2);
 room(KX2,'#fff6e8',tiles('#f4d8a8','#e8c890',8),12,9,4.2,{wallT:paint({map:wt}),trim:'#c86a3a'});
 // counters along back wall
 for(let i=0;i<5;i++){const x=KX2-3+i*1.2;nm(box(1.18,.86,.62,PM('#3a8a6a'),[x,.43,-3.25],.02),'balcao');box(.04,.25,.02,PM('#e8d8b8'),[x+.3,.6,-2.93])}
 nm(box(6.1,.06,.68,PM('#f4f0e8'),[KX2-.6,.89,-3.24]),'pia tampo');
 // stove + pans
 nm(box(.9,.9,.66,PM('#e8e8f0',{metalness:.3}),[KX2+3.1,.45,-3.24],.03),'fogao');for(const [dx,dz] of[[-.2,-.15],[.2,-.15],[-.2,.15],[.2,.15]])cyl(.12,.12,.02,PM('#2a2a30'),[KX2+3.1+dx,.91,-3.24+dz],16);
 const pan=cyl(.18,.16,.14,PM('#c8c8d0',{metalness:.6}),[KX2+2.9,1.0,-3.38],20);pan.name='panela';cyl(.16,.14,.1,PM('#e84a5f'),[KX2+3.3,.98,-3.1],20).name='panela';
 // upper cabinets + shelves with jars
 for(let i=0;i<4;i++)box(1.1,.7,.36,PM('#ffffff'),[KX2-2.6+i*1.2,2.5,-3.4],.03);
 for(let i=0;i<6;i++)cyl(.08,.08,.2,new THREE.MeshStandardMaterial({color:['#ffd24a','#e84a5f','#43d17a','#ff8a2a','#c87aff','#2a9df4'][i],transparent:true,opacity:.85}),[KX2-2.9+i*.25,1.02,-3.35],12);
 // table + chairs + fruit bowl + hanging lamp
 nm(box(1.6,.07,1.0,PM('#d8a868'),[KX2-.3,.8,-.9],.02),'mesa cozinha');for(const [dx,dz] of[[-.7,-.42],[.7,-.42],[-.7,.42],[.7,.42]])box(.06,.78,.06,PM('#8a5030'),[KX2-.3+dx,.39,-.9+dz]);
 cyl(.22,.14,.1,PM('#ffffff'),[KX2-.3,.89,-.9],18);['#e84a5f','#ffd24a','#43d17a','#ff8a2a'].forEach((c,i)=>P3(scene,_S,PM(c),[KX2-.38+i*.06,.98,-.9+(i%2)*.06],[.07,.07,.07]));
 cyl(.01,.01,1.4,PM('#2a2a30'),[KX2-.3,3.5,-.9],6);add(new THREE.ConeGeometry(.3,.25,20,1,true),new THREE.MeshStandardMaterial({color:'#e84a5f',emissive:'#ffb060',emissiveIntensity:.4,side:THREE.DoubleSide}),[KX2-.3,2.7,-.9]);
 const pl=new THREE.PointLight('#ffd890',1.6,5,1.5);pl.position.set(KX2-.3,2.5,-.9);scene.add(pl);
 winSky(KX2+.0,2.5,-3.56,1.4,1.0);}
function cozinha(){scene.fog.color.set('#fff2e0');scene.fog.density=.01;scene.background.set('#fff2e0');HEMI.color.set('#fff8ee');HEMI.groundColor.set('#b88a5a');HEMI.intensity=1.15;sun.color.set('#fff0d8');sun.intensity=1.55;shadowBox(KX2,0,-1,8,40);sun.position.set(KX2-3,9,7)}
// ---------- SUPERMERCADO (MX2=9100) ----------
const MX2=9100;
room(MX2,'#f4f0e8',tiles('#f8f8f8','#e8e8ec',6),14,12,4.6,{trim:'#e8202a',ceil:'#f8f8f8'});
{let s=9;const r=()=>((s=(s*16807)%2147483647)/2147483647);const PC=['#e84a5f','#ffd24a','#2a9df4','#43d17a','#ff8a2a','#c87aff','#ffffff'];
 const shelf=(x,z,len)=>{const g=grpAt(x,0,z);P3(g,_B,PM('#d8dce4',{metalness:.3}),[0,1.0,0],[len,2.0,.08]);for(let k=0;k<4;k++){P3(g,_B,PM('#c8ccd4',{metalness:.3}),[0,.2+k*.5,.22],[len,.04,.45]);
   for(let i=0;i<Math.floor(len/.18);i++){const hh=.16+r()*.22;const c=PC[Math.floor(r()*PC.length)];P3(g,r()<.3?_C:_B,PM(c),[-len/2+.1+i*.18,.22+k*.5+hh/2,.22+r()*.06],[.14,hh,.14])}
   P3(g,_B,PM('#ffd24a'),[0,.17+k*.5,.45],[len,.05,.01])}nm(g,'prateleira');return g};
 shelf(MX2-3.2,-2.0,3.6);shelf(MX2+3.2,-2.0,3.6);shelf(MX2,-3.3,5.0);
 const sig=(txt,x,y,z,bg)=>add(new THREE.PlaneGeometry(1.8,.5),new THREE.MeshBasicMaterial({map:signTex(txt,bg),toneMapped:false}),[x,y,z],[0,0,0],false);
 sig('OFERTA!',MX2-3.2,2.5,-1.9,'#e8202a');sig('DOCES',MX2+3.2,2.5,-1.9,'#c87aff');sig('MERCADO DO LAION',MX2,3.8,-3.5,'#2a8a3a');
 for(let i=0;i<4;i++)box(2.4,.06,.3,new THREE.MeshStandardMaterial({color:'#ffffff',emissive:'#ffffff',emissiveIntensity:.6}),[MX2-3.6+i*2.4,4.5,-1+((i%2)*1.5)]);
 // cart
 const C=grpAt(MX2+1.2,0,-.4);C.rotation.y=-.5;const wm=PM('#b8c0c8',{metalness:.6});for(let i=0;i<6;i++)P3(C,_B,wm,[-.35+i*.14,.75,0],[.015,.4,.5]);P3(C,_B,wm,[0,.55,0],[.8,.02,.5]);P3(C,_B,wm,[0,.95,-.25],[.8,.02,.02]);P3(C,_C,PM('#e8202a'),[-.48,1.0,0],[.025,.6,.025],[Math.PI/2,0,0]);
 for(const [x,z] of[[-.32,-.2],[.32,-.2],[-.32,.2],[.32,.2]])P3(C,_C,PM('#2a2a30'),[x,.06,z],[.06,.03,.06],[0,0,Math.PI/2]);['#ffd24a','#43d17a','#e84a5f'].forEach((c,i)=>P3(C,_B,PM(c),[-.2+i*.2,.68,0],[.16,.2,.16]));nm(C,'carrinho');
 // checkout
 nm(box(1.8,.9,.6,PM('#2a2a34'),[MX2-1.8,.45,.6],.03),'caixa');box(1.8,.04,.6,PM('#c8ccd4',{metalness:.4}),[MX2-1.8,.92,.6]);box(.5,.35,.06,PM('#1a1a22'),[MX2-1.3,1.15,.4],.02);}
function mercado(){scene.fog.color.set('#f4f4f4');scene.fog.density=.008;scene.background.set('#f4f4f4');HEMI.color.set('#ffffff');HEMI.groundColor.set('#c8c8d0');HEMI.intensity=1.25;sun.color.set('#ffffff');sun.intensity=1.45;shadowBox(MX2,0,-1,9,40);sun.position.set(MX2-3,10,7)}
// ---------- PARQUE (PX2=9900) ----------
const PX2=9900;
{const gt=tex(512,512,(g,w,h)=>{g.fillStyle='#6ac05a';g.fillRect(0,0,w,h);brush(g,w,h,'#7ad06a',300,30,.35);brush(g,w,h,'#5aae4a',200,26,.3)});gt.wrapS=gt.wrapT=THREE.RepeatWrapping;gt.repeat.set(10,10);
 add(new THREE.PlaneGeometry(80,60),paint({map:gt}),[PX2,0,-10],[-Math.PI/2,0,0],false).name='grama';
 const pt=tex(512,128,(g,w,h)=>{g.fillStyle='#e4cc98';g.fillRect(0,0,w,h);brush(g,w,h,'#d8be88',160,24,.3)});pt.wrapS=THREE.RepeatWrapping;pt.repeat.set(8,1);
 add(new THREE.PlaneGeometry(40,2.4),paint({map:pt}),[PX2,.01,-1.2],[-Math.PI/2,0,0],false).name='caminho';
 const sky=new THREE.Mesh(new THREE.SphereGeometry(200,24,16),new THREE.MeshBasicMaterial({color:'#8ad0ff',side:THREE.BackSide,fog:false}));sky.position.set(PX2,0,0);scene.add(sky);
 let s=5;const r=()=>((s=(s*16807)%2147483647)/2147483647);
 for(let i=0;i<16;i++){const x=PX2-14+r()*28,z=-4-r()*14;if(Math.abs(x-PX2)<2.5&&z>-6)continue;const g=grpAt(x,0,z);const sc=.8+r()*.7;P3(g,_C,PM('#7a4a28'),[0,.9*sc,0],[.12*sc,1.8*sc,.12*sc]);for(let k=0;k<5;k++)P3(g,_S,PM(['#43a860','#3a9a50','#52b86a'][k%3]),[Math.cos(k*1.3)*.5*sc,2.1*sc+(k%2)*.35*sc,Math.sin(k*1.3)*.4*sc],[.7*sc,.6*sc,.7*sc]);nm(g,'arvore parque')}
 // fountain
 const F=grpAt(PX2+2.8,0,-4.2);P3(F,_C,PM('#c8c0b0'),[0,.25,0],[1.3,.5,1.3]);P3(F,_C,new THREE.MeshStandardMaterial({color:'#7ac8f0',transparent:true,opacity:.85,roughness:.1}),[0,.49,0],[1.18,.02,1.18]);P3(F,_C,PM('#c8c0b0'),[0,.85,0],[.12,.7,.12]);P3(F,_C,PM('#c8c0b0'),[0,1.2,0],[.5,.08,.5]);nm(F,'fonte');
 // benches, lamps, flowers, bushes
 for(const x of[-3.2,1.0]){const b=grpAt(PX2+x,0,-2.9);P3(b,_B,PM('#c0784a'),[0,.42,0],[1.4,.06,.4]);P3(b,_B,PM('#c0784a'),[0,.7,-.18],[1.4,.4,.05]);for(const xx of[-.6,.6])P3(b,_B,PM('#2a2a3a'),[xx,.2,0],[.06,.4,.36]);nm(b,'banco parque')}
 for(const x of[-5,4.8])cyl(.05,.07,3,PM('#2a2a3a'),[PX2+x,1.5,-2.7],10).name='poste parque';
 for(let i=0;i<30;i++){const x=PX2-6+r()*12,z=-5.2-r()*1.2;P3(scene,_S,PM(['#ff6a8a','#ffd24a','#ffffff','#c87aff'][i%4]),[x,.12,z],[.08,.08,.08]);P3(scene,_C,PM('#3a9a50'),[x,.05,z],[.01,.1,.01])}
 for(let i=0;i<6;i++)P3(scene,_S,PM('#3aa860'),[PX2-6+i*2.3,.35,-6.6],[.6,.45,.5]);}
function parque(){scene.fog.color.set('#d8ecff');scene.fog.density=.01;scene.background.set('#8ad0ff');HEMI.color.set('#f4fbff');HEMI.groundColor.set('#6a9a5a');HEMI.intensity=1.2;sun.color.set('#fff4dc');sun.intensity=1.8;shadowBox(PX2,0,-2,9,50);sun.position.set(PX2-4,10,8)}
