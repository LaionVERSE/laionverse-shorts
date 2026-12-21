// ===== door on the right wall of the court =====
const DOORX=TX+5.48,DOORZ=.9;
{nm(box(.12,2.35,.12,woodD,[DOORX,1.175,DOORZ-.62]),'batente');nm(box(.12,2.35,.12,woodD,[DOORX,1.175,DOORZ+.62]),'batente');nm(box(.12,.14,1.36,woodD,[DOORX,2.33,DOORZ]),'batente');
 const dk=new THREE.Mesh(new THREE.PlaneGeometry(1.12,2.2),new THREE.MeshBasicMaterial({color:'#1a1008'}));dk.position.set(DOORX+.01,1.1,DOORZ);dk.rotation.y=-Math.PI/2;scene.add(dk)}
const CDOOR=grpAt(DOORX-.02,0,DOORZ-.56);{const d=new THREE.Mesh(new RoundedBoxGeometry(.06,2.2,1.1,2,.02),woodL);d.position.set(0,1.1,.55);d.castShadow=true;CDOOR.add(d);P3(CDOOR,_S,PM('#d8b050',{metalness:.6}),[-.05,1.05,1.0],[.04,.04,.04]);nm(CDOOR,'porta')}
// wall clock (back wall)
const CLOCK=grpAt(TX-2.2,3.3,-4.55);{const ft=tex(512,512,(g,w,h)=>{g.fillStyle='#fffaf0';g.beginPath();g.arc(256,256,240,0,7);g.fill();g.lineWidth=22;g.strokeStyle='#5a361a';g.stroke();g.fillStyle='#2a2a30';g.font='400 64px Anton';g.textAlign='center';g.textBaseline='middle';for(let i=1;i<=12;i++){const a=i/12*Math.PI*2;g.fillText(String(i),256+Math.sin(a)*180,256-Math.cos(a)*180)}});
 const f=new THREE.Mesh(new THREE.CircleGeometry(.5,40),new THREE.MeshBasicMaterial({map:ft,toneMapped:false,color:new THREE.Color(.9,.9,.9)}));f.position.z=.06;CLOCK.add(f);P3(CLOCK,new THREE.CylinderGeometry(.54,.54,.1,40),PM('#5a361a'),[0,0,0],null,[Math.PI/2,0,0]);
 const hh=new THREE.Group(),mh=new THREE.Group();hh.position.z=mh.position.z=.08;CLOCK.add(hh,mh);P3(hh,_B,PM('#2a2a30'),[0,.13,0],[.04,.28,.01]);P3(mh,_B,PM('#c0302a'),[0,.19,.01],[.025,.4,.01]);P3(CLOCK,_S,PM('#2a2a30'),[0,0,.1],[.04,.04,.02]);CLOCK.userData={hh,mh};nm(CLOCK,'relogio')}
const setClock=h=>{CLOCK.userData.hh.rotation.z=-h/12*Math.PI*2;CLOCK.userData.mh.rotation.z=-h*Math.PI*2};
// water glass on the réu box rail
const GLASS=new THREE.Group();scene.add(GLASS);{P3(GLASS,new THREE.CylinderGeometry(.055,.045,.16,20,1,true),new THREE.MeshStandardMaterial({color:'#dff4ff',transparent:true,opacity:.35,side:THREE.DoubleSide,roughness:.05,depthWrite:false}),[0,.08,0]);const w=P3(GLASS,new THREE.CylinderGeometry(.05,.043,1,20),new THREE.MeshStandardMaterial({color:'#5ab0f0',transparent:true,opacity:.75,roughness:.1}),[0,.07,0],[1,.13,1]);GLASS.userData.w=w;nm(GLASS,'copo')}
const setGlass=lv=>{const w=GLASS.userData.w;w.scale.y=Math.max(.001,.13*lv);w.position.y=.005+.065*lv;w.visible=lv>.02};
// desk timer
const DESK=new THREE.Group();scene.add(DESK);{const b=new THREE.Mesh(new RoundedBoxGeometry(.34,.15,.12,2,.02),PM('#2a2a34'));b.position.y=.075;b.castShadow=true;DESK.add(b);const s=new THREE.Mesh(new THREE.PlaneGeometry(.3,.09),new THREE.MeshBasicMaterial({map:tmT,toneMapped:false}));s.position.set(0,.08,.061);DESK.add(s);nm(DESK,'relogio mesa')}
// big subscribe button
const BTN=new THREE.Group();scene.add(BTN);{P3(BTN,new THREE.CylinderGeometry(.16,.18,.06,32),PM('#2a2a34'),[0,.03,0]);const cap=P3(BTN,new THREE.CylinderGeometry(.12,.13,.07,32),PM('#e8202a',{emissive:'#500000'}),[0,.09,0]);BTN.userData.cap=cap;
 const lt=tex(512,128,(g,w,h)=>{g.fillStyle='#e8202a';rr(g,0,0,w,h,30);g.fill();g.fillStyle='#fff';g.font='400 84px Anton';g.textAlign='center';g.textBaseline='middle';g.fillText('INSCREVER',w/2,h/2+4)});const l=new THREE.Mesh(new THREE.PlaneGeometry(.4,.1),new THREE.MeshBasicMaterial({map:lt,toneMapped:false,transparent:true}));l.position.set(0,.05,.19);l.rotation.x=-.3;BTN.add(l);nm(BTN,'botao')}
