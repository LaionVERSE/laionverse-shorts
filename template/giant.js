// ===== giant.js — "E se você dobrasse de tamanho a cada dia?" props + sets =====
const _w3=new THREE.Vector3();
const uvW=(m,u,v)=>{if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();const bb=m.geometry.boundingBox;m.updateMatrixWorld();_w3.set(bb.min.x+u*(bb.max.x-bb.min.x),bb.max.y-v*(bb.max.y-bb.min.y),0);return m.localToWorld(_w3.clone())};
const cardH=m=>{if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();const bb=m.geometry.boundingBox;return (bb.max.y-bb.min.y)*Math.abs(m.scale.y)};
const faceCam=o=>{o.lookAt(camera.position.x,o.position.y,camera.position.z)};
const NEW=[];const reg=o=>{NEW.push(o);o.visible=false;return o};
// soft contact shadow (for giants)
const SHD=reg(new THREE.Mesh(new THREE.CircleGeometry(1,40),new THREE.MeshBasicMaterial({color:'#000',transparent:true,opacity:.22,depthWrite:false})));SHD.rotation.x=-Math.PI/2;scene.add(SHD);
const shd=(x,z,r,y=.03,a=.22)=>{SHD.visible=true;SHD.position.set(x,y,z);SHD.scale.set(r,r*.55,1);SHD.material.opacity=a};
// ---------- cookie jar ----------
const jarLabel=tex(256,96,(c,w,h)=>{c.fillStyle='#fff6e0';rr(c,4,4,w-8,h-8,16);c.fill();c.lineWidth=6;c.strokeStyle='#e84a5f';c.stroke();c.fillStyle='#8a3a1a';c.font='400 50px Anton';c.textAlign='center';c.textBaseline='middle';c.fillText('BISCOITOS',w/2,h/2+3)});
const mkJar=()=>{const g=new THREE.Group();
 const gl=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,.3,28,1,true),new THREE.MeshStandardMaterial({color:'#e8f6ff',transparent:true,opacity:.32,roughness:.05,side:THREE.DoubleSide,depthWrite:false}));gl.position.y=.15;g.add(gl);
 P3(g,_C,PM('#dfeef8'),[0,.006,0],[.16,.012,.16]);P3(g,_C,PM('#e84a5f'),[0,.315,0],[.175,.04,.175]);P3(g,_S,PM('#ff6a7a'),[0,.345,0],[.05,.03,.05]);
 const ck=PM('#d89a50'),chip=PM('#4a2a14');for(let i=0;i<7;i++){const c=P3(g,_C,ck,[Math.cos(i*2.1)*.055,.03+i*.036,Math.sin(i*2.1)*.055],[.08,.018,.08],[.35*Math.sin(i*1.7),0,.35*Math.cos(i*1.3)]);for(let k=0;k<3;k++)P3(g,_S,chip,[Math.cos(i*2.1)*.055+Math.cos(k*2.2)*.04,.04+i*.036,Math.sin(i*2.1)*.055+Math.sin(k*2.2)*.04+.01],[.012,.008,.012])}
 const lb=new THREE.Mesh(new THREE.CylinderGeometry(.163,.163,.11,28,1,true,-.95,1.9),new THREE.MeshBasicMaterial({map:jarLabel,toneMapped:false,color:new THREE.Color(.92,.92,.92),transparent:true}));lb.position.y=.16;g.add(lb);
 scene.add(g);return reg(g)};
const JAR=mkJar(),JAR2=mkJar();
// big cookie (CTA)
const COOKIE=reg(grpAt(0,-50,0));{P3(COOKIE,_C,PM('#d89a50'),[0,0,0],[.5,.09,.5]);P3(COOKIE,new THREE.TorusGeometry(.48,.05,10,40),PM('#c0803a'),[0,0,0],null,[Math.PI/2,0,0]);for(let i=0;i<11;i++){const a=i*2.4,r=.12+.3*((i*37)%10)/10;P3(COOKIE,_S,PM('#4a2a14'),[Math.cos(a)*r,.05,Math.sin(a)*r],[.06,.04,.06]);P3(COOKIE,_S,PM('#4a2a14'),[Math.cos(a+1)*r,-.05,Math.sin(a+1)*r],[.06,.04,.06])}}
// ---------- car ----------
const mkCar=(col='#e84a5f')=>{const g=new THREE.Group();const b=PM(col),gl=PM('#9ad4f4',{roughness:.1}),tk=PM('#1e1e26'),hl=new THREE.MeshBasicMaterial({color:'#fff6c0',toneMapped:false});
 const body=new THREE.Mesh(new RoundedBoxGeometry(3.8,.75,1.7,3,.2),b);body.position.y=.65;body.castShadow=true;g.add(body);
 const cab=new THREE.Mesh(new RoundedBoxGeometry(2.0,.62,1.5,3,.2),b);cab.position.set(-.2,1.25,0);cab.castShadow=true;g.add(cab);
 for(const s of[-1,1])P3(g,_B,gl,[-.2,1.27,s*.755],[1.7,.42,.02]);P3(g,_B,gl,[.83,1.25,0],[.02,.42,1.3]);P3(g,_B,gl,[-1.23,1.25,0],[.02,.42,1.3]);
 for(const [x,z] of[[1.2,.8],[-1.2,.8],[1.2,-.8],[-1.2,-.8]]){P3(g,_C,tk,[x,.36,z],[.36,.22,.36],[Math.PI/2,0,0]);P3(g,_C,PM('#d8d8e0',{metalness:.5}),[x,.36,z+Math.sign(z)*.12],[.18,.02,.18],[Math.PI/2,0,0])}
 for(const z of[-.55,.55]){const h=new THREE.Mesh(new THREE.SphereGeometry(.12,12,8),hl);h.position.set(1.9,.75,z);g.add(h)}
 scene.add(g);return reg(g)};
