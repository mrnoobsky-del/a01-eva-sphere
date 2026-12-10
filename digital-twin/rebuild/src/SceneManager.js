export class SceneManager{
 constructor(context){this.context=context;this.active=null;this.busy=false;this.history=[]}
 async open(sceneId,{entry="default",remember=true}={}){
  if(this.busy) return false;
  this.busy=true;this.context.setLoading(true);
  const previous=this.active;
  try{
   const manifest=this.context.manifest[sceneId];
   if(!manifest) throw new Error("Scene not found: "+sceneId);
   if(previous&&remember)this.history.push({id:previous.id,state:previous.getState?.()??{}});
   if(previous){previous.dispose?.();this.disposeRoot();this.active=null;}
   const module=await manifest.load();
   const api=await module.createScene(this.context);
   if(!api||api.id!==sceneId) throw new Error("Invalid scene contract");
   this.active=api;
   this.context.setSceneInfo(api);
   api.enter?.(entry);
   this.context.camera.position.copy(api.home.position);
   this.context.camera.lookAt(api.home.target);
   this.context.controls.target.copy(api.home.target);
   this.context.controls.update();
   this.context.invalidate();
   return true;
  }catch(error){
   this.context.notify("Не удалось открыть сцену. "+error.message);
   if(previous&&!this.active){
    try{const m=await this.context.manifest[previous.id].load();this.active=await m.createScene(this.context);this.active.restoreState?.(previous.state);this.context.setSceneInfo(this.active);this.context.invalidate()}catch{}
   }
   return false;
  }finally{this.busy=false;this.context.setLoading(false)}
 }
 async back(){
  const prev=this.history.pop();if(!prev)return false;
  return this.open(prev.id,{remember:false,entry:"return"});
 }
 update(dt,time){this.active?.update?.(dt,time)}
 isRunning(){return !!this.active?.isRunning?.()}
 dispose(){this.active?.dispose?.();this.disposeRoot();this.active=null;this.history=[]}
 disposeRoot(){
  const root=this.context.root;
  root.traverse(object=>{
   if(object.geometry)object.geometry.dispose();
   const materials=Array.isArray(object.material)?object.material:[object.material];
   for(const material of materials.filter(Boolean)){
    for(const value of Object.values(material))if(value?.isTexture)value.dispose();
    material.dispose();
   }
  });
  root.clear();
 }
}