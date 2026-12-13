/* EVA FACE -> AvatarZ runtime bridge, experimental v0.2.0.
 * Verified against AvatarZ GLB/Splat source structure. Revalidate on upstream updates.
 */
(function (root) {
  'use strict';
  const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, Number(v) || 0));
  const VALID = ['jawOpen','mouthSmileLeft','mouthSmileRight','mouthFrownLeft','mouthFrownRight','mouthStretchLeft','mouthStretchRight','mouthFunnel','mouthPressLeft','mouthPressRight','mouthLeft','mouthRight','browInnerUp','browOuterUpLeft','browOuterUpRight','browDownLeft','browDownRight','eyeBlinkLeft','eyeBlinkRight','eyeSquintLeft','eyeSquintRight','eyeWideLeft','eyeWideRight','noseSneerLeft','noseSneerRight'];
  const EMOTIONS = new Set(['neutral','warm','amused','concerned','surprised','thoughtful']);
  const STATES = new Set(['idle','active','listening','speaking','thinking']);
  function toAvatarZFrame(s) {
    s = s || {};
    const c = s.channels || {}, channels = {};
    for (const n of VALID) if ((!Array.isArray(s.validChannels) || s.validChannels.includes(n)) && Object.prototype.hasOwnProperty.call(c,n)) channels[n] = clamp(c[n]);
    const g=s.gaze||{}, p=s.headPose||{};
    return {version:'eva-avatarz-motion-bridge/0.2.0',timestamp:Number(s.timestamp)||0,channels,
      gaze:{x:clamp(g.x,-1,1),y:clamp(g.y,-1,1)},
      headPose:{yaw:clamp(p.yaw,-0.12,0.12),pitch:clamp(p.pitch,-0.1,0.1),roll:clamp(p.roll,-2.5,2.5)*Math.PI/180},
      state:STATES.has(s.state)?s.state:'idle',emotion:EMOTIONS.has(s.emotion)?s.emotion:'neutral'};
  }
  function connect({source,target,channelMix=1,onFrame}={}) {
    if(!source||typeof source.subscribe!=='function') throw new TypeError('EVA FACE source must expose subscribe(callback)');
    const renderer=target&&target.renderer?target.renderer:target, life=renderer&&renderer.life;
    if(!life||!life.weights||typeof life.frame!=='function'||typeof life.neckPose!=='function')
      throw new Error('Unsupported AvatarZ renderer. Expected GLB/Splat renderer exposing life.weights, life.frame() and life.neckPose().');
    const mix=clamp(channelMix), originalFrame=life.frame, originalNeckPose=life.neckPose;
    let latest=null,lastState='',lastEmotion='';
    const frameWrapper=function(v,dt) {
      const result=originalFrame.call(this,v,dt), f=latest;
      if(!f) return result;
      const w=this.weights;
      for(const [n,x] of Object.entries(f.channels)) w[n]=clamp((Number(w[n])||0)*(1-mix)+x*mix);
      const gx=clamp(f.gaze.x,-0.8,0.8), gy=clamp(f.gaze.y,-0.6,0.6);
      w.eyeLookInLeft=Math.max(0,gx); w.eyeLookOutLeft=Math.max(0,-gx);
      w.eyeLookOutRight=Math.max(0,gx); w.eyeLookInRight=Math.max(0,-gx);
      w.eyeLookUpLeft=w.eyeLookUpRight=Math.max(0,gy);
      w.eyeLookDownLeft=w.eyeLookDownRight=Math.max(0,-gy);
      if(target&&typeof target.setState==='function'&&f.state!==lastState){target.setState(f.state);lastState=f.state;}
      if(target&&typeof target.setEmotion==='function'&&f.emotion!==lastEmotion){target.setEmotion(f.emotion);lastEmotion=f.emotion;}
      if(typeof onFrame==='function') onFrame(f);
      return result;
    };
    const neckWrapper=function(bones) {
      const pose=originalNeckPose.call(this,bones), f=latest;
      if(!f||!pose) return pose;
      const key=bones&&bones.includes('head')?'head':Object.keys(pose).slice(-1)[0];
      if(key&&pose[key]) pose[key]=[pose[key][0]+f.headPose.pitch,pose[key][1]+f.headPose.yaw,pose[key][2]+f.headPose.roll];
      return pose;
    };
    life.frame=frameWrapper; life.neckPose=neckWrapper;
    const unsubscribe=source.subscribe(frame=>{latest=toAvatarZFrame(frame);});
    let connected=true;
    return Object.freeze({disconnect(){if(!connected)return;connected=false;if(typeof unsubscribe==='function')unsubscribe();if(life.frame===frameWrapper)life.frame=originalFrame;if(life.neckPose===neckWrapper)life.neckPose=originalNeckPose;latest=null;},get connected(){return connected;}});
  }
  root.EvaAvatarZBridge=Object.freeze({version:'0.2.0',validChannels:VALID.slice(),toAvatarZFrame,connect});
})(typeof window!=='undefined'?window:globalThis);
