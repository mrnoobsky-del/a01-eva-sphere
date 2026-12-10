export async function createScene(ctx){
 const {THREE,root}=ctx;const mats={floor:new THREE.MeshStandardMaterial({color:"#c8c7bd",roughness:.9}),wall:new THREE.MeshStandardMaterial({color:"#eeeee7",roughness:.85}),trim:new THREE.MeshStandardMaterial({color:"#a9b09f",roughness:.65}),door:new THREE.MeshStandardMaterial({color:"#3f4b3e",roughness:.55}),glass:new THREE.MeshStandardMaterial({color:"#9eb8b0",roughness:.25,metalness:.1})};
 const add=(g,m,x,y,z,cast=true)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=true;root.add(o);return o};
 const floor=add(new THREE.BoxGeometry(12,.2,12),mats.floor,0,-.1,0,false);
 const h=3.2,w=12,t=.22;
 add(new THREE.BoxGeometry(w,h,t),mats.wall,0,h/2,-6);
 add(new THREE.BoxGeometry(3,h,t),mats.wall,-4.5,h/2,6);
 add(new THREE.BoxGeometry(3,h,t),mats.wall,4.5,h/2,6);
 add(new THREE.BoxGeometry(6,.35,t),mats.wall,0,h-.175,6);
 add(new THREE.BoxGeometry(t,h,w),mats.wall,-6,h/2,0);
 add(new THREE.BoxGeometry(t,h,w),mats.wall,6,h/2,0);
 add(new THREE.BoxGeometry(2.8,.12,2.8),mats.trim,0,.08,0,false);
 add(new THREE.BoxGeometry(1.9,2.75,.1),mats.door,0,1.42,5.82);
 add(new THREE.BoxGeometry(1.6,2.35,.04),mats.glass,0,1.45,5.74);
 const light=new THREE.HemisphereLight("#ffffff","#a5a99d",2.1);root.add(light);const sun=new THREE.DirectionalLight("#fff4df",2.3);sun.position.set(-3,8,4);sun.castShadow=true;root.add(sun);
 const portals=[{id:"A01-PORTAL-ATRIUM-R01",target:"A01-L03-D01-R01",entry:"genkan",label:"Войти в жилую дольку",position:new THREE.Vector3(0,1.2,5.5),radius:2.4}];
 return {id:"A01-L00-ATRIUM",title:"Галерея · вход в жилую дольку",home:{position:new THREE.Vector3(0,1.7,1.2),target:new THREE.Vector3(0,1.5,5.2)},portals,getNearbyPortal(pos){return portals.find(p=>pos.distanceTo(p.position)<p.radius)||null},update(){},isRunning(){return false},getState(){return {scene:this.id}},dispose(){root.clear()}};
}