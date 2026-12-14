const clamp = (value, min = 0, max = 1) => Math.max(min, Math.min(max, Number(value) || 0));

export const EVA_FACE_CHANNELS = [
  "jawOpen", "mouthSmileLeft", "mouthSmileRight", "mouthFrownLeft", "mouthFrownRight",
  "mouthStretchLeft", "mouthStretchRight", "mouthFunnel", "mouthPressLeft", "mouthPressRight",
  "mouthLeft", "mouthRight", "browInnerUp", "browOuterUpLeft", "browOuterUpRight",
  "browDownLeft", "browDownRight", "eyeBlinkLeft", "eyeBlinkRight", "eyeSquintLeft",
  "eyeSquintRight", "eyeWideLeft", "eyeWideRight", "noseSneerLeft", "noseSneerRight"
];

const DEFAULT_MORPH_MAP = {
  jawOpen: ["jawOpen", "Jaw_Open"],
  mouthSmileLeft: ["mouthSmileLeft", "Mouth_Smile_L"],
  mouthSmileRight: ["mouthSmileRight", "Mouth_Smile_R"],
  mouthFrownLeft: ["mouthFrownLeft", "Mouth_Frown_L"],
  mouthFrownRight: ["mouthFrownRight", "Mouth_Frown_R"],
  mouthStretchLeft: ["mouthStretchLeft", "Mouth_Stretch_L"],
  mouthStretchRight: ["mouthStretchRight", "Mouth_Stretch_R"],
  mouthFunnel: ["mouthFunnel", "Mouth_Funnel"],
  mouthPressLeft: ["mouthPressLeft", "Mouth_Press_L"],
  mouthPressRight: ["mouthPressRight", "Mouth_Press_R"],
  mouthLeft: ["mouthLeft", "Mouth_Left"],
  mouthRight: ["mouthRight", "Mouth_Right"],
  browInnerUp: ["browInnerUp", "Brow_Inner_Up"],
  browOuterUpLeft: ["browOuterUpLeft", "Brow_Outer_Up_L"],
  browOuterUpRight: ["browOuterUpRight", "Brow_Outer_Up_R"],
  browDownLeft: ["browDownLeft", "Brow_Down_L"],
  browDownRight: ["browDownRight", "Brow_Down_R"],
  eyeBlinkLeft: ["eyeBlinkLeft", "Eye_Blink_L"],
  eyeBlinkRight: ["eyeBlinkRight", "Eye_Blink_R"],
  eyeSquintLeft: ["eyeSquintLeft", "Eye_Squint_L"],
  eyeSquintRight: ["eyeSquintRight", "Eye_Squint_R"],
  eyeWideLeft: ["eyeWideLeft", "Eye_Wide_L"],
  eyeWideRight: ["eyeWideRight", "Eye_Wide_R"],
  noseSneerLeft: ["noseSneerLeft", "Nose_Sneer_L"],
  noseSneerRight: ["noseSneerRight", "Nose_Sneer_R"]
};

/**
 * Loads one canonical EVA GLB into an existing A-01 scene.
 * Three.js, GLTFLoader and the render loop are supplied by the host application.
 * The adapter never creates a renderer, canvas, RAF loop or second Three.js copy.
 */
export class EvaCharacterRuntime {
  constructor({
    THREE, loader, scene, url, characterId = "eva-character-main",
    scale = 1, position = [0, 0, 0], morphMap = {}, boneMap = {},
    clipMap = {}, smoothing = 14, onLoad = null, onError = null
  } = {}) {
    if (!THREE) throw new TypeError("EvaCharacterRuntime requires the shared THREE namespace");
    if (!loader || typeof loader.loadAsync !== "function") throw new TypeError("A GLTFLoader instance is required");
    if (!scene || typeof scene.add !== "function") throw new TypeError("A Three.js scene is required");
    if (!url) throw new TypeError("A canonical EVA asset URL is required");
    this.THREE = THREE;
    this.loader = loader;
    this.scene = scene;
    this.url = url;
    this.characterId = characterId;
    this.scale = scale;
    this.position = position;
    this.morphMap = { ...DEFAULT_MORPH_MAP, ...morphMap };
    this.boneMap = { head: "Head", eyes: "Eyes", leftEye: "LeftEye", rightEye: "RightEye", ...boneMap };
    this.clipMap = { ...clipMap };
    this.smoothing = Math.max(1, Number(smoothing) || 14);
    this.onLoad = onLoad;
    this.onError = onError;
    this.loadPromise = null;
    this.model = null;
    this.mixer = null;
    this.actions = new Map();
    this.morphBindings = new Map();
    this.vrmExpressionBindings = new Map();
    this.expressionTargets = new Map();
    this.expressionValues = new Map();
    this.bones = new Map();
    this.currentAction = null;
    this.currentState = "idle";
    this.targets = Object.fromEntries(EVA_FACE_CHANNELS.map(name => [name, 0]));
    this.values = { ...this.targets };
    this.pose = { yaw: 0, pitch: 0, roll: 0, gazeX: 0, gazeY: 0 };
    this.lastAppliedPose = { head: [0, 0, 0], eyes: [0, 0, 0], leftEye: [0, 0, 0], rightEye: [0, 0, 0] };
    this.disposed = false;
  }

