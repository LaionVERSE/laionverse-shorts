// ===== aviao.js — "E se ninguém tivesse inventado o avião?" =====
const lbl=(txt,w,h,bg,fg,font,rad=30,stroke='#fff')=>tex(w,h,(g,W,H)=>{g.fillStyle=bg;rr(g,6,6,W-12,H-12,rad);g.fill();if(stroke){g.lineWidth=10;g.strokeStyle=stroke;g.stroke()}g.fillStyle=fg;g.font=font;g.textAlign='center';g.textBaseline='middle';g.fillText(txt,W/2,H/2+6)});
const sign=(t,at,w,h,rot=[0,0,0],par=null)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,toneMapped:false,color:new THREE.Color(.92,.92,.92),transparent:true}));m.position.set(...at);m.rotation.set(...rot);(par||scene).add(m);return m};
// ---------- ship (long along x, bow at +x, deck at y=DECK) ----------
const DECK=4.2;
const winT=tex(1024,128,(g,w,h)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,h);for(let x=20;x<w;x+=64){g.fillStyle='#2a5a8a';rr(g,x,34,40,52,10);g.fill();g.fillStyle='rgba(255,255,255,.4)';g.fillRect(x+6,40,8,36)}});winT.wrapS=THREE.RepeatWrapping;
const hullT=tex(1024,256,(g,w,h)=>{g.fillStyle='#1e3a6a';g.fillRect(0,0,w,h);g.fillStyle='#e8202a';g.fillRect(0,h*.6,w,h*.1);g.fillStyle='#2a2a34';g.fillRect(0,h*.7,w,h*.3);g.fillStyle='#ffffff';g.fillRect(0,h*.06,w,10);for(let x=30;x<w;x+=70){g.fillStyle='#f4f4f4';g.beginPath();g.arc(x,h*.3,10,0,7);g.fill()}});hullT.wrapS=THREE.RepeatWrapping;hullT.repeat.set(1/10,1/6.4);
const mkShip=(x,z,name='LAION I')=>{const G=grpAt(x,0,z);
 const sh=new THREE.Shape();sh.moveTo(-22,-3.2);sh.lineTo(16,-3.2);sh.quadraticCurveTo(26,-2.4,30,0);sh.quadraticCurveTo(26,2.4,16,3.2);sh.lineTo(-22,3.2);sh.quadraticCurveTo(-24,0,-22,-3.2);
 const hull=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:DECK+2.2,bevelEnabled:false}),[paint({color:'#1e3a6a'}),paint({map:hullT})]);hull.rotation.x=-Math.PI/2;hull.position.y=-2.2;hull.castShadow=true;hull.receiveShadow=true;G.add(hull);
 const dt=tex(512,128,(g,w,h)=>{g.fillStyle='#c8955a';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=16){g.fillStyle='#a8753a';g.fillRect(0,y,w,2)}for(let x=0;x<w;x+=128){g.fillStyle='#a8753a';g.fillRect(x,0,2,h)}});dt.wrapS=dt.wrapT=THREE.RepeatWrapping;dt.repeat.set(1/4,1/4);
 const dk=new THREE.Mesh(new THREE.ShapeGeometry(sh),paint({map:dt}));dk.rotation.x=-Math.PI/2;dk.position.y=DECK+.01;dk.receiveShadow=true;G.add(dk);
 // railing
 const rm=PM('#ffffff');for(let i=0;i<=40;i++){const px=-21+i*1.0;if(px>16)break;for(const s of[-1,1])P3(G,_B,rm,[px,DECK+.5,s*3.1],[.06,1,.06])}for(const s of[-1,1]){P3(G,_B,rm,[-3,DECK+1.0,s*3.1],[38,.08,.08]);P3(G,_B,rm,[-3,DECK+.55,s*3.1],[38,.05,.05])}
 // superstructure
 const sup=new THREE.Mesh(new RoundedBoxGeometry(16,3.0,4.6,3,.2),paint({color:'#ffffff'}));sup.position.set(-9,DECK+1.5,0);sup.castShadow=true;G.add(sup);const s2=new THREE.Mesh(new RoundedBoxGeometry(10,2.4,4.0,3,.2),paint({color:'#ffffff'}));s2.position.set(-10,DECK+4.2,0);s2.castShadow=true;G.add(s2);
 for(const s of[-1,1]){const w1=new THREE.Mesh(new THREE.PlaneGeometry(15.4,1.0),new THREE.MeshStandardMaterial({map:winT}));winT.repeat.set(1,1);w1.position.set(-9,DECK+1.7,s*2.31);if(s<0)w1.rotation.y=Math.PI;G.add(w1);const w2=w1.clone();w2.scale.set(9.4/15.4,1,1);w2.position.set(-10,DECK+4.3,s*2.01);G.add(w2)}
 P3(G,_B,PM('#2a5a8a',{roughness:.1}),[-4.95,DECK+4.4,0],[.05,.9,3.4]);
 const fn=P3(G,_C,PM('#e8202a'),[-13,DECK+7.0,0],[1.2,3.2,1.2]);P3(G,_C,PM('#1e1e26'),[-13,DECK+8.7,0],[1.22,.4,1.22]);
 // lifebuoys + name
 for(const px of[-17,-1,8])for(const s of[-1,1])P3(G,new THREE.TorusGeometry(.35,.12,8,18),PM('#ff6a1a'),[px,DECK+.75,s*3.16]);
 const nt=lbl(name,512,128,'rgba(0,0,0,0)','#ffffff','400 90px Anton',0,null);sign(nt,[22,1.9,3.0],6,1.5,[0,.35,0],G);
 // mast + flag line
 P3(G,_C,PM('#d8d8e0'),[10,DECK+3,0],[.08,6,.08]);P3(G,_C,PM('#d8d8e0'),[7.6,DECK+1.7,-1.75],[.05,3.4,.05]);
 scene.add(G);return G};
