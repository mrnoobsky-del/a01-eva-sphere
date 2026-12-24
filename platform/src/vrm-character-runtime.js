import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { VRMLoaderPlugin, VRMUtils } from "@pixiv/three-vrm";

const clamp = (value, min = 0, max = 1) => Math.max(min, Math.min(max, Number(value) || 0));

export const EVA_VRM_EXPRESSION_ALIASES = {
  jawOpen: "aa",
  mouthSmileLeft: "happy",
  mouthSmileRight: "happy",
  mouthFrownLeft: "sad",
  mouthFrownRight: "sad"
};

export function mapEvaChannelsToVrmExpressions(channels = {}) {
  const result = {};
  for (const [channel, expression] of Object.entries(EVA_VRM_EXPRESSION_ALIASES)) {
    if (Object.prototype.hasOwnProperty.call(channels, channel)) {
      result[expression] = Math.max(result[expression] || 0, clamp(channels[channel]));
    }
  }
  return result;
}

export function createEvaVrmLoader({ GLTFLoaderClass = GLTFLoader, pluginOptions = {} } = {}) {
  const loader = new GLTFLoaderClass();
  loader.register(parser => new VRMLoaderPlugin(parser, pluginOptions));
  return loader;
}

export class EvaVrmRuntime {
  constructor({
    THREE,
    scene,
    url,
    loader = createEvaVrmLoader(),
    characterId = "eva-character-main",
    position = [0, 0, 0],
    scale = 1,
    expressionSmoothing = 14,
    clipMap = {},
    onLoad = null,
    onError = null
  } = {}) {
    if (!THREE) throw new TypeError("EvaVrmRuntime requires the shared THREE namespace");
    if (!scene || typeof scene.add !== "function") throw new TypeError("A shared Three.js scene is required");
    if (!loader || typeof loader.loadAsync !== "function") throw new TypeError("A VRM-enabled GLTFLoader is required");
    if (!url) throw new TypeError("A VRM asset URL is required");
    this.THREE = THREE;
    this.scene = scene;
    this.url = url;
    this.loader = loader;
    this.characterId = characterId;
    this.position = position;
    this.scale = scale;
    this.expressionSmoothing = Math.max(1, Number(expressionSmoothing) || 14);
    this.clipMap = { ...clipMap };
    this.onLoad = onLoad;
    this.onError = onError;
    this.loadPromise = null;
    this.gltf = null;
    this.vrm = null;
    this.mixer = null;
    this.actions = new Map();
    this.currentAction = null;
    this.currentState = "idle";
    this.expressionTargets = new Map();
    this.expressionValues = new Map();
    this.gaze = { x: 0, y: 0 };
    this.lookTarget = null;
    this.disposed = false;
    this.animationTime = 0;
    this.poseBones = {};
    this.armRest = {};
    this.armPoseWeight = 1;
    this.stateElapsed = 0;
    this.motionTarget = null;
    this.turnTarget = null;
  }

  load() {
    if (this.disposed) return Promise.reject(new Error("EvaVrmRuntime is disposed"));
    if (this.loadPromise) return this.loadPromise;
    this.loadPromise = this.loader.loadAsync(this.url).then(gltf => {
      if (this.disposed) throw new Error("EvaVrmRuntime was disposed while loading");
      const vrm = gltf?.userData?.vrm;
      if (!vrm?.scene) throw new Error("The selected file is not a supported VRM asset");
      this.gltf = gltf;
      this.vrm = vrm;
      VRMUtils.rotateVRM0?.(vrm);
      vrm.scene.name = this.characterId;
      vrm.scene.scale.setScalar(this.scale);
      vrm.scene.position.set(...this.position);
      this.scene.add(vrm.scene);
      this._applyRestPose();
      this.lookTarget = new this.THREE.Object3D();
      this.lookTarget.position.set(this.position[0], this.position[1] + 1.5, this.position[2] + 2);
      this.scene.add(this.lookTarget);
      if (vrm.lookAt) vrm.lookAt.target = this.lookTarget;
      this.mixer = new this.THREE.AnimationMixer(vrm.scene);
      for (const clip of gltf.animations || []) this.actions.set(clip.name, this.mixer.clipAction(clip));
      this._playState(this.currentState, 0);
      this.onLoad?.(this.getDiagnostics());
      return this;
    }).catch(error => {
      this.loadPromise = null;
      this.onError?.(error);
      throw error;
    });
    return this.loadPromise;
  }

