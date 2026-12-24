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
    // Relax the default VRM T-pose into a natural standing position.
    const leftUpperArm = humanoid.getNormalizedBoneNode("leftUpperArm");
    const rightUpperArm = humanoid.getNormalizedBoneNode("rightUpperArm");
    if (leftUpperArm) leftUpperArm.rotation.z = -1.05;
    if (rightUpperArm) rightUpperArm.rotation.z = 1.05;
    const leftLowerArm = humanoid.getNormalizedBoneNode("leftLowerArm");
    const rightLowerArm = humanoid.getNormalizedBoneNode("rightLowerArm");
    if (leftLowerArm) leftLowerArm.rotation.z = -0.10;
    if (rightLowerArm) rightLowerArm.rotation.z = 0.10;
    const leftHand = humanoid.getNormalizedBoneNode("leftHand");
    const rightHand = humanoid.getNormalizedBoneNode("rightHand");
    if (leftHand) leftHand.rotation.z = -0.04;
    if (rightHand) rightHand.rotation.z = 0.04;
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
    this.currentState = String(state || "idle").toLowerCase();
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