// ---------- open sea (OCX) ----------
const OCX=25000;let SHIP,SHIP2,BRFLAG,COPASIGN;
{const wt=tex(512,512,(g,w,h)=>{g.fillStyle='#2a7ac8';g.fillRect(0,0,w,h);brush(g,w,h,'#3a8ad8',300,40,.3);g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=4;for(let i=0;i<70;i++){const x=Math.random()*w,y=Math.random()*h;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+14,y-6,x+28,y);g.stroke()}},[1,1]);wt.wrapS=wt.wrapT=THREE.RepeatWrapping;wt.repeat.set(160,160);
 const sea=add(new THREE.PlaneGeometry(2400,2400),paint({map:wt}),[OCX,0,0],[-Math.PI/2,0,0],false);sea.name='mar2';SEA_T=wt;
 SHIP=mkShip(OCX,0);
 // Brazil flag banner + "RUMO À COPA" (only in the World Cup shot)
 const ft=tex(512,360,(g,w,h)=>{g.fillStyle='#009c3b';g.fillRect(0,0,w,h);g.fillStyle='#ffdf00';g.beginPath();g.moveTo(w/2,26);g.lineTo(w-34,h/2);g.lineTo(w/2,h-26);g.lineTo(34,h/2);g.fill();g.fillStyle='#002776';g.beginPath();g.arc(w/2,h/2,88,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=14;g.beginPath();g.arc(w/2-10,h/2+150,200,-2.05,-1.1);g.stroke()});
 BRFLAG=reg(sign(ft,[0,0,0],3.2,2.25));
 COPASIGN=reg(sign(lbl('RUMO À COPA!',1024,220,'#009c3b','#ffdf00','400 140px Anton',40,'#ffdf00'),[0,0,0],6,1.3));
 // a named wave (a moving bump next to the ship)
 WAVE=reg(new THREE.Mesh(new THREE.SphereGeometry(1,32,16,0,Math.PI*2,0,Math.PI/2),new THREE.MeshStandardMaterial({color:'#5ab8f4',roughness:.3})));WAVE.scale.set(5,2.4,2.6);scene.add(WAVE);for(const z of[-.32,.32]){const e=new THREE.Mesh(new THREE.SphereGeometry(.16,12,8),new THREE.MeshBasicMaterial({color:'#ffffff'}));e.position.set(z,.62,.86);e.scale.set(1/5*5*.5,1/2.4*5*.5,1/2.6*5*.5);WAVE.add(e);const p=new THREE.Mesh(new THREE.SphereGeometry(.08,10,8),new THREE.MeshBasicMaterial({color:'#111'}));p.position.set(z,.62,.93);p.scale.copy(e.scale);WAVE.add(p)}
 const cap=new THREE.Mesh(new THREE.TorusGeometry(.8,.35,8,24,Math.PI),PM('#ffffff'));WAVE.add(cap);cap.position.set(0,.85,0);cap.scale.set(1.2,.6,1)}
