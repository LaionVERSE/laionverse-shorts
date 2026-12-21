// ===== casa do Theo (HX=1500): sofá, cadeira, mesa, geladeira, rede =====
const HX=1500;
{const wt=tex(1024,512,(g,w,h)=>{g.fillStyle='#f3d9a8';g.fillRect(0,0,w,h);for(let x=0;x<w;x+=64){g.fillStyle=(x/64)%2?'#efcf98':'#f6dfb2';g.fillRect(x,0,32,h*.7)}brush(g,w,h,'#f8e4bc',160,40,.2);g.fillStyle='#b87a4a';g.fillRect(0,h*.7,w,h*.3);line(g,0,h*.7,w,h*.7,10,'#7a4a28');for(let x=0;x<w;x+=128)line(g,x,h*.72,x,h,4,'#9a6038')},[3,1]);
 const m=paint({map:wt});{const sh=new THREE.Shape();sh.moveTo(-7.5,0);sh.lineTo(7.5,0);sh.lineTo(7.5,4.4);sh.lineTo(-7.5,4.4);sh.lineTo(-7.5,0);for(const x of[-2.6,3.0]){const hp=new THREE.Path();hp.moveTo(x-.75,1.75);hp.lineTo(x-.75,3.05);hp.lineTo(x+.75,3.05);hp.lineTo(x+.75,1.75);hp.lineTo(x-.75,1.75);sh.holes.push(hp)}
  const gw=new THREE.ShapeGeometry(sh);const pa=gw.attributes.position,uv=gw.attributes.uv;for(let i=0;i<pa.count;i++)uv.setXY(i,(pa.getX(i)+7.5)/15,pa.getY(i)/4.4);const wmsh=new THREE.Mesh(gw,m);wmsh.position.set(HX,0,-3.5);wmsh.receiveShadow=true;scene.add(wmsh)}add(new THREE.PlaneGeometry(9,4.4),m,[HX-7.5,2.2,1],[0,Math.PI/2,0],false);add(new THREE.PlaneGeometry(9,4.4),m,[HX+7.5,2.2,1],[0,-Math.PI/2,0],false);
 const ft=tex(1024,1024,(g,w,h)=>{g.fillStyle='#b07848';g.fillRect(0,0,w,h);brush(g,w,h,'#c08a58',300,50,.25);for(let i=0;i<=10;i++)line(g,0,i*h/10,w,i*h/10,5,'#6a4024');for(let j=0;j<10;j++)for(let i=0;i<3;i++){const x=((i+.5*(j%2))*w/3)%w;line(g,x,j*h/10,x,(j+1)*h/10,4,'#6a4024')}},[4,3]);
 add(new THREE.PlaneGeometry(15,9),paint({map:ft}),[HX,0,1],[-Math.PI/2,0,0],false).name='piso casa';add(new THREE.PlaneGeometry(15,9),paint({color:'#fff4e0'}),[HX,4.4,1],[Math.PI/2,0,0],false);
 // window with sky
 for(const x of[-2.6,3.0]){for(const [dx,dy,w,h] of[[0,.7,1.7,.1],[0,-.7,1.7,.1],[-.8,0,.1,1.5],[.8,0,.1,1.5]])box(w,h,.1,PM('#ffffff'),[HX+x+dx,2.4+dy,-3.46]);const wm=new THREE.MeshBasicMaterial({color:new THREE.Color('#9fd4ff').multiplyScalar(1.15),toneMapped:false});add(new THREE.PlaneGeometry(4,3.4),wm,[HX+x,2.4,-4.4],[0,0,0],false);box(1.5,.06,.06,PM('#ffffff'),[HX+x,2.4,-3.38]);box(.06,1.3,.06,PM('#ffffff'),[HX+x,2.4,-3.38]);
  for(const s of[-1,1])box(.35,1.9,.05,PM('#e84a5f'),[HX+x+s*1.0,2.35,-3.36])}
 // picture frames
 const ft2=tex(256,200,(g,w,h)=>{g.fillStyle='#4a9ad8';g.fillRect(0,0,w,h);g.fillStyle='#ffd24a';g.beginPath();g.arc(190,60,30,0,7);g.fill();g.fillStyle='#43a860';g.beginPath();g.moveTo(0,h);g.lineTo(80,90);g.lineTo(150,150);g.lineTo(210,100);g.lineTo(w,h);g.fill()});
 box(.9,.72,.05,PM('#7a4a28'),[HX-.4,2.6,-3.46]);add(new THREE.PlaneGeometry(.78,.6),new THREE.MeshBasicMaterial({map:ft2,toneMapped:false,color:new THREE.Color(.9,.9,.9)}),[HX-.4,2.6,-3.42],[0,0,0],false);
 // rug
 add(new THREE.CircleGeometry(2.2,48),paint({color:'#d85a6a'}),[HX-1.6,.012,-.6],[-Math.PI/2,0,0],false);add(new THREE.RingGeometry(1.8,1.95,48),paint({color:'#ffd24a'}),[HX-1.6,.016,-.6],[-Math.PI/2,0,0],false);
}
const HOME={sofa:{x:HX-4.2,y:.56,z:-1.75},chair:{x:HX-2.1,y:.53,z:-1.5},table:{x:HX-.2,y:.83,z:-1.6},fridge:{x:HX+1.9,y:1.9,z:-2.75}};
// sofa
{const s=HOME.sofa,c=PM('#3a7ad8'),cd=PM('#2a5aa8');nm(box(2.2,.36,1.0,cd,[s.x,.18,s.z-.05],.06),'sofa base');for(const dx of[-.52,.52])nm(box(1.0,.16,.9,c,[s.x+dx,.44,s.z],.07),'sofa almofada');nm(box(2.2,.8,.28,c,[s.x,.72,s.z-.6],.08),'sofa encosto');for(const dx of[-1.15,1.15])nm(box(.24,.62,1.0,cd,[s.x+dx,.41,s.z-.05],.08),'sofa braco');
 for(const dx of[-.6,.6])P3(scene,_B,PM(['#ffd24a','#43d17a'][dx>0?1:0]),[s.x+dx,.72,s.z-.36],[.42,.38,.12],[-.2,0,dx*.3]).name='sofa almofadinha'}
