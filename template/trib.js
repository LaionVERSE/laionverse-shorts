// ===== tribunal (TX=600) =====
const TX=600;
const wood=paint({color:'#8a5a32'}),woodD=paint({color:'#5e3a1e'}),woodL=paint({color:'#b07a48'});
{const wt=tex(1024,512,(g,w,h)=>{g.fillStyle='#c89a62';g.fillRect(0,0,w,h);brush(g,w,h,'#d4a870',220,40,.3);for(let x=0;x<w;x+=86)line(g,x,0,x,h*.62,5,'#7a4e2a');g.fillStyle='#7a4e2a';g.fillRect(0,h*.62,w,h*.38);for(let x=0;x<w;x+=170){g.strokeStyle='#5a361a';g.lineWidth=6;g.strokeRect(x+14,h*.66,140,h*.28)}line(g,0,h*.62,w,h*.62,10,'#3a2210')},[2,1]);
 const m=paint({map:wt});add(new THREE.PlaneGeometry(12,5.5),m,[TX,2.75,-4.6],[0,0,0],false);add(new THREE.PlaneGeometry(14,5.5),m,[TX-5.5,2.75,1.5],[0,Math.PI/2,0],false);add(new THREE.PlaneGeometry(14,5.5),m,[TX+5.5,2.75,1.5],[0,-Math.PI/2,0],false);
 const ft=tex(512,512,(g,w,h)=>{for(let y=0;y<8;y++)for(let x=0;x<8;x++){g.fillStyle=(x+y)%2?'#7a2a2a':'#efe2c8';g.fillRect(x*64,y*64,64,64)}});ft.wrapS=ft.wrapT=THREE.RepeatWrapping;ft.repeat.set(6,7);
 add(new THREE.PlaneGeometry(12,14),paint({map:ft}),[TX,0,1.5],[-Math.PI/2,0,0],false).name='piso';add(new THREE.PlaneGeometry(12,14),paint({color:'#f4ead8'}),[TX,5.5,1.5],[Math.PI/2,0,0],false);
 // windows with Paris light
 for(const x of[-3.6,3.6]){box(1.5,2.4,.08,woodD,[TX+x,2.9,-4.55]);const wm=new THREE.MeshBasicMaterial({color:new THREE.Color('#bfe2ff').multiplyScalar(1.2),toneMapped:false});add(new THREE.PlaneGeometry(1.3,2.2),wm,[TX+x,2.9,-4.5],[0,0,0],false);box(1.3,.06,.06,woodD,[TX+x,2.9,-4.48]);box(.06,2.2,.06,woodD,[TX+x,2.9,-4.48])}
 // judge platform + bench (judge stands BEHIND the bench, on the platform)
 nm(box(3.8,.6,1.6,woodD,[TX,.3,-3.75],.03),'plataforma juiz');
 nm(box(3.4,1.45,.14,wood,[TX,.725,-2.78],.03),'bancada frente');nm(box(3.6,.1,.75,woodL,[TX,1.5,-3.0],.02),'bancada tampo');
 for(const x of[-1.65,1.65])nm(box(.14,1.45,.7,wood,[TX+x,.725,-3.1],.02),'bancada lado');
 const seal=tex(256,256,(g,w,h)=>{g.fillStyle='#f2c230';g.beginPath();g.arc(128,128,120,0,7);g.fill();g.lineWidth=10;g.strokeStyle='#7a4e10';g.stroke();g.fillStyle='#7a4e10';g.font='400 120px Anton';g.textAlign='center';g.textBaseline='middle';g.fillText('⚖',128,134)});
 add(new THREE.CircleGeometry(.34,32),new THREE.MeshBasicMaterial({map:seal,toneMapped:false,color:new THREE.Color(.9,.9,.9)}),[TX,.85,-2.70],[0,0,0],false);
 // flags (France + court)
 const fr=tex(300,200,(g,w,h)=>{g.fillStyle='#1e3a5a';g.fillRect(0,0,w,h);g.fillStyle='#f2c230';g.fillRect(0,h*.42,w,h*.16);g.beginPath();g.arc(w/2,h/2,46,0,7);g.fill();g.fillStyle='#1e3a5a';g.font='400 56px Anton';g.textAlign='center';g.textBaseline='middle';g.fillText('L',w/2,h/2+3)});
 for(const x of[-2.4,2.4]){cyl(.03,.03,2.8,paint({color:'#d8b050'}),[TX+x,1.4,-4.3],8);add(new THREE.PlaneGeometry(.75,.5),paint({map:fr,side:THREE.DoubleSide}),[TX+x+.39,2.5,-4.3],[0,0,0])}
 // audience benches
 for(let i=0;i<2;i++)nm(box(2.8,.45,.4,woodD,[TX,.22,2.0+i*1.1],.03),'banco plateia');
}
// gavel
const GAVEL=grpAt(TX+.75,1.56,-3.05);{const hd=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,.26,14),woodD);hd.rotation.z=Math.PI/2;const hn=new THREE.Mesh(new THREE.CylinderGeometry(.022,.022,.4,8),wood);hn.rotation.x=Math.PI/2;const piv=new THREE.Group();piv.add(hd,hn);hd.position.z=.38;hn.position.z=.18;GAVEL.add(piv);GAVEL.userData.piv=piv;hd.castShadow=hn.castShadow=true;nm(GAVEL,'martelo')}
nm(box(.3,.05,.3,woodD,[TX+.75,1.57,-2.72],.02),'base martelo');
// réu box (left) with a door in front
const REU={x:TX-1.35,z:-1.15};
nm(box(.1,.95,1.3,wood,[TX-2.15,.475,-1.15],.02),'reu lado');nm(box(.1,.95,1.3,wood,[TX-.55,.475,-1.15],.02),'reu lado');
const RDOOR=grpAt(TX-2.08,0,-.45);{const d=new THREE.Mesh(new RoundedBoxGeometry(1.45,.95,.1,2,.02),woodL);d.position.set(.735,.475,0);d.castShadow=true;RDOOR.add(d);nm(RDOOR,'reu porta')}
// lawyer table (right)
const VAL={x:TX+1.35,z:-1.25};
nm(box(1.5,.08,.62,woodL,[TX+1.35,.82,-.5],.02),'mesa advogada');for(const [x,z] of[[-.65,-.24],[.65,-.24],[-.65,.24],[.65,.24]])cyl(.035,.035,.8,woodD,[TX+1.35+x,.4,-.5+z],8);
nm(box(1.5,.7,.04,woodD,[TX+1.35,.45,-.21],.01),'mesa frente');
// easel board (ficha)
const [fbc,fbx,fbT]=canvasTex(900,1100);
const BOARD=grpAt(TX+2.75,0,-2.2);{BOARD.rotation.y=-.42;for(const [x,r] of[[-.55,.12],[.55,-.12]]){const l=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,2.4,8),woodD);l.position.set(x,1.15,0);l.rotation.z=r;l.castShadow=true;BOARD.add(l)}const bl=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,2.2,8),woodD);bl.position.set(0,1.1,-.35);bl.rotation.x=-.3;BOARD.add(bl);
 const b=new THREE.Mesh(new THREE.BoxGeometry(1.5,1.85,.05),woodD);b.position.set(0,1.75,.05);b.castShadow=true;BOARD.add(b);const s=new THREE.Mesh(new THREE.PlaneGeometry(1.4,1.72),new THREE.MeshBasicMaterial({map:fbT,toneMapped:false,color:new THREE.Color(.94,.94,.94)}));s.position.set(0,1.75,.08);BOARD.add(s);nm(BOARD,'quadro ficha')}