  _applyRestPose() {
    const humanoid = this.vrm?.humanoid;
    if (!humanoid) return;
    const names = ["hips", "spine", "chest", "neck", "head", "leftUpperArm", "rightUpperArm", "leftLowerArm", "rightLowerArm", "leftHand", "rightHand", "leftUpperLeg", "rightUpperLeg", "leftLowerLeg", "rightLowerLeg", "leftFoot", "rightFoot"];
    for (const name of names) {
      const bone = humanoid.getNormalizedBoneNode(name);
      if (bone) this.poseBones[name] = { bone, x: bone.rotation.x, y: bone.rotation.y, z: bone.rotation.z, quaternion: bone.quaternion.clone() };
    }
    // Attentive service stance: arms lowered, elbows flexed, hands brought together behind the back.
    this._applyIdlePose(0);
  }

  _applyIdlePose(time = 0) {
    const b = this.poseBones;
    const wave = Math.sin(time * 0.72);
    const breath = Math.sin(time * 1.15);
    const set = (name, x, y, z) => {
      const item = b[name];
      if (!item) return;
      item.bone.rotation.set(item.x + x, item.y + y, item.z + z);
    };
    set("hips", 0, 0, wave * 0.008);
    set("spine", breath * 0.008, 0, wave * 0.012);
    set("chest", breath * 0.012, 0, -wave * 0.008);
    set("neck", 0, wave * 0.012, 0);
    set("head", Math.sin(time * 0.43) * 0.008, Math.sin(time * 0.31) * 0.018, 0);

  }

  _rotateJointToward(joint, end, target) {
    if (!joint || !end) return;
    const THREE = this.THREE;
    joint.updateWorldMatrix(true, true);
    end.updateWorldMatrix(true, false);
    const origin = new THREE.Vector3();
    const current = new THREE.Vector3();
    const desired = new THREE.Vector3();
    joint.getWorldPosition(origin);
    end.getWorldPosition(current);
    current.sub(origin);
    desired.copy(target).sub(origin);
    if (current.lengthSq() < 1e-8 || desired.lengthSq() < 1e-8) return;
    const delta = new THREE.Quaternion().setFromUnitVectors(current.normalize(), desired.normalize());
    const worldQ = joint.getWorldQuaternion(new THREE.Quaternion());
    worldQ.premultiply(delta);
    if (joint.parent) {
      const parentQ = joint.parent.getWorldQuaternion(new THREE.Quaternion()).invert();
      joint.quaternion.copy(parentQ.multiply(worldQ));
    } else joint.quaternion.copy(worldQ);
    joint.updateWorldMatrix(true, true);
  }

  _poseHandsBehindBack() {
    const b = this.poseBones;
    const leftUpper = b.leftUpperArm?.bone, rightUpper = b.rightUpperArm?.bone;
    const leftLower = b.leftLowerArm?.bone, rightLower = b.rightLowerArm?.bone;
    const leftHand = b.leftHand?.bone, rightHand = b.rightHand?.bone;
    for (const name of ["leftUpperArm", "rightUpperArm", "leftLowerArm", "rightLowerArm", "leftHand", "rightHand"]) {
      const item = b[name];
      if (item?.quaternion) item.bone.quaternion.copy(item.quaternion);
    }
    const hips = b.hips?.bone;
    if (!hips || !leftUpper || !rightUpper || !leftLower || !rightLower || !leftHand || !rightHand) return;
    hips.updateWorldMatrix(true, true);
    // Targets are expressed in the hips' local frame so the pose follows the character.
    // The right hand rests at the small of the back; the left hand reaches across to hold its wrist.
    const rightWristTarget = new this.THREE.Vector3(-0.045, -0.13, -0.17);
    const leftPalmTarget = new this.THREE.Vector3(-0.015, -0.115, -0.18);
    hips.localToWorld(rightWristTarget);
    hips.localToWorld(leftPalmTarget);
    // CCD solve: first place the resting wrist, then bring the opposite palm onto it.
    for (let i = 0; i < 14; i++) {
      this._rotateJointToward(rightLower, rightHand, rightWristTarget);
      this._rotateJointToward(rightUpper, rightHand, rightWristTarget);
      this._rotateJointToward(leftLower, leftHand, leftPalmTarget);
      this._rotateJointToward(leftUpper, leftHand, leftPalmTarget);
    }
    // Subtle inward wrist angles suggest a gentle hold rather than two separated hands.
    leftHand.rotation.x += 0.08;
    rightHand.rotation.x -= 0.08;
  }