var SEA_T,WAVE;
// ---------- port (PORTX) ----------
const PORTX=27000;{SHIP2=mkShip(PORTX,-5);const ct=tex(256,256,(g,w,h)=>{g.fillStyle='#b8b4ac';g.fillRect(0,0,w,h);brush(g,w,h,'#a8a49c',200,30,.3)},[1,1]);ct.wrapS=ct.wrapT=THREE.RepeatWrapping;ct.repeat.set(30,6);
 add(new THREE.PlaneGeometry(600,600),paint({color:'#2a7ac8'}),[PORTX,0,0],[-Math.PI/2,0,0],false);box(90,1.4,24,paint({map:ct}),[PORTX,.7,12]);
 for(let i=0;i<14;i++){const c=['#e8202a','#2a9df4','#f9c80e','#43d17a','#ff8a2a'][i%5];box(6,2.6,2.4,paint({color:c}),[PORTX-30+(i%7)*6.4,1.4+2.6/2+Math.floor(i/7)*2.6,20])}
 for(const x of[-14,4])box(.4,.8,.4,PM('#2a2a34'),[PORTX+x,1.8,-.1]);
 sign(lbl('PORTO',1024,240,'#1e3a6a','#ffffff','400 170px Anton',40),[PORTX-6,6.5,24],8,1.9);for(const s of[-1,1])box(.3,5.5,.3,PM('#8a8a94'),[PORTX-6+s*3.6,3.6,23.9])}
// ---------- piggy bank ----------
const PIG=reg(new THREE.Group());{const pk=PM('#ff9ab8');const b=new THREE.Mesh(new THREE.SphereGeometry(1,24,16),pk);b.scale.set(1.15,.9,.9);PIG.add(b);P3(PIG,_C,PM('#ff7aa0'),[1.1,0,0],[.32,.2,.32],[0,0,Math.PI/2]);for(const z of[-.12,.12])P3(PIG,_S,PM('#5a2a3a'),[1.21,0,z],[.05,.07,.05]);
 for(const z of[-.45,.45]){P3(PIG,new THREE.ConeGeometry(.22,.4,8),pk,[.6,.8,z],null,[0,0,-.4]);P3(PIG,_S,PM('#1a1a22'),[.95,.35,z*.75],[.08,.1,.08])}
 for(const [x,z] of[[.6,.45],[-.6,.45],[.6,-.45],[-.6,-.45]])P3(PIG,_C,pk,[x,-.85,z],[.18,.35,.18]);P3(PIG,_B,PM('#5a2a3a'),[0,.9,0],[.5,.04,.08]);scene.add(PIG);PIG.scale.setScalar(.22)}