const CAR=mkCar('#e84a5f'),CAR2=mkCar('#2a9df4');
// ---------- school bus ----------
const busSideT=tex(1024,256,(g,w,h)=>{g.fillStyle='#f9c80e';g.fillRect(0,0,w,h);for(let i=0;i<8;i++){g.fillStyle='#fff';rr(g,40+i*120,22,100,92,12);g.fill();g.fillStyle='#6ab0e0';rr(g,46+i*120,28,88,80,10);g.fill();g.fillStyle='rgba(255,255,255,.5)';g.fillRect(54+i*120,34,16,66)}g.fillStyle='#1a1a22';g.fillRect(0,140,w,50);g.fillStyle='#f9c80e';g.font='400 42px Anton';g.textAlign='center';g.textBaseline='middle';g.fillText('E S C O L A R',w/2,166);g.fillStyle='#d8a800';g.fillRect(0,h-26,w,26)});
const BUS=reg(grpAt(0,-50,0));{const y=PM('#f9c80e');const b=new THREE.Mesh(new RoundedBoxGeometry(10,2.5,2.5,3,.25),y);b.position.y=1.65;b.castShadow=true;BUS.add(b);
 for(const s of[-1,1]){const p=new THREE.Mesh(new THREE.PlaneGeometry(9.4,2.35),new THREE.MeshStandardMaterial({map:busSideT}));p.position.set(-.1,1.62,s*1.262);if(s<0)p.rotation.y=Math.PI;BUS.add(p)}
 P3(BUS,_B,PM('#9ad4f4',{roughness:.1}),[5.01,2.1,0],[.02,1.0,2.1]);P3(BUS,_B,PM('#1a1a22'),[5.02,.9,0],[.04,.3,2.3]);
 for(const z of[-.8,.8]){const h=new THREE.Mesh(new THREE.SphereGeometry(.16,12,8),new THREE.MeshBasicMaterial({color:'#fff6c0',toneMapped:false}));h.position.set(5.02,1.2,z);BUS.add(h)}
 for(const [x,z] of[[3.2,1.15],[-3.0,1.15],[3.2,-1.15],[-3.0,-1.15]]){P3(BUS,_C,PM('#1e1e26'),[x,.5,z],[.5,.3,.5],[Math.PI/2,0,0]);P3(BUS,_C,PM('#d8d8e0',{metalness:.5}),[x,.5,z+Math.sign(z)*.16],[.24,.02,.24],[Math.PI/2,0,0])}
 BUS.userData.roof=2.9}
// ---------- dump truck ----------
const TRUCK=reg(grpAt(0,-50,0));{const r=PM('#e84a5f'),dk=PM('#2a2a34');P3(TRUCK,_B,dk,[0,.9,0],[8,.35,2.3]);
 const cab=new THREE.Mesh(new RoundedBoxGeometry(2.2,2.3,2.4,3,.2),r);cab.position.set(3.0,2.15,0);cab.castShadow=true;TRUCK.add(cab);P3(TRUCK,_B,PM('#9ad4f4',{roughness:.1}),[4.11,2.6,0],[.02,.9,2.0]);for(const s of[-1,1])P3(TRUCK,_B,PM('#9ad4f4'),[3.2,2.6,s*1.21],[1.2,.8,.02]);
 for(const [x,z] of[[3.0,1.15],[-1.2,1.15],[-2.8,1.15],[3.0,-1.15],[-1.2,-1.15],[-2.8,-1.15]])P3(TRUCK,_C,PM('#1e1e26'),[x,.6,z],[.6,.35,.6],[Math.PI/2,0,0]);
 const bed=new THREE.Group();bed.position.set(-3.9,1.1,0);TRUCK.add(bed);const bm=PM('#f9c80e');
 P3(bed,_B,bm,[2.6,.1,0],[5.4,.2,2.4]);for(const s of[-1,1])P3(bed,_B,bm,[2.6,.9,s*1.15],[5.4,1.6,.1]);P3(bed,_B,bm,[5.25,.9,0],[.1,1.6,2.4]);
 const rt=tex(256,256,(g,w,h)=>{g.fillStyle='#f6f2e6';g.fillRect(0,0,w,h);for(let i=0;i<900;i++){g.fillStyle=i%3?'#ffffff':'#e4dcc8';g.beginPath();g.ellipse(Math.random()*w,Math.random()*h,5,2.2,Math.random()*3,0,7);g.fill()}});
 const load=new THREE.Mesh(new THREE.BoxGeometry(5.2,1,2.2),paint({map:rt}));load.position.set(2.6,1.3,0);bed.add(load);TRUCK.userData={bed,load,rt}}
// ---------- rice / beans on a giant plate ----------
const riceT=TRUCK.userData.rt;
const beanT=tex(256,256,(g,w,h)=>{g.fillStyle='#5a2a14';g.fillRect(0,0,w,h);for(let i=0;i<500;i++){g.fillStyle=['#6a341a','#4a200e','#7a4422'][i%3];g.beginPath();g.ellipse(Math.random()*w,Math.random()*h,9,5,Math.random()*3,0,7);g.fill()}});
const PLATE=reg(grpAt(0,-50,0));{P3(PLATE,new THREE.CylinderGeometry(6,4.6,.5,48),PM('#ffffff'),[0,.25,0]);P3(PLATE,new THREE.TorusGeometry(5.8,.25,10,48),PM('#e84a5f'),[0,.52,0],null,[Math.PI/2,0,0]);
 const rc=new THREE.Mesh(new THREE.ConeGeometry(1,1,40,1),paint({map:riceT}));rc.castShadow=true;PLATE.add(rc);const bc=new THREE.Mesh(new THREE.ConeGeometry(1,1,40,1),paint({map:beanT}));bc.castShadow=true;PLATE.add(bc);PLATE.userData={rc,bc}}
