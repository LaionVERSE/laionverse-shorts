import {makeLook} from '/cartoon/look_lite.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {LW,KW,TW,MW,VW,ARTS,POSEM,DUR as DUR_} from '/scene/data.js';import {CAST,MARCA} from '/scene/cast.js';
import {ENV,VOW} from '/scene/env.js';import {FM} from '/scene/facemeta.js';import {AN} from '/scene/anchors.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
await document.fonts.load('400 40px Anton');await document.fonts.load('800 40px Poppins');await document.fonts.load('700 40px Poppins');
let W=720,H=1280;const RW=720,RH=1280,FPS=30,DUR=DUR_,LENS=46;
const L=makeLook({W,H,fov:LENS,near:.12,far:1400,bg:'#2a1a5a',fog:'#5a3a9a',fogDensity:0.035,exposure:1.0,bloom:[0.32,0.45,0.92],blur:5.0,focus:3,lineWidth:2.0,seed:7});
const {THREE,scene,camera,tex,line,brush,paint,add,box}=L;W=720;H=1280;
const cam=camera;
// ---------- small math ----------
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,k)=>a+(b-a)*k,sstep=k=>{k=clamp(k);return k*k*k*(k*(k*6-15)+10)},eio=k=>{k=clamp(k);return k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2},eo=k=>{k=clamp(k);return 1-Math.pow(1-k,3)},eob=k=>{k=clamp(k);const c=1.9;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)};
const rr=(x,a,b,w,h,r)=>{x.beginPath();x.roundRect(a,b,w,h,r)};
let T_NOW=0,OV=[];const ov=f=>OV.push(f);
let CAM={};const camset=(p,l,f=40,roll=0)=>{CAM.p=p;CAM.l=l;CAM.f=f;CAM.roll=roll;camera.position.set(...p);camera.up.set(0,1,0);camera.lookAt(...l);camera.updateMatrixWorld(true)};
const dof=(focus)=>{CAM.focus=focus};const grade=o=>Object.assign(CAM,o);
// ---------- images ----------
// a imagem 'theo_celular_feliz' vem do arquivo do personagem que ocupa a vaga 'theo' em cast.js (ex.: 'luna_celular_feliz')
const artFile=n=>{let best='';for(const s in CAST)if((n===s||n.startsWith(s+'_'))&&s.length>best.length)best=s;return best?CAST[best]+n.slice(best.length):n};
const IMG={};await Promise.all(ARTS.map(n=>new Promise(res=>{const im=new Image();im.onload=()=>{IMG[n]=im;res()};im.onerror=()=>res();im.src='/scene/art/'+artFile(n)+'.png'})));
const imgTex=n=>{const t=new THREE.Texture(IMG[n]);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.needsUpdate=true;return t};
// ---------- painted studio (Sen Yapardin look: flat paint, brown ink, haze, bloom) ----------
const wallT=tex(1024,512,(g,w,h)=>{g.fillStyle='#4a33a6';g.fillRect(0,0,w,h);brush(g,w,h,'#5a40b8',220,40,.25);brush(g,w,h,'#3c2890',160,30,.2);g.strokeStyle='rgba(255,255,255,.07)';g.lineWidth=22;for(let i=-10;i<20;i++){g.beginPath();g.moveTo(i*80,0);g.lineTo(i*80+300,h);g.stroke()}g.fillStyle='#2c1c70';g.fillRect(0,h*.8,w,h*.2);line(g,0,h*.8,w,h*.8,8,'#f2c230')},[2,1]);
const wallM=paint({map:wallT});
add(new THREE.PlaneGeometry(10,5),wallM,[0,2.5,-4],[0,0,0],false);
add(new THREE.PlaneGeometry(10,5),wallM,[-4.5,2.5,1],[0,Math.PI/2,0],false);
add(new THREE.PlaneGeometry(10,5),wallM,[4.5,2.5,1],[0,-Math.PI/2,0],false);
const floorT=tex(1024,1024,(g,w,h)=>{g.fillStyle='#9a6a42';g.fillRect(0,0,w,h);brush(g,w,h,'#a87a50',300,50,.25);brush(g,w,h,'#7e5434',200,40,.2);for(let i=0;i<=8;i++)line(g,0,i*h/8,w,i*h/8,5,'#4a2c18');for(let j=0;j<8;j++)for(let i=0;i<3;i++){const x=((i+.5*(j%2))*w/3)%w;line(g,x,j*h/8,x,(j+1)*h/8,4,'#4a2c18')}},[3,4]);
add(new THREE.PlaneGeometry(10,12),paint({map:floorT}),[0,0,1],[-Math.PI/2,0,0],false);
add(new THREE.PlaneGeometry(10,12),paint({color:'#2a1a5a'}),[0,5,1],[Math.PI/2,0,0],false);
const cyl=(rt,rb,h,mat,at,s=32)=>add(new THREE.CylinderGeometry(rt,rb,h,s),mat,at);
cyl(1.9,1.9,.02,paint({color:'#f2c230'}),[0,.01,-1.8],48);cyl(1.62,1.62,.03,paint({color:'#e84a5f'}),[0,.016,-1.8],48);
scene.add(new THREE.HemisphereLight('#fff0f8','#6a4a9a',1.15));
const sun=new THREE.DirectionalLight('#ffe8d0',1.7);sun.position.set(-2.5,6,5);sun.target.position.set(0,0,-1.5);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.5,far:20});sun.shadow.bias=-.0008;scene.add(sun,sun.target);
const pink=new THREE.PointLight('#ff6ad8',3,5,1.5);pink.position.set(0,3.6,-3.2);scene.add(pink);
const STU={};
// neon sign
const neonT=tex(1024,256,(g,w,h)=>{g.clearRect(0,0,w,h);g.font='400 170px Anton';g.textAlign='center';g.textBaseline='middle';g.shadowColor='#ff5ad0';g.shadowBlur=40;g.lineWidth=10;g.strokeStyle='#ff9ae8';g.strokeText('LAIONVERSE',w/2,h/2);g.shadowBlur=20;g.fillStyle='#fff4fe';g.fillText('LAIONVERSE',w/2,h/2)});
const neonM=new THREE.MeshBasicMaterial({map:neonT,transparent:true,toneMapped:false,depthWrite:false});neonM.color.multiplyScalar(1.25);
add(new THREE.PlaneGeometry(2.9,.72),neonM,[0,3.95,-3.97],[0,0,0],false);
STU.nglow={material:{opacity:.3}};
// posters
const posterAt=[['poster_folha',-3.4,2.2,-3.95,0],['poster_pulo',-2.2,2.4,-3.95,0],['poster_flamingo',2.2,2.4,-3.95,0],['poster_mel',3.4,2.2,-3.95,0],['poster_loteria',-4.45,2.3,-1.5,Math.PI/2]];
for(const [n,x,y,z,r] of posterAt){if(!IMG[n])continue;box(.86,1.46,.05,paint({color:'#f2c230'}),[x,y,z],.01,[0,r,0]);const pm=new THREE.MeshBasicMaterial({map:imgTex(n),toneMapped:false});pm.color.multiplyScalar(.92);const off=r?[.04,0,0]:[0,0,.03];add(new THREE.PlaneGeometry(.78,1.38),pm,[x+off[0],y,z+off[2]],[0,r,0],false)}
// armchair
const red=paint({color:'#d83a4a'}),dk=paint({color:'#9a2030'});
box(1.6,.5,1.0,red,[0,.35,-3.0],.08);box(1.6,1.1,.3,red,[0,.95,-3.4],.08);box(.28,.75,1.0,dk,[-.8,.55,-3.0],.06);box(.28,.75,1.0,dk,[.8,.55,-3.0],.06);
// desk + monitor
const white=paint({color:'#f4f4f8'}),black=paint({color:'#1a1a24'});
box(1.8,.08,.9,white,[2.6,.82,-2.9],.02);for(const [x,z] of[[-.8,-.38],[.8,-.38],[-.8,.38],[.8,.38]])cyl(.035,.035,.82,paint({color:'#2a2a3a'}),[2.6+x,.41,-2.9+z],10);
const sc=document.createElement('canvas');sc.width=512;sc.height=300;const scx=sc.getContext('2d');const scT=new THREE.CanvasTexture(sc);scT.colorSpace=THREE.SRGBColorSpace;
STU.cur='';STU.scr=(n,txt)=>{const key=n+'|'+(txt||'');if(STU.cur===key)return;STU.cur=key;scx.fillStyle='#14102a';scx.fillRect(0,0,512,300);const im=IMG[n];if(im)scx.drawImage(im,0,im.height*.28,im.width,im.width*300/512,0,0,512,300);if(txt){scx.font='400 90px Anton';scx.textAlign='center';scx.textBaseline='middle';scx.lineWidth=12;scx.strokeStyle='#140c18';scx.strokeText(txt,256,150);scx.fillStyle='#ffd24a';scx.fillText(txt,256,150)}scT.needsUpdate=true};
box(1.1,.66,.05,black,[2.6,1.3,-3.15],.02);const scM=new THREE.MeshBasicMaterial({map:scT,toneMapped:false});scM.color.multiplyScalar(.9);add(new THREE.PlaneGeometry(1.02,.58),scM,[2.6,1.3,-3.12],[0,0,0],false);cyl(.03,.03,.22,black,[2.6,.95,-3.15],8);
box(.6,.03,.2,paint({color:'#2a2a3a'}),[2.6,.86,-2.8]);cyl(.06,.06,.12,paint({color:'#f2c230'}),[3.2,.92,-2.8],14);
// shelf + trophies
box(.35,.05,1.6,paint({color:'#9a6a3a'}),[-4.3,1.6,.8]);box(.35,.05,1.6,paint({color:'#9a6a3a'}),[-4.3,2.2,.8]);
for(let i=0;i<3;i++){const z=.3+i*.5;cyl(.08,.1,.06,paint({color:'#3a2a1a'}),[-4.3,1.66,z],12);cyl(.1,.05,.16,paint({color:'#f2c230',metalness:.3,roughness:.4}),[-4.3,1.8,z],16)}
// plant
cyl(.25,.2,.45,white,[-1.5,.22,-3.4],18);for(let i=0;i<8;i++){const l=add(new THREE.SphereGeometry(.22,14,10),paint({color:'#3aa860'}),[-1.5+Math.cos(i)*.18,.65+(i%3)*.18,-3.4+Math.sin(i)*.18]);l.scale.set(.6,1.4,.4);l.rotation.z=Math.cos(i)*.5}
// lamp
const lampG=new THREE.Group();lampG.position.set(-3.0,0,-3.2);scene.add(lampG);STU.lamp=lampG;
{const a=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,1.7,8),paint({color:'#2a2a3a'}));a.position.y=.85;const b=new THREE.Mesh(new THREE.CylinderGeometry(.12,.3,.3,18),new THREE.MeshStandardMaterial({color:'#fff0c8',emissive:'#ffe0a0',emissiveIntensity:.8}));b.position.y=1.8;lampG.add(a,b);a.castShadow=b.castShadow=true}
const lampL=new THREE.PointLight('#ffd890',2.2,4,1.5);lampL.position.set(-3.0,1.75,-3.0);scene.add(lampL);
// birthday cake table
const cake=new THREE.Group();cake.position.set(-1.3,0,-1.0);scene.add(cake);STU.cake=cake;
const G_=(g,geo,mat,p)=>{const m=new THREE.Mesh(geo,mat);m.position.set(...p);m.castShadow=m.receiveShadow=true;g.add(m);return m};
G_(cake,new THREE.CylinderGeometry(.45,.45,.05,28),white,[0,.72,0]);G_(cake,new THREE.CylinderGeometry(.04,.06,.7,10),white,[0,.35,0]);G_(cake,new THREE.CylinderGeometry(.25,.32,.04,18),white,[0,.02,0]);
G_(cake,new THREE.CylinderGeometry(.32,.32,.22,32),paint({color:'#ff8ab8'}),[0,.86,0]);G_(cake,new THREE.CylinderGeometry(.24,.24,.18,32),paint({color:'#fff4e0'}),[0,1.06,0]);
for(let i=0;i<14;i++){const a=i/14*6.28;G_(cake,new THREE.SphereGeometry(.03,8,6),paint({color:['#e84a5f','#2a9df4','#43d17a','#f9c80e'][i%4]}),[Math.cos(a)*.24,1.16,Math.sin(a)*.24])}
for(const x of[-.07,.07])G_(cake,new THREE.CylinderGeometry(.012,.012,.14,8),paint({color:'#fff'}),[x,1.22,0]);
STU.flames=[-.07,.07].map(x=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.025,10,8),new THREE.MeshBasicMaterial({color:new THREE.Color('#ffc040').multiplyScalar(3),toneMapped:false}));m.position.set(x,1.32,0);m.scale.y=1.6;cake.add(m);return m});
const c20=tex(256,160,(g,w,h)=>{g.clearRect(0,0,w,h);g.font='400 140px Anton';g.textAlign='center';g.textBaseline='middle';g.lineWidth=12;g.strokeStyle='#140c18';g.strokeText('20',w/2,h/2+6);g.fillStyle='#ffd24a';g.fillText('20',w/2,h/2+6)});
{const m=new THREE.Mesh(new THREE.PlaneGeometry(.36,.22),new THREE.MeshBasicMaterial({map:c20,transparent:true,toneMapped:false,depthWrite:false}));m.position.set(0,1.48,0);cake.add(m);STU.c20=m}
cake.visible=false;
// calendar
const calT=tex(320,360,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#e84a5f';g.fillRect(0,0,w,80);g.fillStyle='#fff';g.font='800 40px Poppins';g.textAlign='center';g.textBaseline='middle';g.fillText('DEZEMBRO',w/2,42);g.fillStyle='#140c18';g.font='400 200px Anton';g.fillText('20',w/2,228);g.strokeStyle='#e84a5f';g.lineWidth=10;g.beginPath();g.arc(w/2,228,118,0,7);g.stroke()});
const cal=new THREE.Group();cal.position.set(-1.1,2.15,-3.94);scene.add(cal);STU.cal=cal;G_(cal,new THREE.BoxGeometry(.82,.92,.03),paint({color:'#dddddd'}),[0,0,0]);G_(cal,new THREE.PlaneGeometry(.8,.9),new THREE.MeshBasicMaterial({map:calT,toneMapped:false,color:new THREE.Color(.8,.8,.8)}),[0,0,.02]);cal.visible=false;
// floating signs
STU.signs=[['1. E SE...?','#ffd24a','#5a2ab0'],['2. CURIOSIDADES','#fff','#2a9df4'],['3. BAGUNÇA','#fff','#e84a5f']].map(([t,c,bg],i)=>{const T=tex(640,168,(g,w,h)=>{rr(g,6,6,w-12,h-12,30);g.fillStyle=bg;g.fill();g.lineWidth=10;g.strokeStyle='#fff';g.stroke();g.font='400 96px Anton';g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.lineWidth=10;g.strokeStyle='#140c18';g.strokeText(t,w/2,h/2+4);g.fillText(t,w/2,h/2+4)});
 const m=new THREE.Mesh(new THREE.BoxGeometry(1.6,.42,.04),[paint({color:bg}),paint({color:bg}),paint({color:bg}),paint({color:bg}),new THREE.MeshBasicMaterial({map:T,toneMapped:false,color:new THREE.Color(.78,.78,.78)}),paint({color:bg})]);m.position.set(0,3.12-i*.5,-2.4);m.castShadow=true;scene.add(m);m.visible=false;return m});
// coins
const gold=paint({color:'#f6c430',emissive:'#5a4000',emissiveIntensity:.6,metalness:.4,roughness:.35});
STU.coins=[];for(let i=0;i<40;i++){const m=add(new THREE.CylinderGeometry(.12,.12,.025,20),gold,[0,-5,0]);STU.coins.push(m)}
// poop cubes table
const poop=new THREE.Group();poop.position.set(1.2,0,-1.1);scene.add(poop);STU.poop=poop;G_(poop,new THREE.CylinderGeometry(.3,.3,.04,24),white,[0,.7,0]);G_(poop,new THREE.CylinderGeometry(.04,.05,.7,10),white,[0,.35,0]);
const brown=paint({color:'#6a4020'});for(let i=0;i<6;i++)G_(poop,new THREE.BoxGeometry(.1,.1,.1),brown,[[-.1,0,.1,-.05,.05,0][i],.77+(i>2?.1:0)+(i>4?.1:0),[0,.05,-.03,.02,0,.01][i]]);poop.visible=false;
L.dust(140,[-3,0.3,-3.5],[3,3.5,1.5],'#ffd0f0',.03,.5);
// ---------- characters as flat cut-outs (L.person with our drawn lions) ----------
const HT={fem_dona_rosa:1.95,theoL:1.95,kevinL:1.95,king:1.95,theo:1.95,kevin:1.95,fem_valentina:1.95,fem_lara:1.95,fem_lia:1.95,ag:1.95,fem_bia:1.95};
const P={};
function mkActor(id,base,hMul){const im=IMG[base];if(!im)return;const ch=1050,cw=Math.round(ch*im.width/im.height);const c=document.createElement('canvas');c.width=cw;c.height=ch;c.getContext('2d').drawImage(im,0,0,cw,ch);
 const ph=HT[id]*hMul;const m=L.person(c,[0,0,-50],ph*2000/ch,.22);const sh=scene.children[scene.children.length-1];m.visible=false;sh.visible=false;P[id]={m,sh,c,cur:base,ph,pw:ph*cw/ch};}
mkActor('king','king_feliz',.92);mkActor('theo','theo_feliz',.85);mkActor('fem_valentina','fem_valentina_feliz',.85);mkActor('kevin','kevin_feliz',.85);for(const id of['fem_lara','fem_lia','ag','fem_bia'])mkActor(id,id+'_feliz',.82);mkActor('theoL','theo_correndo_feliz',.85);mkActor('fem_dona_rosa','fem_dona_rosa_feliz',.8);mkActor('kevinL','kevin_andando_feliz',.85);
const envAt=t=>(ENV[Math.max(0,Math.min(ENV.length-1,Math.round(t*100)))]||0)/99;
const PH={};const phase=id=>PH[id]??(PH[id]=[...id].reduce((s,c)=>s+c.charCodeAt(0),0)*.37);
const vowAt=t=>VOW[Math.max(0,Math.min(VOW.length-1,Math.round(t*100)))]||0;
const blinkAt=(id,t)=>{const ph=phase(id),p=2.7+(ph%1.5);const u=(t+ph*1.7)%p;return u<.1||(ph%2>1.3&&u>.28&&u<.37)};
const autoLook=(id,t)=>{const s=Math.sin(t*.29+phase(id)*3.1);return s>.82?.8:s<-.86?-.8:0};
const skinFill=(g,M,b,cw,chh,pad)=>{const [x,y,w,h]=b;g.fillStyle=`rgb(${M.s[0]},${M.s[1]},${M.s[2]})`;g.beginPath();g.ellipse((x+w/2)*cw,(y+h/2)*chh,w*cw/2+pad,h*chh/2+pad,0,0,7);g.fill()};
function ch(id,face,o={}){const A=P[id];if(!A)return;const PRE=o.pre||id;let nm=face?PRE+'_'+face:PRE;let ev=0;if(o.talk){ev=envAt(T_NOW);const fr=ev>.5?'_fa':ev>.17?'_fb':'';if(fr&&IMG[nm+fr])nm+=fr}
 if(!IMG[nm]){nm=face?PRE+'_'+face:PRE;if(!IMG[nm]){console.error('NOTEX',nm);return}}
 const M=FM[nm];const blink=!!(M&&!M.c&&M.e.length===2&&!o.noblink&&blinkAt(id,T_NOW));
 let look=o.look!==undefined?o.look:(o.nolook?0:autoLook(id,T_NOW));if(o.flip)look=-look;if(!M||M.c||M.e.length!==2)look=0;
 let oSrc='';if(o.talk&&ev>.17&&vowAt(T_NOW)===1&&M&&M.m){const pk=face.includes('_')?PRE+'_'+face.split('_')[0]+'_surpreso':PRE+'_surpreso';const cand=[pk+(ev>.5?'_fa':'_fb'),pk+'_fb',pk];oSrc=cand.find(n=>IMG[n]&&FM[n]&&FM[n].m)||''}
 const key=nm+'|'+(blink?1:0)+'|'+(blink?0:Math.round(look*4))+'|'+oSrc;
 if(A.cur!==key){L.redraw(A.m,c=>{const g=c.getContext('2d'),cw=c.width,chh=c.height;g.clearRect(0,0,cw,chh);g.drawImage(IMG[nm],0,0,cw,chh);
  if(M&&blink){for(const b of M.e){skinFill(g,M,b,cw,chh,3);const [x,y,w,h]=b;g.strokeStyle='#1a1418';g.lineWidth=Math.max(4,h*chh*.16);g.lineCap='round';g.beginPath();g.moveTo(x*cw,(y+h*.55)*chh);g.quadraticCurveTo((x+w/2)*cw,(y+h*.95)*chh,(x+w)*cw,(y+h*.55)*chh);g.stroke()}}
  else if(M&&look){for(const b of M.e){const [x,y,w,h]=b;const px=Math.round(x*cw)-2,py=Math.round(y*chh)-2,pw=Math.round(w*cw)+4,phh=Math.round(h*chh)+4;const dat=g.getImageData(px,py,pw,phh);skinFill(g,M,b,cw,chh,2);const tc=document.createElement('canvas');tc.width=pw;tc.height=phh;tc.getContext('2d').putImageData(dat,0,0);g.drawImage(tc,px+Math.round(look*w*cw*.2),py)}}
  if(oSrc){const S=FM[oSrc],[sx,sy,sw,sh]=S.m,[mx,my,mw,mh]=M.m;skinFill(g,M,M.m,cw,chh,4);const I=IMG[oSrc],iw=I.width,ih=I.height;const dw=sw*cw,dh=sh*chh;g.drawImage(I,sx*iw,sy*ih,sw*iw,sh*ih,(mx+mw/2)*cw-dw/2,(my+mh/2)*chh-dh/2,dw,dh)}
 });A.cur=key}
 const m=A.m,sq=o.sq||0,hm=((o.h&&id!=='calc_0')?o.h/(id==='king'?.92:.85):1)*(o.ps||1);m.visible=true;
 const br=o.still?0:.011*Math.sin(T_NOW*2*Math.PI/3.1+phase(id));m.scale.set((o.flip?-1:1)*(1-sq*.5-br*.4)*hm,(1+sq*.5+br)*hm,1);const x=o.x||0,y=o.y||0,z=o.z||0;m.position.set(x,A.ph*hm*(1+sq*.5)/2+y-(o.pb||0)*A.ph*hm,z);
 L.face(m);const rz_=(o.rot||0)+(o.still?0:.012*Math.sin(T_NOW*1.3+phase(id)));m.rotateZ(rz_);m.userData.rz=rz_;
 const tn=o.tint||[1,1,1];m.material.color.setRGB(tn[0],tn[1],tn[2]);m.material.emissive.setRGB(tn[0],tn[1],tn[2]);
 A.sh.visible=o.sh!==false&&y<(o.shy??.3);A.sh.position.set(x,.005,z+.02);return m}
// ---------- shots ----------
const SHOTS=[];const shot=(t0,set,fn,o)=>SHOTS.push({t0,fn,o});