  _updateArmPose(dt) {
    const state = this.currentState;
    const handsBehind = ["idle", "rest", "listening", "stop"].includes(state);
    const targetWeight = handsBehind ? 1 : 0;
    const blend = 1 - Math.exp(-Math.max(1, 7) * dt);
    this.armPoseWeight += (targetWeight - this.armPoseWeight) * blend;

    const armNames = ["leftUpperArm", "rightUpperArm", "leftLowerArm", "rightLowerArm", "leftHand", "rightHand"];
    if (this.armPoseWeight > 0.001) {
      this._poseHandsBehindBack();
      const target = new Map(armNames.map(name => [name, this.poseBones[name]?.bone.quaternion.clone()]));
      for (const name of armNames) {
        const item = this.poseBones[name];
        const rest = item?.quaternion;
        const posed = target.get(name);
        if (!item || !rest || !posed) continue;
        item.bone.quaternion.copy(rest).slerp(posed, this.armPoseWeight);
      }
    } else {
      for (const name of armNames) {
        const item = this.poseBones[name];
        if (item?.quaternion) item.bone.quaternion.copy(item.quaternion);
      }
    }

    if (["walk", "walking", "run", "running"].includes(state)) {
      const swing = Math.sin(this.animationTime * (state.includes("run") ? 11 : 8)) * (state.includes("run") ? 0.32 : 0.2);
      const left = this.poseBones.leftUpperArm?.bone;
      const right = this.poseBones.rightUpperArm?.bone;
      if (left) left.rotation.x += swing;
      if (right) right.rotation.x -= swing;
      const leftForearm = this.poseBones.leftLowerArm?.bone;
      const rightForearm = this.poseBones.rightLowerArm?.bone;
      if (leftForearm) leftForearm.rotation.x -= 0.12;
      if (rightForearm) rightForearm.rotation.x -= 0.12;
    } else if (state === "gesture" || state === "speaking") {
      const pulse = Math.sin(this.animationTime * 2.2) * 0.07;
      const right = this.poseBones.rightUpperArm?.bone;
      const rightForearm = this.poseBones.rightLowerArm?.bone;
      if (right) right.rotation.x += pulse;
      if (rightForearm) rightForearm.rotation.x -= Math.max(0, pulse) * 1.4;
    } else if (state === "wave") {
      const upper = this.poseBones.rightUpperArm?.bone;
      const forearm = this.poseBones.rightLowerArm?.bone;
      const hand = this.poseBones.rightHand?.bone;
      const baseUpper = this.poseBones.rightUpperArm?.quaternion;
      const baseForearm = this.poseBones.rightLowerArm?.quaternion;
      const baseHand = this.poseBones.rightHand?.quaternion;
      const wave = Math.sin(this.animationTime * 7) * 0.24;
      if (upper && baseUpper) upper.quaternion.copy(baseUpper).multiply(new this.THREE.Quaternion().setFromAxisAngle(new this.THREE.Vector3(0,0,1), -0.82));
      if (forearm && baseForearm) forearm.quaternion.copy(baseForearm).multiply(new this.THREE.Quaternion().setFromAxisAngle(new this.THREE.Vector3(1,0,0), 0.82 + wave));
      if (hand && baseHand) hand.quaternion.copy(baseHand).multiply(new this.THREE.Quaternion().setFromAxisAngle(new this.THREE.Vector3(0,0,1), wave * 0.8));
    }
    const legNames = ["leftUpperLeg", "rightUpperLeg", "leftLowerLeg", "rightLowerLeg", "leftFoot", "rightFoot"];
    for (const name of legNames) {
      const item = this.poseBones[name];
      if (item?.quaternion) item.bone.quaternion.copy(item.quaternion);
    }
    if (state === "nod") {
      const head = this.poseBones.head?.bone;
      const baseHead = this.poseBones.head?.quaternion;
      if (head && baseHead) {
        const nod = Math.sin(Math.min(this.stateElapsed, 1.1) * Math.PI * 2.2) * 0.12;
        head.quaternion.copy(baseHead).multiply(new this.THREE.Quaternion().setFromAxisAngle(new this.THREE.Vector3(1,0,0), nod));
      }
    }
    if (["walk", "walking", "run", "running"].includes(state)) {
      const legSwing = Math.sin(this.animationTime * (state.includes("run") ? 11 : 8)) * 0.34;
      const leftLeg = this.poseBones.leftUpperLeg?.bone, rightLeg = this.poseBones.rightUpperLeg?.bone;
      const leftKnee = this.poseBones.leftLowerLeg?.bone, rightKnee = this.poseBones.rightLowerLeg?.bone;
      if (leftLeg) leftLeg.rotation.x += legSwing;
      if (rightLeg) rightLeg.rotation.x -= legSwing;
      if (leftKnee) leftKnee.rotation.x += Math.max(0, -legSwing) * 0.65;
      if (rightKnee) rightKnee.rotation.x += Math.max(0, legSwing) * 0.65;
    }
  }