  load() {
    if (this.disposed) return Promise.reject(new Error("Character runtime is disposed"));
    if (this.loadPromise) return this.loadPromise;
    this.loadPromise = this.loader.loadAsync(this.url).then(gltf => {
      if (this.disposed) throw new Error("Character runtime was disposed while loading");
      this.model = gltf.scene;
      this.model.name = this.characterId;
      this.model.scale.setScalar(this.scale);
      this.model.position.set(...this.position);
      this._indexModel();
      this._indexVrm0Expressions(gltf);
      this.scene.add(this.model);
      this.mixer = new this.THREE.AnimationMixer(this.model);
      for (const clip of gltf.animations || []) this.actions.set(clip.name, this.mixer.clipAction(clip));
      this._playState(this.currentState, 0);
      this.onLoad?.({ characterId: this.characterId, model: this.model, clips: [...this.actions.keys()] });
      return this;
    }).catch(error => {
      this.loadPromise = null;
      this.onError?.(error);
      throw error;
    });
    return this.loadPromise;
  }

  _indexModel() {
    this.model.traverse(node => {
      if (node.isSkinnedMesh && node.morphTargetDictionary && node.morphTargetInfluences) {
        for (const channel of EVA_FACE_CHANNELS) {
          const configured = this.morphMap[channel];
          const names = Array.isArray(configured) ? configured : configured ? [configured] : [];
          const name = names.find(candidate => node.morphTargetDictionary[candidate] !== undefined);
          if (name) {
            const bindings = this.morphBindings.get(channel) || [];
            bindings.push({ influences: node.morphTargetInfluences, index: node.morphTargetDictionary[name] });
            this.morphBindings.set(channel, bindings);
          }
        }
      }
      const nodeName = String(node.name || "").toLowerCase();
      if (nodeName) {
        for (const [key, name] of Object.entries(this.boneMap)) {
          if (nodeName === String(name).toLowerCase()) this.bones.set(key, node);
        }
      }
    });
  }

  _indexVrm0Expressions(gltf) {
    const groups = gltf?.parser?.json?.extensions?.VRM?.blendShapeMaster?.blendShapeGroups || [];
    if (!groups.length) return;
    const meshesByIndex = new Map();
    this.model.traverse(node => {
      if (!node.isMesh || !node.morphTargetInfluences) return;
      const association = gltf.parser?.associations?.get?.(node);
      if (Number.isInteger(association?.meshes)) {
        const entries = meshesByIndex.get(association.meshes) || [];
        entries.push(node);
        meshesByIndex.set(association.meshes, entries);
      }
    });
    for (const group of groups) {
      const preset = String(group.presetName || "").trim().toLowerCase();
      const key = !preset || preset === "unknown" ? String(group.name || "").trim().toLowerCase() : preset;
      if (!key || key === "neutral") continue;
      const bindings = [];
      for (const bind of group.binds || []) {
        const meshes = meshesByIndex.get(bind.mesh) || [];
        if (!Number.isInteger(bind.index) || bind.index < 0) continue;
        for (const mesh of meshes) {
          if (!mesh.morphTargetInfluences || bind.index >= mesh.morphTargetInfluences.length) continue;
          bindings.push({ influences: mesh.morphTargetInfluences, index: bind.index, weight: clamp(Number(bind.weight) / 100) });
        }
      }
      if (bindings.length) {
        this.vrmExpressionBindings.set(key, bindings);
        this.expressionTargets.set(key, 0);
        this.expressionValues.set(key, 0);
      }
    }
  }

