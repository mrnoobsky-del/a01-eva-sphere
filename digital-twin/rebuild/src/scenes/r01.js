export async function createScene(ctx){
 const {THREE,root}=ctx;const mat=(c,r=.8)=>new THREE.MeshStandardMaterial({color:c,roughness:r});
 const wall=mat("#eeeae0"),floor=mat("#b9a98f"),wood=mat("#987b5c"),blue=mat("#3d3bdc"),dark=mat("#3d463c"),white=mat("#f7f5ed");
 const add=(g,m,x,y,z)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;root.add(o);return o};
 add(new THREE.BoxGeometry(9,.18,8),floor,0,-.1,0);
 add(new THREE.BoxGeometry(9,3,.18),wall,0,1.5,-4);
 add(new THREE.BoxGeometry(.18,3,8),wall,-4.5,1.5,0);
 add(new THREE.BoxGeometry(.18,3,8),wall,4.5,1.5,0);
 add(new THREE.BoxGeometry(3,3,.18),wall,-3,1.5,4);
 add(new THREE.BoxGeometry(3,3,.18),wall,3,1.5,4);
 add(new THREE.BoxGeometry(3,.25,.18),wall,0,2.875,4);
 add(new THREE.BoxGeometry(2.7,.12,2.7),wood,-2.4,.12,-1.9);
 add(new THREE.BoxGeometry(2.3,.5,1.2),white,-2.4,.5,-1.9);
 add(new THREE.BoxGeometry(1.1,.08,.65),wood,1.4,.8,-1.2);
 add(new THREE.BoxGeometry(.75,.7,.75),blue,1.4,.35,-1.2);
 add(new THREE.BoxGeometry(1.6,1.05,.12),dark,2.9,.55,-3.1);
 add(new THREE.BoxGeometry(1.5,.06,.9),wood,-2.6,.65,1.4);
 add(new THREE.BoxGeometry(1.1,.65,.08),white,-2.6,1.05,1.4);
 add(new THREE.HemisphereLight("#fffdf4","#b6aa99",2.2));
 const sun=new THREE.DirectionalLight("#fff1d9",1.8);sun.position.set(-3,7,5);sun.castShadow=true;root.add(sun);
 const portals=[{id:"A01-PORTAL-R01-ATRIUM",target:"A01-L00-ATRIUM",entry:"return",label:"Вернуться в галерею",position:new THREE.Vector3(0,1.2,3.5),radius:2.2}];
 return {id:"A01-L03-D01-R01",title:"R-01 · Genkan Living",home:{position:new THREE.Vector3(0,1.65,1.1),target:new THREE.Vector3(0,1.5,3.4)},portals,getNearbyPortal(pos){return portals.find(p=>pos.distanceTo(p.position)<p.radius)||null},update(){},isRunning(){return false},getState(){return {scene:this.id}},dispose(){root.clear()}};
}