  _updateLocomotion(dt) {
    const root = this.vrm?.scene;
    if (!root) return;
    if (this.motionTarget) {
      const remaining = this.motionTarget.z - root.position.z;
      const step = Math.sign(remaining) * Math.min(Math.abs(remaining), dt * 0.72);
      root.position.z += step;
      if (Math.abs(remaining) < 0.018) {
        root.position.z = this.motionTarget.z;
        this.motionTarget = null;
        this.setState("stop", 0.3);
      }
    }
    if (this.turnTarget !== null) {
      const difference = this.turnTarget - root.rotation.y;
      const step = Math.sign(difference) * Math.min(Math.abs(difference), dt * 1.8);
      root.rotation.y += step;
      if (Math.abs(difference) < 0.025) {
        root.rotation.y = this.turnTarget;
        this.turnTarget = null;
        this.setState("idle", 0.35);
      }
    }
  }

  setExpression(name, weight) {
    if (!name) return;
    const key = String(name).toLowerCase();
    this.expressionTargets.set(key, clamp(weight));
    if (!this.expressionValues.has(key)) this.expressionValues.set(key, 0);
  }

  setMotionFrame(frame = {}) {
    for (const [name, weight] of Object.entries(frame.expressions || {})) this.setExpression(name, weight);
    const mapped = mapEvaChannelsToVrmExpressions(frame.channels || {});
    for (const [name, weight] of Object.entries(mapped)) this.setExpression(name, weight);
    const channels = frame.channels || {};
    const leftBlink = clamp(channels.eyeBlinkLeft);
    const rightBlink = clamp(channels.eyeBlinkRight);
    if (Object.hasOwn(channels, "eyeBlinkLeft") || Object.hasOwn(channels, "eyeBlinkRight")) {
      const manager = this.vrm?.expressionManager;
      const hasLeft = manager?.getValue("blink_l") !== null && manager?.getValue("blink_l") !== undefined;
      const hasRight = manager?.getValue("blink_r") !== null && manager?.getValue("blink_r") !== undefined;
      if (hasLeft) this.setExpression("blink_l", leftBlink);
      if (hasRight) this.setExpression("blink_r", rightBlink);
      if (!hasLeft && !hasRight) this.setExpression("blink", Math.max(leftBlink, rightBlink));
    }
    if (frame.gaze) {
      this.gaze.x = clamp(frame.gaze.x, -1, 1);
      this.gaze.y = clamp(frame.gaze.y, -1, 1);
    }
    if (frame.state) this.setState(frame.state);
  }