  setMotionFrame(frame = {}) {
    const expressions = frame.expressions || {};
    for (const [name, weight] of Object.entries(expressions)) {
      const key = String(name).toLowerCase();
      if (this.vrmExpressionBindings.has(key)) this.expressionTargets.set(key, clamp(weight));
    }
    const channels = frame.channels || {};
    const valid = Array.isArray(frame.validChannels) ? new Set(frame.validChannels) : null;
    for (const name of EVA_FACE_CHANNELS) {
      if (Object.prototype.hasOwnProperty.call(channels, name) && (!valid || valid.has(name))) {
        this.targets[name] = clamp(channels[name]);
      }
    }
    const gaze = frame.gaze || {};
    const head = frame.headPose || {};
    this.pose.gazeX = clamp(gaze.x, -1, 1);
    this.pose.gazeY = clamp(gaze.y, -1, 1);
    this.pose.yaw = clamp(head.yaw, -0.12, 0.12);
    this.pose.pitch = clamp(head.pitch, -0.1, 0.1);
    this.pose.roll = clamp(head.roll, -0.043633, 0.043633);
    if (frame.state) this.setState(frame.state);
  }

  setState(state, fadeSeconds = 0.22) {
    this.currentState = String(state || "idle").toLowerCase();
    if (this.model) this._playState(this.currentState, fadeSeconds);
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
    if (!this.model || this.disposed) return;
    const dt = Math.max(0, Math.min(Number(deltaSeconds) || 0, 0.1));
    for (const key of ["head", "eyes", "leftEye", "rightEye"]) {
      const bone = this.bones.get(key);
      const previous = this.lastAppliedPose[key];
      if (bone) bone.rotation.set(bone.rotation.x - previous[0], bone.rotation.y - previous[1], bone.rotation.z - previous[2], bone.rotation.order);
      this.lastAppliedPose[key] = [0, 0, 0];
    }
    this.mixer?.update(dt);
    const alpha = 1 - Math.exp(-this.smoothing * dt);
    for (const name of EVA_FACE_CHANNELS) {
      this.values[name] += (this.targets[name] - this.values[name]) * alpha;
      for (const binding of this.morphBindings.get(name) || []) binding.influences[binding.index] = this.values[name];
    }
    const expressionMix = new Map();
    for (const [name, bindings] of this.vrmExpressionBindings) {
      const previous = this.expressionValues.get(name) || 0;
      const target = this.expressionTargets.get(name) || 0;
      const value = previous + (target - previous) * alpha;
      this.expressionValues.set(name, value);
      for (const binding of bindings) {
        let byIndex = expressionMix.get(binding.influences);
        if (!byIndex) expressionMix.set(binding.influences, byIndex = new Map());
        const weight = value * binding.weight;
        byIndex.set(binding.index, Math.max(byIndex.get(binding.index) || 0, weight));
      }
    }
    for (const [influences, byIndex] of expressionMix) {
      for (const [index, weight] of byIndex) influences[index] = weight;
    }
    const head = this.bones.get("head");
    if (head) {
      const offset = [this.pose.pitch, this.pose.yaw, this.pose.roll];
      head.rotation.set(head.rotation.x + offset[0], head.rotation.y + offset[1], head.rotation.z + offset[2], head.rotation.order);
      this.lastAppliedPose.head = offset;
    }
    const eyeOffset = [-this.pose.gazeY * 0.22, this.pose.gazeX * 0.32, 0];
    const eyes = this.bones.get("eyes");
    if (eyes) {
      eyes.rotation.set(eyes.rotation.x + eyeOffset[0], eyes.rotation.y + eyeOffset[1], eyes.rotation.z + eyeOffset[2], eyes.rotation.order);
      this.lastAppliedPose.eyes = eyeOffset;
    } else {
      for (const key of ["leftEye", "rightEye"]) {
        const eye = this.bones.get(key);
        if (!eye) continue;
        eye.rotation.set(eye.rotation.x + eyeOffset[0], eye.rotation.y + eyeOffset[1], eye.rotation.z + eyeOffset[2], eye.rotation.order);
        this.lastAppliedPose[key] = eyeOffset;
      }
    }
  }

  getDiagnostics() {
    return {
      characterId: this.characterId,
      loaded: Boolean(this.model),
      clips: [...this.actions.keys()],
      mappedMorphChannels: [...this.morphBindings.keys()],
      mappedVrmExpressions: [...this.vrmExpressionBindings.keys()],
      mappedBones: [...this.bones.keys()],
      state: this.currentState
    };
  }

  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    this.currentAction?.stop();
    this.mixer?.stopAllAction();
    if (this.model) {
      this.scene.remove(this.model);
      this.model.traverse(node => {
        node.geometry?.dispose?.();
        const materials = Array.isArray(node.material) ? node.material : node.material ? [node.material] : [];
        for (const material of materials) {
          for (const value of Object.values(material)) if (value?.isTexture) value.dispose();
          material.dispose?.();
        }
      });
    }
    this.actions.clear();
    this.morphBindings.clear();
    this.vrmExpressionBindings.clear();
    this.expressionTargets.clear();
    this.expressionValues.clear();
    this.bones.clear();
    this.model = null;
    this.mixer = null;
  }
}