const setPile=(k,kb)=>{const {rc,bc}=PLATE.userData;const s=Math.max(.001,k);rc.scale.set(3.3*s,2.6*s,3.3*s);rc.position.set(-1.4,.5+1.3*s,-.4);const sb=Math.max(.001,kb);bc.scale.set(2.4*sb,1.7*sb,2.4*sb);bc.position.set(2.4,.5+.85*sb,.6)};
const GRAINS=reg(new THREE.InstancedMesh(new THREE.SphereGeometry(.09,8,6),PM('#fffaf0'),220));scene.add(GRAINS);GRAINS.frustumCulled=false;
const _m4=new THREE.Matrix4(),_q=new THREE.Quaternion(),_sv=new THREE.Vector3();
const grains=(t,t0,t1,from,to)=>{GRAINS.visible=true;for(let i=0;i<220;i++){const ph=(i*.6180339)%1,life=.9;let u=((t-t0)/life+ph)%1;const on=t>t0&&t<t1;const sx=from[0]+(((i*37)%13)/13-.5)*2.0,sz=from[2]+(((i*53)%11)/11-.5)*2.0;
 const x=lerp(sx,to[0]+(((i*17)%9)/9-.5)*3,u),z=lerp(sz,to[2]+(((i*29)%7)/7-.5)*3,u),y=from[1]+2.0*u-7*u*u*(from[1]-to[1]+2)/5;
 _sv.set(on?1:0,on?.45:0,on?.45:0);_q.setFromEuler(new THREE.Euler(i,i*2,0));_m4.compose(new THREE.Vector3(x,Math.max(to[1],y),z),_q,_sv);GRAINS.setMatrixAt(i,_m4)}GRAINS.instanceMatrix.needsUpdate=true};
// ---------- megaphone ----------
const MEGA=reg(new THREE.Group());{const c=new THREE.Mesh(new THREE.CylinderGeometry(.5,.16,1.1,24,1,true),new THREE.MeshStandardMaterial({color:'#ff8a2a',side:THREE.DoubleSide}));c.rotation.z=-Math.PI/2;c.position.x=.55;c.castShadow=true;MEGA.add(c);
 P3(MEGA,new THREE.TorusGeometry(.5,.05,8,28),PM('#ffffff'),[1.1,0,0],null,[0,Math.PI/2,0]);P3(MEGA,_C,PM('#2a2a34'),[-.12,0,0],[.17,.3,.17],[0,0,Math.PI/2]);P3(MEGA,_B,PM('#2a2a34'),[.1,-.3,0],[.12,.45,.12]);scene.add(MEGA)}
// ---------- bondinho (earring) ----------
const BOND=reg(new THREE.Group());const BOND_P=new THREE.Group();BOND.add(BOND_P);{
 P3(BOND,new THREE.TorusGeometry(.12,.035,8,20),PM('#f2c230',{metalness:.6,roughness:.3}),[0,0,0]);P3(BOND_P,_C,PM('#3a3a44'),[0,-.45,0],[.018,.8,.018]);
 const cab=new THREE.Mesh(new RoundedBoxGeometry(.62,.42,.42,2,.06),PM('#e8202a'));cab.position.y=-1.05;cab.castShadow=true;BOND_P.add(cab);
 const wt=tex(256,128,(g,w,h)=>{g.fillStyle='#e8202a';g.fillRect(0,0,w,h);for(let i=0;i<3;i++){g.fillStyle='#bfe6ff';rr(g,18+i*78,20,62,70,10);g.fill()}});
 const wp=new THREE.Mesh(new THREE.PlaneGeometry(.58,.3),new THREE.MeshBasicMaterial({map:wt,toneMapped:false,color:new THREE.Color(.9,.9,.9)}));wp.position.set(0,-1.03,.215);BOND_P.add(wp);
 P3(BOND_P,_B,PM('#3a3a44'),[0,-.8,0],[.1,.12,.1]);scene.add(BOND)}
const BONDC=reg(new THREE.Group());{const c=new THREE.Mesh(new RoundedBoxGeometry(.62,.42,.42,2,.06),PM('#e8202a'));c.position.y=-.5;BONDC.add(c);P3(BONDC,_C,PM('#3a3a44'),[0,-.15,0],[.02,.3,.02]);scene.add(BONDC)}
// ---------- measuring tape ----------
const [rtc,rtx,rtT]=canvasTex(64,1024);{const g=rtx;g.fillStyle='#ffd23a';g.fillRect(0,0,64,1024);for(let i=0;i<=34;i++){const y=1024-i*1024/34;g.fillStyle='#2a1a10';g.fillRect(0,y-2,i%5?22:44,4)}}
const RULER=reg(new THREE.Mesh(new THREE.PlaneGeometry(.18,1),new THREE.MeshBasicMaterial({map:rtT,toneMapped:false,color:new THREE.Color(.9,.9,.9)})));scene.add(RULER);
const ruler=(x,z,h)=>{RULER.visible=h>.02;RULER.scale.set(1,Math.max(.01,h),1);RULER.position.set(x,h/2,z);faceCam(RULER);rtT.repeat.set(1,h/3.4);rtT.offset.set(0,0)};
rtT.wrapT=THREE.RepeatWrapping;
// ---------- sky gradient sphere (moved to each outdoor set) ----------
const SKYG=reg(new THREE.Mesh(new THREE.SphereGeometry(900,32,20),new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide,fog:false,toneMapped:false})));
{const g=SKYG.geometry,p=g.attributes.position;g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(p.count*3),3))}scene.add(SKYG);
let skyKey='';const sky=(cx,cz,top,hor,bot)=>{SKYG.visible=true;SKYG.position.set(cx,0,cz);const k=top+hor+bot;if(k===skyKey)return;skyKey=k;const g=SKYG.geometry,p=g.attributes.position,c=g.attributes.color;const T=new THREE.Color(top),Hc=new THREE.Color(hor),B=new THREE.Color(bot||hor),o=new THREE.Color();
 for(let i=0;i<p.count;i++){const y=p.getY(i)/900;if(y>=0)o.copy(Hc).lerp(T,Math.pow(y,.6));else o.copy(Hc).lerp(B,Math.min(1,-y*4));c.setXYZ(i,o.r,o.g,o.b)}c.needsUpdate=true};