// chair
{const s=HOME.chair,w=PM('#c0784a'),wd=PM('#8a5030');nm(box(.56,.07,.56,w,[s.x,s.y-.035,s.z],.02),'cadeira assento');for(const [dx,dz] of[[-.24,-.24],[.24,-.24],[-.24,.24],[.24,.24]])nm(box(.05,s.y-.07,.05,wd,[s.x+dx,(s.y-.07)/2,s.z+dz]),'cadeira perna');nm(box(.56,.55,.05,w,[s.x,s.y+.3,s.z-.26],.02),'cadeira encosto')}
// table
{const s=HOME.table,w=PM('#d89a5a'),wd=PM('#8a5030');nm(box(1.5,.07,.95,w,[s.x,s.y-.035,s.z],.02),'mesa jantar');for(const [dx,dz] of[[-.66,-.4],[.66,-.4],[-.66,.4],[.66,.4]])nm(box(.07,s.y-.07,.07,wd,[s.x+dx,(s.y-.07)/2,s.z+dz]),'mesa perna');
 P3(scene,_C,PM('#ffffff'),[s.x-.35,s.y+.01,s.z+.1],[.16,.015,.16]).name='prato';P3(scene,_C,PM('#e8f4ff',{transparent:true,opacity:.6}),[s.x+.4,s.y+.08,s.z-.15],[.05,.16,.05]).name='copo mesa';P3(scene,_S,PM('#e84a5f'),[s.x+.1,s.y+.06,s.z-.25],[.07,.07,.07]).name='maca'}
// fridge
{const s=HOME.fridge,wt=PM('#f4f6fa'),gr=PM('#b8c0cc');nm(box(.95,s.y-.02,.8,wt,[s.x,(s.y-.02)/2,s.z],.06),'geladeira');box(.04,.5,.05,gr,[s.x-.36,1.35,s.z+.42],.02);box(.04,.35,.05,gr,[s.x-.36,.6,s.z+.42],.02);box(.93,.02,.02,gr,[s.x,1.08,s.z+.41]);
 const mg=['#e84a5f','#ffd24a','#43d17a','#2a9df4'];mg.forEach((c,i)=>P3(scene,_B,PM(c),[s.x+.1+(i%2)*.2,1.3+Math.floor(i/2)*.25,s.z+.41],[.1,.1,.02]))}