let fbcur='';
const setBoard=(st,p=1,q=0)=>{const key=st+'|'+Math.round(p*60)+'|'+Math.round(q*60);if(key===fbcur)return;fbcur=key;const g=fbx,w=900,h=1100;g.fillStyle='#fffaf0';g.fillRect(0,0,w,h);g.textAlign='center';g.textBaseline='middle';
 g.fillStyle='#1e3a5a';g.fillRect(0,0,w,140);g.fillStyle='#ffd23a';g.font='400 92px Anton';g.fillText(st==='sent'?'SENTENÇA':'FICHA DA TORRE',w/2,74);
 const done=()=>{fbT.needsUpdate=true};if(st==='capa'){done();// folder cover with tower drawing
  g.strokeStyle='#a8743e';g.lineWidth=14;g.beginPath();g.moveTo(450,230);g.lineTo(300,900);g.moveTo(450,230);g.lineTo(600,900);g.stroke();g.lineWidth=8;for(let y=330;y<900;y+=70){const d=(y-230)*150/670;g.beginPath();g.moveTo(450-d,y);g.lineTo(450+d,y);g.stroke()}g.beginPath();g.arc(450,900,110,Math.PI,0);g.stroke();g.fillStyle='#1e3a5a';g.font='700 54px Poppins';g.fillText('TORRE EIFFEL',w/2,1010);fbT.needsUpdate=true;return}
 if(st==='sent'){g.fillStyle='#2a2a30';g.font='700 46px Poppins';g.textAlign='left';const L=['O réu THEO deverá','pintar a','TORRE EIFFEL','inteira.','','Ass.: Juiz Laion'];L.forEach((s,i)=>{g.font=(i===2?'400 110px Anton':'700 50px Poppins');g.fillStyle=i===2?'#c0302a':'#2a2a30';g.fillText(s,70,250+i*120)});
  if(p>0){g.strokeStyle='#ffd23a';g.globalAlpha=.55;g.lineWidth=70;g.beginPath();g.moveTo(60,490);g.lineTo(60+p*720,490);g.stroke();g.globalAlpha=1}
  if(q>0){g.save();g.translate(640,820);g.rotate(-.15);g.scale(.6+q*.4,.6+q*.4);g.fillStyle='#e8202a';g.font='400 170px Anton';g.textAlign='center';g.fillText('QUAL?',0,0);g.restore()}fbT.needsUpdate=true;return}
 // items list: st = 1,2,3,4 (how many items shown), p = progress of the newest
 const n=+st;g.textAlign='left';
 if(n>=1){g.fillStyle='#1e3a5a';g.font='400 64px Anton';g.fillText('1.',50,230);const v=n===1?Math.round(250000*eo(p)):250000;g.fillStyle='#c0302a';g.font='400 96px Anton';g.fillText(v.toLocaleString('pt-BR')+' m²',130,232);
  if(n===1&&q>0){const k=Math.round(35*q);for(let i=0;i<35;i++){const x=70+(i%7)*112,y=320+Math.floor(i/7)*38;g.fillStyle=i<k?'#4aa848':'#e8e0d0';g.fillRect(x,y,100,30);g.strokeStyle='#fff';g.lineWidth=3;g.strokeRect(x+4,y+4,92,22);g.beginPath();g.moveTo(x+50,y+4);g.lineTo(x+50,y+26);g.stroke()}g.fillStyle='#2a2a30';g.font='700 40px Poppins';g.fillText('= '+k+' campos de futebol',70,540)}
  else if(n>1){g.fillStyle='#2a2a30';g.font='700 40px Poppins';g.fillText('= 35 campos de futebol',130,310)}}
 if(n>=2){g.fillStyle='#1e3a5a';g.font='400 64px Anton';g.fillText('2.',50,420);g.fillStyle='#c0302a';g.font='400 96px Anton';g.fillText((n===2?Math.round(60*eo(p)):60)+' TONELADAS',130,422);g.fillStyle='#2a2a30';g.font='700 40px Poppins';g.fillText('de tinta',130,500)}
 if(n>=3){g.fillStyle='#1e3a5a';g.font='400 64px Anton';g.fillText('3.',50,620);const it=[['ROLO',0],['SPRAY',.33],['SÓ PINCEL',.75]];it.forEach(([s,t0],i)=>{if(n===3&&p<t0)return;const y=620+i*110;g.fillStyle=i<2?'#2a2a30':'#2a8a3a';g.font='400 80px Anton';g.fillText(s,130,y);if(i<2){g.strokeStyle='#e8202a';g.lineWidth=14;g.beginPath();g.moveTo(120,y-10);g.lineTo(130+g.measureText(s).width+10,y-10);g.stroke();g.fillStyle='#e8202a';g.fillText('✗',560,y)}else{g.fillStyle='#2a8a3a';g.fillText('✓',560,y)}})}
 if(n>=4){g.fillStyle='#8a6a3a';g.font='700 44px Poppins';g.fillText('desde 1889',130,960)}fbT.needsUpdate=true};