const outdoor=(cx,cz,fogCol,dens,hem,hemG,hemI,sunCol,sunI,r=60)=>{scene.fog.color.set(fogCol);scene.fog.density=dens;scene.background.set(fogCol);HEMI.color.set(hem);HEMI.groundColor.set(hemG);HEMI.intensity=hemI;sun.color.set(sunCol);sun.intensity=sunI;shadowBox(cx,0,cz,r,r*4);sun.position.set(cx-r*.5,r*1.6,cz+r*.9)};
// ================= BAIRRO (GX): school, car wash, mom's house, rice =================
const GX=12000,SCX=GX-90,LJX=GX,RICEX=GX+60,MOMX=GX+110;
{const gt=tex(512,512,(g,w,h)=>{g.fillStyle='#6cbf5a';g.fillRect(0,0,w,h);brush(g,w,h,'#7ccc66',300,40,.3);brush(g,w,h,'#5aa84c',260,36,.25)},[1,1]);gt.wrapS=gt.wrapT=THREE.RepeatWrapping;gt.repeat.set(160,160);
 add(new THREE.PlaneGeometry(2000,2000),paint({map:gt}),[GX,0,0],[-Math.PI/2,0,0],false).name='grama';
 const at=tex(512,128,(g,w,h)=>{g.fillStyle='#4a4a56';g.fillRect(0,0,w,h);for(let x=0;x<w;x+=128)g.fillStyle='#f4f4f4',g.fillRect(x,h*.46,70,10)});at.wrapS=THREE.RepeatWrapping;at.repeat.set(200,1);
 add(new THREE.PlaneGeometry(2000,9),paint({map:at}),[GX,.02,12],[-Math.PI/2,0,0],false).name='estrada';
 // mini city of normal-size houses around (gives the giant his scale)
 const N=2400,hb=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),paint({color:'#ffffff'}),N),hr=new THREE.InstancedMesh(new THREE.ConeGeometry(.78,1,4),paint({color:'#ffffff'}),N);hb.castShadow=hr.castShadow=true;hb.receiveShadow=true;
 const cols=['#f4d8b0','#f8e8d0','#a8d0f0','#f0b8b8','#c8e8b8','#f8d878','#e8c8f0'],rcol=['#c8503a','#b84030','#8a4a2a','#d86a3a'];let n=0;const C=new THREE.Color();
 for(let x=-600;x<=600&&n<N;x+=11)for(let z=-420;z<=200&&n<N;z+=11){const wx=GX+x+((x*z)%5),wz=z+((x+z)%4);if(wz>-30&&wz<40)continue;if(Math.abs(wz-12)<8)continue;
  const w=4+((x*7+z*3)%3+3)%3,h=3+((x*3+z*5)%3+3)%3*1.4,d=5;_m4.compose(new THREE.Vector3(wx,h/2,wz),_q.set(0,0,0,1),new THREE.Vector3(w,h,d));hb.setMatrixAt(n,_m4);C.set(cols[(Math.abs(x*3+z))%cols.length]);hb.setColorAt(n,C);
  _q.setFromEuler(new THREE.Euler(0,Math.PI/4,0));_m4.compose(new THREE.Vector3(wx,h+1.0,wz),_q,new THREE.Vector3(w*.95,2,d*.95));hr.setMatrixAt(n,_m4);C.set(rcol[Math.abs(x+z)%4]);hr.setColorAt(n,C);n++}
 hb.count=hr.count=n;scene.add(hb,hr);
 // trees
 const tr=new THREE.InstancedMesh(new THREE.SphereGeometry(1,12,8),paint({color:'#3a9a50'}),500);let m=0;for(let i=0;i<500;i++){const x=GX-500+((i*97)%1000),z=-30-((i*53)%300);_m4.compose(new THREE.Vector3(x,2.5,z),_q.set(0,0,0,1),new THREE.Vector3(2.4,2.8,2.4));tr.setMatrixAt(m++,_m4)}scene.add(tr)}
// ---- school (two floors, real hole in the 2nd-floor window, Laion inside) ----
const SCW={x:SCX+3.5,y:6.1,w:2.6,h:1.8};
{const wall=PM('#f4e4c4'),trim=PM('#c86a3a');const W_=14,H_=9,FZ=3;
 const sh=new THREE.Shape();sh.moveTo(-W_/2,0);sh.lineTo(W_/2,0);sh.lineTo(W_/2,H_);sh.lineTo(-W_/2,H_);sh.lineTo(-W_/2,0);const hp=new THREE.Path();const hx=SCW.x-SCX;hp.moveTo(hx-SCW.w/2,SCW.y-SCW.h/2);hp.lineTo(hx+SCW.w/2,SCW.y-SCW.h/2);hp.lineTo(hx+SCW.w/2,SCW.y+SCW.h/2);hp.lineTo(hx-SCW.w/2,SCW.y+SCW.h/2);hp.lineTo(hx-SCW.w/2,SCW.y-SCW.h/2);sh.holes.push(hp);
 const fm=new THREE.Mesh(new THREE.ShapeGeometry(sh),wall);fm.position.set(SCX,0,FZ);fm.receiveShadow=true;fm.castShadow=true;scene.add(fm);
 box(W_,H_,.3,wall,[SCX,H_/2,FZ-6.2]);box(.3,H_,6.2,wall,[SCX-W_/2,H_/2,FZ-3.1]);box(.3,H_,6.2,wall,[SCX+W_/2,H_/2,FZ-3.1]);box(W_+.6,.4,6.8,trim,[SCX,H_+.2,FZ-3.1]);box(W_+.4,.3,.5,trim,[SCX,4.5,FZ+.1]);
 // painted windows
 for(const [x,y] of[[-4.5,2.3],[-1.5,2.3],[3.5,2.3],[-4.5,6.1],[-1.5,6.1]]){box(2.4,1.6,.12,PM('#ffffff'),[SCX+x,y,FZ+.02]);add(new THREE.PlaneGeometry(2.1,1.35),new THREE.MeshBasicMaterial({color:new THREE.Color('#9fd4ff').multiplyScalar(1.05),toneMapped:false}),[SCX+x,y,FZ+.09],[0,0,0],false)}
 for(const [dx,dy,w,h] of[[0,SCW.h/2+.06,SCW.w+.24,.12],[0,-SCW.h/2-.06,SCW.w+.24,.12],[-SCW.w/2-.06,0,.12,SCW.h],[SCW.w/2+.06,0,.12,SCW.h]])box(w,h,.2,PM('#ffffff'),[SCW.x+dx,SCW.y+dy,FZ+.05]);
 // door + sign
 box(2.2,3.0,.15,PM('#8a5030'),[SCX+0.0,1.5,FZ+.05]);const st=tex(1024,200,(g,w,h)=>{g.fillStyle='#2a6ad8';rr(g,6,6,w-12,h-12,30);g.fill();g.lineWidth=10;g.strokeStyle='#fff';g.stroke();g.fillStyle='#fff';g.font='400 130px Anton';g.textAlign='center';g.textBaseline='middle';g.fillText('ESCOLA',w/2,h/2+6)});
 add(new THREE.PlaneGeometry(5,1),new THREE.MeshBasicMaterial({map:st,toneMapped:false,color:new THREE.Color(.92,.92,.92)}),[SCX,8.2,FZ+.06],[0,0,0],false);
 // classroom behind the hole: floor, lousa, light
 box(5.5,.2,5.5,PM('#c89a6a'),[SCW.x,4.6,FZ-2.8]);box(5.5,4.2,.1,PM('#fff2d8'),[SCW.x,6.6,FZ-5.4]);
 const lt=tex(1024,512,(g,w,h)=>{g.fillStyle='#2a6a4a';g.fillRect(0,0,w,h);g.strokeStyle='#8a5a2a';g.lineWidth=30;g.strokeRect(0,0,w,h);g.fillStyle='#f4f4ec';g.font='400 150px Anton';g.textAlign='center';g.textBaseline='middle';g.fillText('2 x 2 = 4',w/2,h*.42);g.font='700 60px Poppins';g.fillText('aula de hoje: DOBRAR',w/2,h*.78)});
 add(new THREE.PlaneGeometry(3.4,1.7),new THREE.MeshBasicMaterial({map:lt,toneMapped:false,color:new THREE.Color(.9,.9,.9)}),[SCW.x,6.4,FZ-5.33],[0,0,0],false);
 const pl=new THREE.PointLight('#fff0d0',3,8,1.5);pl.position.set(SCW.x,7.5,FZ-1.5);scene.add(pl);}