// tv + plant + lamp
{box(1.6,.9,.06,PM('#1a1a24'),[HX-4.2,2.3,-3.45],.02);const tt=tex(320,180,(g,w,h)=>{const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#5a2ab0');gr.addColorStop(1,'#e84a5f');g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='#fff';g.font='400 54px Anton';g.textAlign='center';g.textBaseline='middle';g.fillText('LAIONVERSE',w/2,h/2)});add(new THREE.PlaneGeometry(1.5,.8),new THREE.MeshBasicMaterial({map:tt,toneMapped:false,color:new THREE.Color(.85,.85,.85)}),[HX-4.2,2.3,-3.41],[0,0,0],false);
 cyl(.25,.2,.45,PM('#f4f4f8'),[HX-6.3,.22,-2.8],18);for(let i=0;i<8;i++){const l=add(new THREE.SphereGeometry(.22,14,10),PM('#3aa860'),[HX-6.3+Math.cos(i)*.18,.65+(i%3)*.18,-2.8+Math.sin(i)*.18]);l.scale.set(.6,1.4,.4);l.rotation.z=Math.cos(i)*.5}
 cyl(.03,.03,1.6,PM('#2a2a3a'),[HX+.9,.8,-3.0],8);const sh=add(new THREE.CylinderGeometry(.14,.3,.32,18),new THREE.MeshStandardMaterial({color:'#fff0c8',emissive:'#ffe0a0',emissiveIntensity:.8}),[HX+.9,1.7,-3.0]);
 const ll=new THREE.PointLight('#ffd890',2.0,5,1.5);ll.position.set(HX+.9,1.6,-2.8);scene.add(ll)}
// hammock between two posts (HX+4.6)
const RX_H=HX+4.6,RZ_H=-1.9;
for(const dx of[-1.35,1.35]){nm(box(.14,2.2,.14,PM('#8a5030'),[RX_H+dx,1.1,RZ_H],.02),'poste rede');box(.3,.06,.3,PM('#6a3a20'),[RX_H+dx,.03,RZ_H])}
const HAM=grpAt(RX_H,1.75,RZ_H);{const ht=tex(512,128,(g,w,h)=>{const C=['#e84a5f','#ffd24a','#2a9df4','#43d17a','#ff8a2a'];for(let i=0;i<10;i++){g.fillStyle=C[i%5];g.fillRect(0,i*h/10,w,h/10)}});
 const geo=new THREE.CylinderGeometry(.42,.42,2.0,32,1,true,Math.PI,Math.PI);const mh=new THREE.Mesh(geo,paint({map:ht,side:THREE.DoubleSide}));mh.rotation.z=Math.PI/2;mh.position.y=-.92;mh.scale.set(1,1,.75);mh.castShadow=true;mh.name='rede';HAM.add(mh);
 for(const s of[-1,1]){const r=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,1.0,6),PM('#f4ead8'));r.position.set(s*1.17,-.4,0);r.rotation.z=s*.62;HAM.add(r);const r2=r.clone();r2.position.z=.0;HAM.add(r2)}}
// "proibido tocar" floor warning (red stripes, additive)
const WARN=(()=>{const t=tex(512,512,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle='rgba(255,40,40,1)';g.lineWidth=46;for(let i=-8;i<12;i++){g.beginPath();g.moveTo(i*64,0);g.lineTo(i*64+512,h);g.stroke()}});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(5,5);
 const m=new THREE.Mesh(new THREE.PlaneGeometry(16,12),new THREE.MeshBasicMaterial({map:t,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false}));m.rotation.x=-Math.PI/2;m.layers.set(2);m.renderOrder=2;scene.add(m);return m})();
const warn=(x,z,a)=>{WARN.position.set(x,.02,z);WARN.material.opacity=a;WARN.visible=a>.01;WARN.material.map.offset.x=T_NOW*.15};