setBoard('capa');
// wall timer
const [tmc,tmx,tmT]=canvasTex(640,200);let tmcur='';
const setTimer=(s,col='#40ff70')=>{const k=s+col;if(k===tmcur)return;tmcur=k;const g=tmx;g.fillStyle='#0a0f14';g.fillRect(0,0,640,200);g.strokeStyle='#3a4a5a';g.lineWidth=10;g.strokeRect(5,5,630,190);g.font='400 150px Anton';g.textAlign='center';g.textBaseline='middle';g.shadowColor=col;g.shadowBlur=24;g.fillStyle=col;g.fillText(s,320,108);g.shadowBlur=0;tmT.needsUpdate=true};setTimer('00:05');

// handkerchief
const HANK=new THREE.Mesh(new THREE.PlaneGeometry(.3,.3,6,6),new THREE.MeshStandardMaterial({color:'#ffffff',side:THREE.DoubleSide}));HANK.castShadow=true;HANK.name='lenco';scene.add(HANK);
// confetti
const CONF=[];for(let i=0;i<70;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.06,.035),new THREE.MeshBasicMaterial({color:['#ffd23a','#e8202a','#2a6fd8','#43d17a','#ff7ad0'][i%5],side:THREE.DoubleSide}));m.visible=false;m.layers.set(2);scene.add(m);CONF.push(m)}