// ---- car wash ----
const LJ={};{const bl=PM('#2a6ad8'),wh=PM('#ffffff');for(const s of[-1,1]){box(1.4,15,2.4,bl,[LJX+s*9,7.5,0],.1);for(let i=0;i<5;i++)box(1.42,.5,2.42,wh,[LJX+s*9,1.5+i*3,0])}box(19.4,1.6,2.6,bl,[LJX,15.6,0],.1);
 const st=tex(1024,256,(g,w,h)=>{g.fillStyle='#e8202a';rr(g,6,6,w-12,h-12,40);g.fill();g.lineWidth=12;g.strokeStyle='#fff';g.stroke();g.fillStyle='#fff';g.font='400 170px Anton';g.textAlign='center';g.textBaseline='middle';g.fillText('LAVA-JATO',w/2,h/2+8)});
 add(new THREE.PlaneGeometry(10,2.5),new THREE.MeshBasicMaterial({map:st,toneMapped:false,color:new THREE.Color(.92,.92,.92)}),[LJX,18.0,1.35],[0,0,0],false);box(10.4,2.9,.3,PM('#ffffff'),[LJX,18.0,1.15]);
 add(new THREE.PlaneGeometry(34,26),paint({color:'#a8aab4'}),[LJX,.03,4],[-Math.PI/2,0,0],false);
 const brT=tex(256,256,(g,w,h)=>{const C=['#2a9df4','#e84a5f','#ffd24a','#43d17a'];for(let i=0;i<16;i++){g.fillStyle=C[i%4];g.fillRect(i*16,0,16,h)}for(let i=0;i<300;i++){g.fillStyle='rgba(255,255,255,.35)';g.fillRect(Math.random()*w,Math.random()*h,2,14)}});brT.wrapS=THREE.RepeatWrapping;brT.repeat.set(3,1);
 LJ.b=[-1,1].map(s=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(1.7,1.7,11,24),paint({map:brT}));m.position.set(LJX+s*5.4,6.2,1.2);m.castShadow=true;scene.add(m);return m});
 LJ.top=new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.4,13,24),paint({map:brT}));LJ.top.rotation.z=Math.PI/2;LJ.top.position.set(LJX,13.8,.6);scene.add(LJ.top);
 L.rain({count:700,from:[LJX-8,0,-1.5],to:[LJX+8,15,3.5],length:.5,speed:12,colour:'#cfeaff',opacity:.6});
 LJ.bub=[];const bm=new THREE.MeshBasicMaterial({color:new THREE.Color('#f4fbff').multiplyScalar(1.05),transparent:true,opacity:.92,toneMapped:false});for(let i=0;i<46;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(1,14,10),bm);m.layers.set(2);scene.add(m);LJ.bub.push(m);m.visible=false}}
const bubbles=(t,cx,cy,cz,R,on)=>LJ.bub.forEach((m,i)=>{m.visible=on;if(!on)return;const a=i*2.399,r=R*(.35+.65*((i*37)%10)/10);const s=.35+.5*((i*13)%7)/7;m.position.set(cx+Math.cos(a+t*.3)*r,cy+((i*0.61803)%1-.5)*R*1.6+Math.sin(t*2+i)*.15,cz+Math.sin(a)*1.2+1.5);m.scale.setScalar(s*(1+.08*Math.sin(t*5+i)))});
// ---- mom's house ----
{const wl=PM('#f4d8b0');box(8,5,6,wl,[MOMX,2.5,0]);const sh=new THREE.Shape();sh.moveTo(-4.6,0);sh.lineTo(4.6,0);sh.lineTo(0,3);sh.lineTo(-4.6,0);const rf=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:6.8,bevelEnabled:false}),PM('#c8503a'));rf.position.set(MOMX,5,-3.4);rf.castShadow=true;scene.add(rf);
 box(1.4,2.4,.12,PM('#8a5030'),[MOMX+.8,1.2,3.02]);for(const x of[-2.4,3.0]){box(1.6,1.3,.1,PM('#ffffff'),[MOMX+x,2.9,3.02]);add(new THREE.PlaneGeometry(1.4,1.1),new THREE.MeshBasicMaterial({color:new THREE.Color('#ffe9a8'),toneMapped:false}),[MOMX+x,2.9,3.08],[0,0,0],false)}
 box(2.4,.2,1.2,PM('#c8b8a0'),[MOMX+.8,.1,3.6]);for(let i=0;i<9;i++)box(.12,1,.12,PM('#ffffff'),[MOMX-4+i*1,.5,7]);box(9,.1,.1,PM('#ffffff'),[MOMX,.85,7]);}