  setState(state, fadeSeconds = 0.22) {
    const requested = String(state || "idle").toLowerCase();
    this.stateElapsed = 0;
    if (requested === "walk_to" || requested === "approach" || requested === "come_here") {
      this.motionTarget = { z: this.vrm.scene.position.z + 1.15 };
      this.currentState = "walk";
    } else if (requested === "turn_left" || requested === "turn_right") {
      const direction = requested === "turn_left" ? 1 : -1;
      this.turnTarget = this.vrm.scene.rotation.y + direction * Math.PI / 2;
      this.currentState = "turn";
    } else if (requested === "look" || requested === "look_at_me") {
      this.gaze.x = 0; this.gaze.y = 0.08;
      this.currentState = "listening";
    } else if (requested === "stop") {
      this.motionTarget = null; this.turnTarget = null;
      this.currentState = "stop";
    } else {
      this.currentState = requested;
    }
    if (this.vrm) this._playState(this.currentState, fadeSeconds);
  }

  _playState(state, fadeSeconds) {
    const clipName = this.clipMap[state] || state;
    const next = this.actions.get(clipName);
    if (!next || next === this.currentAction) return;
    next.reset().setEffectiveWeight(1).setEffectiveTimeScale(1).fadeIn(Math.max(0, fadeSeconds)).play();
    this.currentAction?.fadeOut(Math.max(0, fadeSeconds));
    this.currentAction = next;
  }

  update(deltaSeconds = 0) {
    if (!this.vrm || this.disposed) return;
    const dt = Math.max(0, Math.min(Number(deltaSeconds) || 0, 0.1));
    this.mixer?.update(dt);
    this.animationTime += dt;
    this.stateElapsed += dt;
    if (["idle", "rest", "listening", "stop"].includes(this.currentState)) this._applyIdlePose(this.animationTime);
    this._updateLocomotion(dt);
    this._updateArmPose(dt);
    const alpha = 1 - Math.exp(-this.expressionSmoothing * dt);
    const manager = this.vrm.expressionManager;
    for (const [name, target] of this.expressionTargets) {
      const current = this.expressionValues.get(name) || 0;
      const next = current + (target - current) * alpha;
      this.expressionValues.set(name, next);
      if (manager?.getValue(name) !== null && manager?.getValue(name) !== undefined) {
        manager.setValue(name, next);
      }
    }
    if (this.lookTarget) {
      this.lookTarget.position.set(
        this.position[0] + this.gaze.x * 0.55,
        this.position[1] + 1.5 + this.gaze.y * 0.32,
        this.position[2] + 2
      );
    }
    this.vrm.update(dt);
  }

  getDiagnostics() {
    const manager = this.vrm?.expressionManager;
    const expressions = ["aa", "ih", "ou", "ee", "oh", "blink", "blink_l", "blink_r", "happy", "angry", "sad", "relaxed", "surprised"]
      .filter(name => manager?.getValue(name) !== null && manager?.getValue(name) !== undefined);
    const bones = ["hips", "spine", "chest", "neck", "head", "leftUpperArm", "rightUpperArm", "leftHand", "rightHand"]
      .filter(name => this.vrm?.humanoid?.getNormalizedBoneNode(name));
    return {
      characterId: this.characterId,
      metaVersion: this.vrm?.meta?.metaVersion || "unknown",
      title: this.vrm?.meta?.name || this.vrm?.meta?.title || "VRM character",
      expressions,
      humanoidBones: bones,
      clips: [...this.actions.keys()],
      hasLookAt: Boolean(this.vrm?.lookAt),
      hasSpringBones: Boolean(this.vrm?.springBoneManager)
    };
  }

  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    this.mixer?.stopAllAction();
    if (this.mixer && this.vrm?.scene) this.mixer.uncacheRoot(this.vrm.scene);
    if (this.lookTarget) this.scene.remove(this.lookTarget);
    if (this.vrm?.scene) {
      this.scene.remove(this.vrm.scene);
      VRMUtils.deepDispose?.(this.vrm.scene);
    }
    this.actions.clear();
    this.expressionTargets.clear();
    this.expressionValues.clear();
    this.vrm = null;
    this.gltf = null;
    this.mixer = null;
    this.lookTarget = null;
  }
}
