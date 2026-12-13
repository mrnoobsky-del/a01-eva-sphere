/* EVA FACE -> AvatarZ motion contract bridge.
 * Requires the documented setExternalMotionFrame(frame) extension.
 * Does not patch globals or reach into AvatarZ private fields.
 */
(function (root) {
  'use strict';
  const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, Number(v) || 0));
  function toAvatarZFrame(source) {
    const s = source || {}, c = s.channels || {};
    const names = ['browDownLeft','browDownRight','browInnerUp','browOuterUpLeft','browOuterUpRight','cheekPuff','cheekSquintLeft','cheekSquintRight','eyeBlinkLeft','eyeBlinkRight','eyeLookDownLeft','eyeLookDownRight','eyeLookInLeft','eyeLookInRight','eyeLookOutLeft','eyeLookOutRight','eyeLookUpLeft','eyeLookUpRight','eyeSquintLeft','eyeSquintRight','eyeWideLeft','eyeWideRight','jawForward','jawLeft','jawOpen','jawRight','mouthClose','mouthDimpleLeft','mouthDimpleRight','mouthFrownLeft','mouthFrownRight','mouthFunnel','mouthLeft','mouthLowerDownLeft','mouthLowerDownRight','mouthPressLeft','mouthPressRight','mouthPucker','mouthRight','mouthRollLower','mouthRollUpper','mouthShrugLower','mouthShrugUpper','mouthSmileLeft','mouthSmileRight','mouthStretchLeft','mouthStretchRight','mouthUpperUpLeft','mouthUpperUpRight','noseSneerLeft','noseSneerRight','tongueOut'];
    const channels = Object.fromEntries(names.map(name => [name, clamp(c[name])]));
    const gaze = s.gaze || {x:0,y:0}, pose = s.headPose || {yaw:0,pitch:0,roll:0};
    return {
      version:'eva-avatarz-motion-bridge/0.1.0',
      timestamp:Number(s.timestamp)||0,
      channels,
      gaze:{x:clamp(gaze.x,-1,1),y:clamp(gaze.y,-1,1)},
      headPose:{yaw:clamp(pose.yaw,-.12,.12),pitch:clamp(pose.pitch,-.1,.1),roll:clamp(pose.roll,-2.5,2.5)},
      state:['idle','active','listening','speaking','thinking'].includes(s.state)?s.state:'idle',
      emotion:typeof s.emotion==='string'?s.emotion:'neutral'
    };
  }
  function connect({source,target,onFrame}={}) {
    if(!source||typeof source.subscribe!=='function') throw new TypeError('EVA FACE source must expose subscribe(callback)');
    if(!target||typeof target.setExternalMotionFrame!=='function') throw new Error('AvatarZ target needs the EVA setExternalMotionFrame extension; upstream public API does not currently expose external per-frame motion injection.');
    const unsubscribe=source.subscribe(frame=>{
      const mapped=toAvatarZFrame(frame);
      target.setExternalMotionFrame(mapped);
      if(typeof onFrame==='function') onFrame(mapped);
    });
    return Object.freeze({
      disconnect(){
        if(typeof unsubscribe==='function') unsubscribe();
        if(typeof target.clearExternalMotionFrame==='function') target.clearExternalMotionFrame();
      }
    });
  }
  root.EvaAvatarZBridge=Object.freeze({version:'0.1.0',toAvatarZFrame,connect});
})(typeof window!=='undefined'?window:globalThis);