// ================= RIO (RJX): sea, Pão de Açúcar, Urca, cable car =================
const RJX=15000;const PAO={x:RJX-36,z:-60,h:40},URCA={x:RJX-78,z:-52,h:21};
{const wt=tex(512,512,(g,w,h)=>{g.fillStyle='#2a8ad0';g.fillRect(0,0,w,h);brush(g,w,h,'#3a9ae0',300,40,.3);g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=4;for(let i=0;i<60;i++){const x=Math.random()*w,y=Math.random()*h;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+14,y-6,x+28,y);g.stroke()}},[1,1]);wt.wrapS=wt.wrapT=THREE.RepeatWrapping;wt.repeat.set(120,120);
 add(new THREE.PlaneGeometry(3000,3000),paint({map:wt}),[RJX,0,0],[-Math.PI/2,0,0],false).name='mar';
 const rock=paint({color:'#8a8478'}),grn=PM('#3a8a4a');
 const pao=new THREE.Mesh(new THREE.SphereGeometry(1,40,28),rock);pao.scale.set(14,PAO.h,13);pao.position.set(PAO.x,0,PAO.z);pao.rotation.z=-.16;pao.castShadow=true;scene.add(pao);
 const ur=new THREE.Mesh(new THREE.SphereGeometry(1,36,24),rock);ur.scale.set(22,URCA.h,18);ur.position.set(URCA.x,0,URCA.z);ur.castShadow=true;scene.add(ur);
 for(let i=0;i<40;i++){const a=i/40*6.28;const m=add(new THREE.SphereGeometry(1,10,8),grn,[PAO.x+Math.cos(a)*13.5,2+((i*7)%5),PAO.z+Math.sin(a)*12.5]);m.scale.set(3,3.5+((i*3)%4),3)}
 for(let i=0;i<50;i++){const a=i/50*6.28;const m=add(new THREE.SphereGeometry(1,10,8),grn,[URCA.x+Math.cos(a)*19,4+((i*5)%7),URCA.z+Math.sin(a)*15]);m.scale.set(4,5+((i*3)%5),4)}
 const p1=new THREE.Vector3(URCA.x+4,URCA.h-.5,URCA.z),p2=new THREE.Vector3(PAO.x-2,PAO.h-1,PAO.z),mid=p1.clone().lerp(p2,.5),len=p1.distanceTo(p2);
 const cab=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,len,6),PM('#2a2a30'));cab.position.copy(mid);cab.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),p2.clone().sub(p1).normalize());scene.add(cab);
 RJ_C={p1,p2};
 // city shore + far hills
 const N=260,b=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),paint({color:'#ffffff'}),N);const C=new THREE.Color();for(let i=0;i<N;i++){const x=RJX-260+i*2.1,h=4+((i*37)%9)*1.6;_m4.compose(new THREE.Vector3(x,h/2,-165-((i*13)%4)*3),_q.set(0,0,0,1),new THREE.Vector3(1.9,h,3));b.setMatrixAt(i,_m4);C.set(['#f4f0e8','#e8e0d0','#f8e8d8','#dde8f0'][i%4]);b.setColorAt(i,C)}scene.add(b);
 for(let i=0;i<9;i++){const m=add(new THREE.SphereGeometry(1,20,14),PM('#2f7a44'),[RJX-280+i*70,0,-210-((i*7)%3)*12]);m.scale.set(45,30+((i*11)%5)*8,30)}
 add(new THREE.PlaneGeometry(600,14),paint({color:'#f4e4b8'}),[RJX-40,.05,-150],[-Math.PI/2,0,0],false)}
var RJ_C;
// ================= EVEREST (EVX): sea of clouds + snowy peaks =================
const EVX=17000;{const ct=tex(512,512,(g,w,h)=>{g.fillStyle='#eef4ff';g.fillRect(0,0,w,h);for(let i=0;i<70;i++){const x=Math.random()*w,y=Math.random()*h,r=30+Math.random()*60;const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,2*r,2*r)}for(let i=0;i<40;i++){const x=Math.random()*w,y=Math.random()*h,r=20+Math.random()*40;const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(190,205,235,.6)');gr.addColorStop(1,'rgba(190,205,235,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,2*r,2*r)}},[1,1]);ct.wrapS=ct.wrapT=THREE.RepeatWrapping;ct.repeat.set(40,40);
 add(new THREE.PlaneGeometry(2400,2400),new THREE.MeshStandardMaterial({map:ct,roughness:1}),[EVX,0,0],[-Math.PI/2,0,0],false).name='nuvens';
 const rk=paint({color:'#6a6a7a'}),sn=paint({color:'#ffffff'});const peak=(x,z,h,r)=>{const m=new THREE.Mesh(new THREE.ConeGeometry(r,h,7,1),rk);m.position.set(x,h/2-6,z);m.rotation.y=x;m.castShadow=true;scene.add(m);const s=new THREE.Mesh(new THREE.ConeGeometry(r*.2,h*.2,7,1),sn);s.position.set(x,h-6-h*.1+.02,z);s.rotation.y=x;scene.add(s)};
 peak(EVX-6.5,-3,4.3+6,6.5);peak(EVX+8,-9,2.6+6,5);peak(EVX-18,-16,2.2+6,6);peak(EVX+20,-22,3.0+6,6.5);peak(EVX-32,-34,2.5+6,7);peak(EVX+3,-40,3.2+6,7);peak(EVX+38,-46,2+6,7);peak(EVX-50,-60,3.4+6,8);
 for(let i=0;i<26;i++){const m=add(new THREE.SphereGeometry(1,16,10),new THREE.MeshStandardMaterial({color:'#ffffff',roughness:1}),[EVX-60+((i*41)%120),.4,-6-((i*29)%60)]);m.scale.set(4+(i%3)*2,1.2+(i%2),3+(i%4))}}
