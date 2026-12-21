// ===== helpers =====
const canvasTex=(w,h)=>{const c=document.createElement("canvas");c.width=w;c.height=h;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return [c,c.getContext("2d"),t]};
const grpAt=(x,y,z)=>{const g=new THREE.Group();g.position.set(x,y,z);scene.add(g);return g};
const nm=(o,n)=>{o.name=n;o.traverse(c=>{if(!c.name)c.name=n});return o};
const PM=(()=>{const c={};return (col,o)=>{const k=col+JSON.stringify(o||{});return c[k]||(c[k]=paint(Object.assign({color:col},o||{})))}})();
const P3=(par,geo,m,p,s,r)=>{const o=new THREE.Mesh(geo,m);o.position.set(...p);if(s)o.scale.set(...s);if(r)o.rotation.set(...r);o.castShadow=true;o.receiveShadow=true;par.add(o);return o};
const _S=new THREE.SphereGeometry(1,20,14),_C=new THREE.CylinderGeometry(1,1,1,16),_B=new THREE.BoxGeometry(1,1,1);