const COINS=[];for(let i=0;i<6;i++){const c=reg(new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.015,20),PM('#f2c230',{metalness:.7,roughness:.25})));scene.add(c);COINS.push(c)}
// ---------- caps (captain + flight attendant) ----------
const mkCap=(top,band,brim)=>{const g=new THREE.Group();P3(g,_C,PM(top),[0,.22,0],[.62,.24,.62]);P3(g,_C,PM(band),[0,.08,0],[.5,.16,.5]);const b=P3(g,new THREE.CylinderGeometry(.5,.5,.04,24,1,false,-Math.PI/2,Math.PI),PM(brim),[0,0,.08]);P3(g,_S,PM('#f2c230',{metalness:.6}),[0,.12,.5],[.08,.08,.03]);scene.add(g);return reg(g)};
const CAPT=mkCap('#ffffff','#1e1e26','#1e1e26'),CABIN=mkCap('#e8202a','#ffffff','#e8202a');
const capOn=(cap,m,nm,k=1,dy=0)=>{const F=(FM[nm]||{f:[.3,.2,.4,.3]}).f;const p=uvW(m,F[0]+F[2]/2,F[1]-F[3]*.12+dy);const H=cardH(m);cap.visible=true;cap.position.copy(p);cap.quaternion.copy(m.quaternion);cap.translateZ(H*.02);cap.rotateX(.25);cap.scale.setScalar(H*F[2]*.62*k)};
// ---------- amusement park (PKX) — generic, invented ----------
const PKX=29000;const PK={};{add(new THREE.PlaneGeometry(800,800),paint({color:'#6cbf5a'}),[PKX,0,0],[-Math.PI/2,0,0],false);add(new THREE.PlaneGeometry(14,60),paint({color:'#e8d8b8'}),[PKX,.02,0],[-Math.PI/2,0,0],false);
 // toy castle (chunky, pastel, invented)
 const wl=paint({color:'#ffe0ec'}),rf=paint({color:'#8a5ad8'});box(14,8,6,wl,[PKX,4,-30]);box(5,11,6.2,wl,[PKX,5.5,-30]);
 for(const [x,h] of[[-8,12],[8,12],[-3.5,15],[3.5,15]]){cyl(1.8,1.8,h,wl,[PKX+x,h/2,-30],20);const c=new THREE.Mesh(new THREE.ConeGeometry(2.2,4,20),rf);c.position.set(PKX+x,h+2,-30);c.castShadow=true;scene.add(c)}
 box(3,4.5,.2,PM('#8a5030'),[PKX,2.25,-26.9]);
 // ferris wheel
 PK.wheel=grpAt(PKX-16,13,-18);const rimM=PM('#2a9df4');PK.wheel.add(new THREE.Mesh(new THREE.TorusGeometry(10,.25,8,48),rimM));for(let i=0;i<12;i++){const a=i/12*Math.PI*2;const sp=P3(PK.wheel,_B,PM('#ffffff'),[Math.cos(a)*5,Math.sin(a)*5,0],[10,.12,.12],[0,0,a]);}
 PK.cabs=[];for(let i=0;i<12;i++){const c=new THREE.Mesh(new RoundedBoxGeometry(1.4,1.2,1.2,2,.2),PM(['#e84a5f','#ffd24a','#43d17a','#ff8a2a'][i%4]));scene.add(c);PK.cabs.push(c)}
 for(const s of[-1,1]){const l=box(.4,14.5,.4,PM('#d8d8e0'),[PKX-16+s*3,6.5,-18]);l.rotation.z=s*.2}
 // roller coaster: a looping tube
 const pts=[];for(let i=0;i<=80;i++){const u=i/80;const a=u*Math.PI*2;pts.push(new THREE.Vector3(PKX+14+Math.cos(a)*9,5+Math.sin(a*2)*3.5+(u>.4&&u<.6?Math.sin((u-.4)/.2*Math.PI)*6:0),-20+Math.sin(a)*6))}
 const cv=new THREE.CatmullRomCurve3(pts,true);add(new THREE.TubeGeometry(cv,240,.3,8,true),PM('#e8202a'),[0,0,0]);for(let i=0;i<16;i++){const p=cv.getPoint(i/16);cyl(.15,.15,p.y,PM('#ffffff'),[p.x,p.y/2,p.z],6)}
 PK.cv=cv;PK.cart=reg(new THREE.Mesh(new RoundedBoxGeometry(1.6,.8,1,2,.2),PM('#ffd24a')));scene.add(PK.cart);
 // entrance arch
 for(const s of[-1,1])box(1,7,1,PM('#ff8a2a'),[PKX+s*6,3.5,8]);box(13,1.6,1,PM('#ff8a2a'),[PKX,7.6,8]);sign(lbl('PARQUE DOS SONHOS',1024,200,'#8a5ad8','#ffffff','400 120px Anton',30),[PKX,7.6,8.55],11.5,2.2);
 // big clock
 box(3.2,3.2,.4,PM('#ffffff'),[PKX+4.5,11,-26.7]);PK.hand=reg(box(.12,1.3,.06,PM('#1e1e26'),[PKX+4.5,11,-26.4]));
 for(let i=0;i<30;i++){const m=add(new THREE.SphereGeometry(1,12,8),PM(['#e84a5f','#ffd24a','#2a9df4','#43d17a'][i%4]),[PKX-12+((i*37)%24),6+((i*13)%5),-8-((i*7)%6)]);m.scale.setScalar(.35);cyl(.01,.01,6,PM('#ffffff'),[m.position.x,m.position.y-3,m.position.z],3)}}