// ================= PARAGUAY (PYX): welcome sign in the rain =================
const PYX=19000;{add(new THREE.PlaneGeometry(300,300),paint({color:'#4a8a4a'}),[PYX,0,0],[-Math.PI/2,0,0],false);add(new THREE.PlaneGeometry(300,7),paint({color:'#3a3a44'}),[PYX,.02,3.5],[-Math.PI/2,0,0],false);
 const st=tex(1024,512,(g,w,h)=>{g.fillStyle='#ffffff';rr(g,8,8,w-16,h-16,30);g.fill();g.lineWidth=14;g.strokeStyle='#1e3a8a';g.stroke();g.fillStyle='#d52b1e';g.fillRect(60,60,300,60);g.fillStyle='#ffffff';g.fillRect(60,120,300,60);g.fillStyle='#0038a8';g.fillRect(60,180,300,60);g.strokeStyle='#222';g.lineWidth=3;g.strokeRect(60,60,300,180);
  g.fillStyle='#1e3a8a';g.textAlign='left';g.textBaseline='middle';g.font='700 64px Poppins';g.fillText('BIENVENIDOS A',390,110);g.font='400 150px Anton';g.fillText('PARAGUAY',390,215);g.font='700 44px Poppins';g.textAlign='center';g.fillText('Bienvenidos · Bem-vindos',w/2,400)});
 for(const s of[-1,1])box(.25,3.6,.25,PM('#8a8a94'),[PYX+s*2.6,1.8,-2.2]);box(6.0,3.0,.15,PM('#ffffff'),[PYX,3.6,-2.2]);add(new THREE.PlaneGeometry(5.9,2.9),new THREE.MeshBasicMaterial({map:st,toneMapped:false,color:new THREE.Color(.82,.82,.86)}),[PYX,3.6,-2.11],[0,0,0],false);
 for(const [x,z] of[[-7,-5],[6.5,-6],[-11,-9],[11,-10],[-3,-14],[4,-16]]){cyl(.15,.2,2.4,PM('#6a4a28'),[PYX+x,1.2,z],8);for(let i=0;i<4;i++)add(new THREE.SphereGeometry(1,12,8),PM('#2f7a3a'),[PYX+x+Math.cos(i*1.6)*.6,3+(i%2)*.5,z+Math.sin(i*1.6)*.4])}
 const cm=new THREE.MeshStandardMaterial({color:'#6a7080',roughness:1});for(let i=0;i<18;i++){const m=add(new THREE.SphereGeometry(1,14,10),cm,[PYX-9+i*1.1,9+((i*7)%3)*.5,-4+((i*5)%4)]);m.scale.set(2.2,1.4,2)}
 L.rain({count:1400,from:[PYX-9,0,-8],to:[PYX+9,9,7],length:.5,speed:11,colour:'#cfe0ff',opacity:.7});
 for(const [x,z,r] of[[-1.5,1,1.2],[2,2.5,.9],[3.5,-.5,.7]])add(new THREE.CircleGeometry(r,24),new THREE.MeshStandardMaterial({color:'#8ab0d8',roughness:.05,metalness:.3}),[PYX+x,.03,z],[-Math.PI/2,0,0],false)}
// ================= STRATOSPHERE (SPX): Earth curving below =================
const SPX=21000;{const et=tex(2048,1024,(g,w,h)=>{g.fillStyle='#2a6ac8';g.fillRect(0,0,w,h);for(let i=0;i<26;i++){const x=Math.random()*w,y=h*.2+Math.random()*h*.6;g.fillStyle=['#4aa85a','#6ab85a','#b89a5a','#3a9a4a'][i%4];g.beginPath();for(let k=0;k<14;k++){const a=k/14*6.283,r=(60+Math.random()*120)*(1+(i%3)*.5);g.lineTo(x+Math.cos(a)*r*1.6,y+Math.sin(a)*r)}g.fill()}
  for(let i=0;i<120;i++){const x=Math.random()*w,y=Math.random()*h,r=20+Math.random()*60;const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(255,255,255,.95)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.save();g.translate(x,y);g.scale(2.2,.7);g.translate(-x,-y);g.fillRect(x-r,y-r,2*r,2*r);g.restore()}});
 const e=new THREE.Mesh(new THREE.SphereGeometry(600,96,64),new THREE.MeshStandardMaterial({map:et,roughness:.9}));e.position.set(SPX,-600,0);e.rotation.set(.3,0,.2);e.receiveShadow=true;scene.add(e);
 const at=new THREE.Mesh(new THREE.SphereGeometry(603,64,48),new THREE.MeshBasicMaterial({color:'#7ac8ff',transparent:true,opacity:.28,side:THREE.BackSide,depthWrite:false,fog:false}));at.position.set(SPX,-600,0);scene.add(at);
 L.dust(500,[SPX-500,60,-700],[SPX+500,600,-300],'#ffffff',1.6,.8)}
// ================= MACRO (MCX): your house next to a grain of rice =================
const MCX=23000;const MH={x:MCX,z:0};
{const gt=tex(512,512,(g,w,h)=>{g.fillStyle='#7a9a4a';g.fillRect(0,0,w,h);for(let i=0;i<1500;i++){g.fillStyle=['#6a8a3a','#8aaa5a','#5a7a34','#9a8a5a'][i%4];g.fillRect(Math.random()*w,Math.random()*h,3,3)}},[1,1]);gt.wrapS=gt.wrapT=THREE.RepeatWrapping;gt.repeat.set(10,10);
 add(new THREE.PlaneGeometry(40,40),paint({map:gt}),[MCX,0,0],[-Math.PI/2,0,0],false);
 const bl=new THREE.InstancedMesh(new THREE.ConeGeometry(.03,1,5),paint({color:'#4a9a3a'}),420);for(let i=0;i<420;i++){const a=i*2.399,r=.9+3.5*((i*0.618)%1);const h=.35+.7*((i*37)%10)/10;const bz=Math.sin(a)*r*.8-1,bx=Math.cos(a)*r;if(bz>-.45&&bx>-1.2&&bx<1.8){_m4.makeScale(0,0,0);bl.setMatrixAt(i,_m4);continue}_q.setFromEuler(new THREE.Euler(((i*13)%7-3)*.05,0,((i*7)%5-2)*.07));_m4.compose(new THREE.Vector3(MCX+Math.cos(a)*r,h/2,Math.sin(a)*r*.8-1),_q,new THREE.Vector3(1+((i*3)%3)*.4,h,1));bl.setMatrixAt(i,_m4)}scene.add(bl);
 const g=grpAt(MCX,0,0);P3(g,_B,PM('#f4e4c4'),[0,.15,0],[.42,.3,.36]);const sh=new THREE.Shape();sh.moveTo(-.25,0);sh.lineTo(.25,0);sh.lineTo(0,.18);sh.lineTo(-.25,0);const rf=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:.42,bevelEnabled:false}),PM('#c8503a'));rf.position.set(0,.3,-.21);rf.castShadow=true;g.add(rf);
 P3(g,_B,PM('#8a5030'),[-.1,.08,.182],[.08,.15,.01]);const wm=new THREE.MeshBasicMaterial({color:new THREE.Color('#ffe08a').multiplyScalar(1.3),toneMapped:false});const wn=new THREE.Mesh(new THREE.PlaneGeometry(.1,.08),wm);wn.position.set(.09,.18,.187);g.add(wn);P3(g,_B,PM('#ffffff'),[.09,.18,.181],[.12,.1,.004]);
 P3(g,_B,PM('#a8a8a8'),[.13,.36,-.05],[.05,.12,.05]);
 const rice=new THREE.Mesh(new THREE.SphereGeometry(1,24,16),PM('#fbf6ea',{roughness:.5}));rice.scale.set(.36,.11,.13);rice.position.set(MCX+.56,.11,.12);rice.rotation.y=-.35;rice.castShadow=true;scene.add(rice)}
// ---------- extra people for the selfie line ----------
const QN=['kevin_celular_muitofeliz','fem_valentina_celular_feliz','fem_lara_feliz','ag_feliz','fem_lia_feliz','fem_bia_feliz','kevin_celular_surpreso','fem_valentina_celular_muitofeliz','fem_lara_muitofeliz'];
const QPRE=['kevin_celular','fem_valentina_celular','fem_lara','ag','fem_lia','fem_bia','kevin_celular','fem_valentina_celular','fem_lara'];
QN.forEach((n,i)=>{HT['q'+i]=1.95;mkActor('q'+i,n,.8)}); // figurantes da fila (só aparecem se as imagens existirem)
// ---------- set functions ----------
function casaS(){scene.fog.color.set('#fff2e0');scene.fog.density=.012;scene.background.set('#fff2e0');HEMI.color.set('#fff8ee');HEMI.groundColor.set('#b88a5a');HEMI.intensity=1.15;sun.color.set('#fff0d8');sun.intensity=1.55;shadowBox(HX,0,-1,8,40);sun.position.set(HX-3,9,7)}
function ruaS(){scene.fog.color.set('#cfe8ff');scene.fog.density=.006;scene.background.set('#bfe0ff');HEMI.color.set('#fff8ee');HEMI.groundColor.set('#8a8a7a');HEMI.intensity=1.1;sun.color.set('#fff0d8');sun.intensity=1.7;shadowBox(RX+10,0,0,26,90);sun.position.set(RX-4,30,22);sky(RX+10,0,'#3a82e0','#cfe8ff','#a0a8b0')}
function bairro(cx){outdoor(cx,0,'#cfe8ff',.0022,'#fff8ee','#6a8a5a',1.1,'#fff0d8',1.7,40);sky(cx,0,'#3a82e0','#d8ecff','#a8c890')}
function rio(){outdoor(RJX-20,-40,'#d8ecff',.0016,'#fff8ee','#4a7aa0',1.1,'#fff0d0',1.8,80);sky(RJX,0,'#2a72d8','#e0f0ff','#2a8ad0')}
function everest(){outdoor(EVX,-10,'#dfeeff',.004,'#ffffff','#a0b0d0',1.15,'#fff6e8',1.9,40);sky(EVX,0,'#1a4ab8','#cfe6ff','#eef4ff')}
function paraguai(){outdoor(PYX,0,'#7a8494',.02,'#c8d0e0','#4a5a4a',.95,'#c8d0e0',.6,16);sky(PYX,0,'#4a5262','#8a94a4','#4a5a4a')}
function strato(){outdoor(SPX,0,'#0a1430',.0003,'#c8d8ff','#2a4a8a',1.0,'#fff4e0',1.9,50);sky(SPX,0,'#02040e','#2a5ab8','#1a3a8a')}
function macro(){outdoor(MCX,0,'#d8ecff',.01,'#fff8ee','#6a8a4a',1.1,'#fff0d8',1.6,4);sky(MCX,0,'#5a9ae8','#e0f0ff','#7a9a4a')}

// ---------- rua: big ground + a city behind the street (for the giant shots) ----------
{scene.children.filter(o=>o.geometry&&o.geometry.parameters&&o.geometry.parameters.width===60&&o.geometry.parameters.height===30).forEach(o=>o.visible=false);
 add(new THREE.PlaneGeometry(900,900),paint({color:'#b8b0a0'}),[RX+10,-.02,0],[-Math.PI/2,0,0],false);
 const N=1500,hb=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),paint({color:'#ffffff'}),N),hr=new THREE.InstancedMesh(new THREE.ConeGeometry(.78,1,4),paint({color:'#ffffff'}),N);hb.castShadow=hr.castShadow=true;
 const cols=['#f4d8b0','#f8e8d0','#a8d0f0','#f0b8b8','#c8e8b8','#f8d878','#e8c8f0'],rcol=['#c8503a','#b84030','#8a4a2a','#d86a3a'];let n=0;const C=new THREE.Color();
 for(let x=-260;x<=280&&n<N;x+=10)for(let z=-260;z<=-8&&n<N;z+=10){const wx=RX+x+((x*z)%4),wz=z-((x+z)%3);const w=5+((x*7+z*3)%3+3)%3,h=4+((x*3+z*5)%4+4)%4*1.8,d=6;
  _m4.compose(new THREE.Vector3(wx,h/2,wz),_q.set(0,0,0,1),new THREE.Vector3(w,h,d));hb.setMatrixAt(n,_m4);C.set(cols[Math.abs(x*3+z)%cols.length]);hb.setColorAt(n,C);
  _q.setFromEuler(new THREE.Euler(0,Math.PI/4,0));_m4.compose(new THREE.Vector3(wx,h+1.0,wz),_q,new THREE.Vector3(w*.95,2,d*.95));hr.setMatrixAt(n,_m4);C.set(rcol[Math.abs(x+z)%4]);hr.setColorAt(n,C);n++}
 hb.count=hr.count=n;scene.add(hb,hr)}