// ---------- bus interior (BUSX) — long along x, looking down the aisle ----------
const BUSX=31000;const BI={};{const fl=paint({color:'#3a3a48'}),wl=paint({color:'#e8e4dc'}),seat=PM('#2a6ad8'),seat2=PM('#1e4aa8');
 box(26,.1,3.0,fl,[BUSX,0,0]);box(26,.1,3.0,wl,[BUSX,2.5,0]);
 const out=tex(1024,256,(g,w,h)=>{g.fillStyle='#bfe0ff';g.fillRect(0,0,w,h*.55);g.fillStyle='#7ab85a';g.fillRect(0,h*.55,w,h*.45);for(let i=0;i<18;i++){const x=Math.random()*w;g.fillStyle='#3a8a4a';g.beginPath();g.arc(x,h*.55,20+Math.random()*30,Math.PI,0);g.fill();g.fillStyle='#6a4a28';g.fillRect(x-3,h*.55,6,24)}g.fillStyle='#5a5a66';g.fillRect(0,h*.82,w,h*.18)});out.wrapS=THREE.RepeatWrapping;BI.out=out;
 for(const s of[-1,1]){box(26,.9,.1,wl,[BUSX,.45,s*1.5]);box(26,.5,.1,wl,[BUSX,2.25,s*1.5]);const wp=new THREE.Mesh(new THREE.PlaneGeometry(26,1.1),new THREE.MeshBasicMaterial({map:out,toneMapped:false,color:new THREE.Color(.95,.95,.95)}));wp.position.set(BUSX,1.45,s*1.52);wp.rotation.y=s>0?Math.PI:0;scene.add(wp);
  for(let i=0;i<12;i++){const x=BUSX-11+i*2;box(.12,1.1,.1,PM('#c8c4bc'),[x+1,1.45,s*1.48]);const st=box(.5,.45,.9,seat,[x,.55,s*.9]);const bk=box(.18,1.0,.9,seat2,[x-.3,1.1,s*.9]);P3(scene,_B,PM('#ffffff'),[x-.31,1.5,s*.9],[.19,.15,.6])}
  box(26,.08,.6,PM('#8a8a94'),[BUSX,2.05,s*1.2])}
 for(let i=0;i<6;i++)add(new THREE.PlaneGeometry(1.4,.25),new THREE.MeshBasicMaterial({color:'#fff8e0',toneMapped:false}),[BUSX-10+i*4,2.44,0],[Math.PI/2,0,0],false);
 box(.1,2.5,3,wl,[BUSX+13,1.25,0]);const led=tex(1024,200,(g,w,h)=>{g.fillStyle='#111';g.fillRect(0,0,w,h);g.fillStyle='#ff9a1a';g.font='400 120px Anton';g.textAlign='center';g.textBaseline='middle';g.fillText('RECIFE  ·  48 h',w/2,h/2+6)});sign(led,[BUSX+12.94,2.05,0],2.8,.55,[0,-Math.PI/2,0]);
 // trolley with juice boxes
 BI.cart=reg(new THREE.Group());{P3(BI.cart,_B,PM('#d8d8e0',{metalness:.5}),[0,.55,0],[.5,.9,.4]);for(let i=0;i<8;i++)P3(BI.cart,_B,PM(['#ff8a2a','#43d17a','#e84a5f','#ffd24a'][i%4]),[-.15+(i%4)*.1,1.08,-.1+Math.floor(i/4)*.2],[.08,.14,.06]);for(const z of[-.15,.15])for(const x of[-.2,.2])P3(BI.cart,_S,PM('#1e1e26'),[x,.06,z],[.05,.05,.05]);scene.add(BI.cart)}
 BI.juice=reg(new THREE.Group());{P3(BI.juice,_B,PM('#ff8a2a'),[0,0,0],[.07,.12,.05]);P3(BI.juice,_C,PM('#ffffff'),[.02,.09,0],[.006,.08,.006],[0,0,-.3]);scene.add(BI.juice)}}
// ---------- airport (AIRX): terminal, tower, field with goals, runway for skating ----------
const AIRX=33000;const AP={};{add(new THREE.PlaneGeometry(1200,1200),paint({color:'#6cbf5a'}),[AIRX,0,0],[-Math.PI/2,0,0],false);
 const term=box(60,8,10,paint({color:'#dfe8f0'}),[AIRX,4,-28]);const gw=new THREE.Mesh(new THREE.PlaneGeometry(58,4),new THREE.MeshStandardMaterial({color:'#5a9ad0',roughness:.1,metalness:.4}));gw.position.set(AIRX,4.5,-22.99);scene.add(gw);
 sign(lbl('AEROPORTO',1024,200,'#1e3a6a','#ffffff','400 140px Anton',30),[AIRX-6,9.6,-22.8],12,2.3);
 cyl(1.4,1.8,18,paint({color:'#f4f4f4'}),[AIRX+24,9,-30],20);cyl(3,2.6,3,PM('#5a9ad0',{roughness:.1,metalness:.4}),[AIRX+24,19.5,-30],20);cyl(3.2,3.2,.5,paint({color:'#f4f4f4'}),[AIRX+24,21.2,-30],20);
 // football field painted on the old apron
 const ft=tex(1024,640,(g,w,h)=>{g.fillStyle='#4aa84a';g.fillRect(0,0,w,h);for(let i=0;i<10;i++){g.fillStyle=i%2?'#52b452':'#46a046';g.fillRect(i*w/10,0,w/10,h)}g.strokeStyle='#ffffff';g.lineWidth=8;g.strokeRect(20,20,w-40,h-40);g.beginPath();g.moveTo(w/2,20);g.lineTo(w/2,h-20);g.stroke();g.beginPath();g.arc(w/2,h/2,80,0,7);g.stroke();g.strokeRect(20,h/2-130,130,260);g.strokeRect(w-150,h/2-130,130,260)});
 add(new THREE.PlaneGeometry(44,27),paint({map:ft}),[AIRX,.03,-6],[-Math.PI/2,0,0],false);
 const gm=PM('#ffffff');for(const s of[-1,1]){const gx=AIRX+s*21;box(.2,2.4,.2,gm,[gx,1.2,-9.5]);box(.2,2.4,.2,gm,[gx,1.2,-2.5]);box(.2,.2,7.2,gm,[gx,2.4,-6]);const nt=new THREE.Mesh(new THREE.PlaneGeometry(7,2.4),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.35,side:THREE.DoubleSide}));nt.position.set(gx+s*.9,1.2,-6);nt.rotation.y=Math.PI/2;scene.add(nt)}
 AP.ball=reg(new THREE.Mesh(new THREE.SphereGeometry(.22,20,14),paint({map:tex(256,128,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#1e1e26';for(let i=0;i<10;i++){g.beginPath();g.arc((i*53)%w,(i*37)%h,14,0,7);g.fill()}})})));AP.ball.castShadow=true;scene.add(AP.ball);
 // runway (now a skate track) to the right
 const rt=tex(256,2048,(g,w,h)=>{g.fillStyle='#3a3a44';g.fillRect(0,0,w,h);g.fillStyle='#ffffff';for(let y=0;y<h;y+=160)g.fillRect(w/2-8,y,16,90);g.fillRect(14,0,10,h);g.fillRect(w-24,0,10,h);g.font='400 120px Anton';g.textAlign='center';g.save();g.translate(w/2,h-120);g.fillText('09',0,0);g.restore()});
 add(new THREE.PlaneGeometry(16,140),paint({map:rt}),[AIRX+100,.04,0],[-Math.PI/2,0,Math.PI/2],false);
 for(let i=0;i<4;i++){const r=new THREE.Mesh(new THREE.CylinderGeometry(2.2,2.2,6,24,1,true,0,Math.PI/2),paint({color:'#c8c8d0',side:THREE.DoubleSide}));r.rotation.z=Math.PI/2;r.position.set(AIRX+40+i*22,2.2,-5.5);scene.add(r)}
 sign(lbl('PISTA DE SKATE',1024,200,'#e8202a','#ffffff','400 130px Anton',30),[AIRX+62,3.6,-9],7,1.4);for(const s of[-1,1])box(.2,3,.2,PM('#8a8a94'),[AIRX+62+s*3,1.5,-9.05]);
 AP.skate=reg(new THREE.Group());{P3(AP.skate,new RoundedBoxGeometry(1,.06,.28,2,.03),PM('#ff8a2a'),[0,.12,0]);for(const x of[-.35,.35])for(const z of[-.1,.1])P3(AP.skate,_C,PM('#ffd24a'),[x,.05,z],[.05,.04,.05],[Math.PI/2,0,0]);scene.add(AP.skate)}}
// ---------- sky of birds (over the cloud sea, far from the peaks) ----------
const BX_=EVX+400;const BIRDS=[];{const bm=new THREE.MeshStandardMaterial({color:'#2a2a34',side:THREE.DoubleSide});
 for(let i=0;i<90;i++){const g=new THREE.Group();const w1=new THREE.Mesh(new THREE.PlaneGeometry(.9,.28),bm);w1.position.x=-.45;const p1=new THREE.Group();p1.add(w1);const w2=w1.clone();w2.position.x=.45;const p2=new THREE.Group();p2.add(w2);g.add(p1,p2);P3(g,_S,bm,[0,0,0],[.12,.1,.32]);g.userData={p1,p2,i};scene.add(g);BIRDS.push(reg(g))}
 // the vulture on vacation: lounge chair on a cloud, sunglasses
 URU=reg(new THREE.Group());const k=PM('#2a2a34');const bd=new THREE.Mesh(new THREE.SphereGeometry(1,20,14),k);bd.scale.set(.9,.6,.6);URU.add(bd);P3(URU,_S,PM('#e8a8a0'),[.75,.55,0],[.3,.3,.3]);P3(URU,new THREE.ConeGeometry(.1,.35,8),PM('#f2c230'),[1.1,.5,0],null,[0,0,-Math.PI/2]);
 P3(URU,_B,PM('#111'),[.95,.62,0],[.12,.12,.5]);for(const z of[-.15,.15])P3(URU,_B,PM('#111'),[1.0,.62,z],[.06,.16,.18]);P3(URU,_S,PM('#ffffff'),[0,.3,0],[.65,.25,.55]);
 const ch=new THREE.Group();P3(ch,_B,PM('#ff8a2a'),[0,0,0],[2.6,.1,1.2]);P3(ch,_B,PM('#ff8a2a'),[-1.3,.6,0],[.1,1.3,1.2],[0,0,.5]);URU.add(ch);ch.position.set(0,-.55,0);
 P3(URU,_C,PM('#43d17a'),[.4,-.25,.75],[.1,.35,.1]);P3(URU,_S,PM('#ffd24a'),[.4,.05,.75],[.14,.08,.14]);scene.add(URU)}
var URU;
// ---------- phone screens ----------
const scrSet=(mode,p=0)=>{const k='v|'+mode+'|'+Math.round(p*90);if(k===phcur)return;phcur=k;const g=phx,w=540,h=960;g.fillStyle='#f2f2f7';g.fillRect(0,0,w,h);
 g.fillStyle='#1e1e26';g.font='700 30px Poppins';g.textAlign='left';g.textBaseline='middle';g.fillText('9:41',36,40);g.textAlign='right';g.fillText('🔋',w-30,40);
 const ship=(x,y,s,col='#1e3a6a')=>{g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=col;g.beginPath();g.moveTo(-40,0);g.lineTo(40,0);g.lineTo(28,18);g.lineTo(-28,18);g.fill();g.fillRect(-18,-18,30,16);g.fillStyle='#e8202a';g.fillRect(-4,-32,10,14);g.restore()};
 const plane=(x,y,s,col)=>{g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=col;g.beginPath();g.ellipse(0,0,40,8,0,0,7);g.fill();g.beginPath();g.moveTo(-6,0);g.lineTo(10,-30);g.lineTo(18,-30);g.lineTo(10,0);g.lineTo(18,30);g.lineTo(10,30);g.fill();g.fillRect(-40,-14,8,14);g.restore()};
 const row=(y,icon,txt,on,strike)=>{g.fillStyle='#ffffff';rr(g,24,y-46,w-48,92,22);g.fill();icon(70,y);g.fillStyle=strike?'#a0a0a8':'#1e1e26';g.font='700 36px Poppins';g.textAlign='left';g.fillText(txt,116,y);if(strike){const tw=g.measureText(txt).width;g.strokeStyle='#e8202a';g.lineWidth=7;g.beginPath();g.moveTo(110,y);g.lineTo(122+tw,y);g.stroke()}
  if(on!==null){const x=w-120;g.fillStyle=on>0.5?'#34c759':'#d8d8de';rr(g,x,y-24,78,48,24);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+24+30*on,y,20,0,7);g.fill()}};
 const ic=(col,draw)=>(x,y)=>{g.fillStyle=col;rr(g,x-26,y-26,52,52,12);g.fill();draw(x,y)};
 if(mode==='config'||mode==='navio'){g.fillStyle='#1e1e26';g.font='800 56px Poppins';g.textAlign='left';g.fillText('Ajustes',34,140);
  if(mode==='config'){row(260,ic('#ff9500',(x,y)=>plane(x,y,.55,'#fff')),'Modo Avião',null,true);g.fillStyle='#e8202a';g.font='700 28px Poppins';g.textAlign='left';g.fillText('não existe',116,300)}
  else{row(260,ic('#2a7ac8',(x,y)=>ship(x,y+2,.5,'#fff')),'Modo Navio',clamp(p),false)}
  row(380,ic('#2a9df4',(x,y)=>{g.strokeStyle='#fff';g.lineWidth=5;for(let r=8;r<=20;r+=6){g.beginPath();g.arc(x,y+10,r,-2.4,-.74);g.stroke()}}),'Wi-Fi',1,false);
  row(500,ic('#2a6ad8',(x,y)=>{g.fillStyle='#fff';g.font='700 34px Poppins';g.textAlign='center';g.fillText('B',x,y+2)}),'Bluetooth',1,false);
  row(620,ic('#34c759',(x,y)=>{g.fillStyle='#fff';g.fillRect(x-14,y-10,28,20)}),'Celular',1,false)}
 else if(mode==='desligando'){g.fillStyle='#0f1430';g.fillRect(0,0,w,h);ship(w/2,330,2.4,'#ffffff');g.fillStyle='#fff';g.font='800 52px Poppins';g.textAlign='center';g.fillText('Modo Navio',w/2,470);g.font='600 34px Poppins';g.fillStyle='#bcd';g.fillText('Desligando...',w/2,540);
  g.fillStyle='#2a3460';rr(g,60,600,w-120,34,17);g.fill();g.fillStyle='#34c759';rr(g,60,600,Math.max(34,(w-120)*.01*(1+p*2)),34,17);g.fill();g.fillStyle='#fff';g.font='700 34px Poppins';g.fillText(Math.floor(1+p*2)+'%',w/2,690);g.fillStyle='#ffd23a';g.font='700 32px Poppins';g.fillText('faltam 11 dias e 23 h',w/2,750)}
 phT.needsUpdate=true};
// ---------- set functions ----------
function mar(){outdoor(OCX,0,'#dcefff',.0025,'#fff8ee','#4a7aa0',1.15,'#fff0d0',1.8,30);sky(OCX,0,'#2a72d8','#e6f3ff','#2a7ac8');SEA_T.offset.set(T_NOW*.004,T_NOW*.01)}
function porto(){outdoor(PORTX,6,'#dcefff',.003,'#fff8ee','#6a7a80',1.1,'#fff0d0',1.8,35);sky(PORTX,0,'#2a72d8','#e6f3ff','#2a7ac8')}
function parq(){outdoor(PKX,-10,'#ffe8d0',.003,'#fff8ee','#6a8a5a',1.1,'#ffe0b8',1.7,35);sky(PKX,0,'#ff8a5a','#ffe0c0','#8ab070')}
function onibus(){scene.fog.color.set('#e8e4dc');scene.fog.density=.02;scene.background.set('#e8e4dc');HEMI.color.set('#fff8ee');HEMI.groundColor.set('#6a6a7a');HEMI.intensity=1.25;sun.color.set('#fff0d8');sun.intensity=1.0;shadowBox(BUSX,0,0,14,40);sun.position.set(BUSX-6,10,6);BI.out.offset.x=-T_NOW*.25}
function aero(){outdoor(AIRX+20,-6,'#dcefff',.003,'#fff8ee','#6a8a5a',1.1,'#fff0d0',1.8,50);sky(AIRX,0,'#2a72d8','#e6f3ff','#8ab070')}
function ceu(){outdoor(BX_,-10,'#dfeeff',.004,'#ffffff','#a0b0d0',1.2,'#fff6e8',1.9,30);sky(BX_,0,'#2a62d0','#d8ecff','#eef4ff')}
