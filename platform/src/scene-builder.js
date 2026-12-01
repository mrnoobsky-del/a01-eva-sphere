const GEOMETRIES = {
  box: (THREE, ...args) => new THREE.BoxGeometry(...(args.length ? args : [1, 1, 1])),
  sphere: (THREE, radius = 0.75, widthSegments = 32, heightSegments = 20) =>
    new THREE.SphereGeometry(radius, widthSegments, heightSegments),
  cylinder: (THREE, radiusTop = 0.6, radiusBottom = 0.6, height = 1.2, radialSegments = 32) =>
    new THREE.CylinderGeometry(radiusTop, radiusBottom, height, radialSegments),
  cone: (THREE, radius = 0.7, height = 1.3, radialSegments = 32) =>
    new THREE.ConeGeometry(radius, height, radialSegments),
  torus: (THREE, radius = 0.7, tube = 0.16, radialSegments = 12, tubularSegments = 48) =>
    new THREE.TorusGeometry(radius, tube, radialSegments, tubularSegments)
};

const DEFAULT_MATERIAL = Object.freeze({
  color: "#dce6ec",
  metalness: 0.18,
  roughness: 0.48,
  transparent: false,
  opacity: 1
});

function vector3(value, fallback, label) {
  const result = value ?? fallback;
  if (!Array.isArray(result) || result.length !== 3 || result.some(n => !Number.isFinite(n))) {
    throw new TypeError(label + " must be an array of three finite numbers");
  }
  return result;
}

function validateGeometry(geometry, id = "object") {
  const args = geometry.args ?? [];
  if (!Array.isArray(args) || args.some(value => !Number.isFinite(value))) {
    throw new TypeError("Geometry args for " + id + " must be finite numbers");
  }
  const limits = {
    box: { count: 3, min: 0.001, max: 10000 },
    sphere: { count: 3, min: 0.001, max: 10000 },
    cylinder: { count: 4, min: 0.001, max: 10000 },
    cone: { count: 3, min: 0.001, max: 10000 },
    torus: { count: 4, min: 0.001, max: 10000 }
  }[geometry.type];
  if (args.length > limits.count) throw new RangeError("Too many geometry args for " + id);
  if (args.some(value => value < limits.min || value > limits.max)) {
    throw new RangeError("Geometry args for " + id + " are outside supported bounds");
  }
  const segmentIndexes = geometry.type === "sphere" ? [1, 2]
    : geometry.type === "cylinder" || geometry.type === "cone" ? [3]
    : geometry.type === "torus" ? [2, 3] : [];
  for (const index of segmentIndexes) {
    if (args[index] !== undefined && (!Number.isInteger(args[index]) || args[index] < 3 || args[index] > 128)) {
      throw new RangeError("Geometry segment counts must be integers between 3 and 128");
    }
  }
}

function validateMaterial(material = {}) {
  const result = { ...DEFAULT_MATERIAL, ...material };
  if (typeof result.color !== "string" && typeof result.color !== "number") {
    throw new TypeError("material.color must be a CSS color string or numeric color");
  }
  for (const key of ["metalness", "roughness", "opacity"]) {
    if (!Number.isFinite(result[key]) || result[key] < 0 || result[key] > 1) {
      throw new RangeError("material." + key + " must be between 0 and 1");
    }
  }
  result.transparent = Boolean(result.transparent);
  return result;
}

export function validateSceneConfig(config) {
  if (!config || typeof config !== "object" || Array.isArray(config)) {
    throw new TypeError("Scene config must be an object");
  }
  if (config.version !== 1) throw new RangeError("Unsupported scene config version");
  if (!Array.isArray(config.objects)) throw new TypeError("Scene config objects must be an array");
  const ids = new Set();
  for (const item of config.objects) {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      throw new TypeError("Each scene object must be an object");
    }
    if (typeof item.id !== "string" || !item.id.trim()) throw new TypeError("Each scene object needs a non-empty id");
    if (ids.has(item.id)) throw new Error("Duplicate scene object id: " + item.id);
    ids.add(item.id);
    if (!Object.hasOwn(GEOMETRIES, item.geometry?.type)) {
      throw new RangeError("Unsupported geometry type for " + item.id);
    }
    validateGeometry(item.geometry, item.id);
    vector3(item.transform?.position, [0, 0, 0], "transform.position");
    vector3(item.transform?.rotation, [0, 0, 0], "transform.rotation");
    vector3(item.transform?.scale, [1, 1, 1], "transform.scale");
    validateMaterial(item.material);
  }
  return true;
}

export class SceneBuilder {
  constructor(THREE, { name = "A-01 Scene" } = {}) {
    if (!THREE) throw new TypeError("SceneBuilder requires the Three.js namespace");
    this.THREE = THREE;
    this.root = new THREE.Group();
    this.root.name = name;
    this.objects = new Map();
    this.disposed = false;
  }

  addObject(config) {
    this._assertActive();
    const item = { ...config };
    if (typeof item.id !== "string" || !item.id.trim()) throw new TypeError("Object id is required");
    if (this.objects.has(item.id)) throw new Error("Object id already exists: " + item.id);
    if (!Object.hasOwn(GEOMETRIES, item.geometry?.type)) throw new RangeError("Unsupported geometry type");
    validateGeometry(item.geometry, item.id);
    const position = vector3(item.transform?.position, [0, 0, 0], "transform.position");
    const rotation = vector3(item.transform?.rotation, [0, 0, 0], "transform.rotation");
    const scale = vector3(item.transform?.scale, [1, 1, 1], "transform.scale");
    const materialConfig = validateMaterial(item.material);
    const geometry = GEOMETRIES[item.geometry.type](this.THREE, ...(item.geometry.args ?? []));
    const material = new this.THREE.MeshStandardMaterial(materialConfig);
    const mesh = new this.THREE.Mesh(geometry, material);
    mesh.name = item.name || item.id;
    mesh.position.set(...position);
    mesh.rotation.set(...rotation);
    mesh.scale.set(...scale);
    mesh.castShadow = item.castShadow !== false;
    mesh.receiveShadow = item.receiveShadow !== false;
    mesh.userData.a01 = { id: item.id, name: mesh.name };
    this.root.add(mesh);
    this.objects.set(item.id, { mesh, config: this._normalise(item, position, rotation, scale, materialConfig) });
    return mesh;
  }

  updateObject(id, patch = {}) {
    this._assertActive();
    const entry = this.objects.get(id);
    if (!entry) throw new Error("Unknown scene object: " + id);
    if (patch.geometry && JSON.stringify(patch.geometry) !== JSON.stringify(entry.config.geometry)) {
      throw new Error("Geometry changes require removeObject() followed by addObject()");
    }
    const next = { ...entry.config, ...patch, id };
    next.transform = { ...entry.config.transform, ...(patch.transform || {}) };
    next.material = { ...entry.config.material, ...(patch.material || {}) };
    const position = vector3(next.transform.position, [0, 0, 0], "transform.position");
    const rotation = vector3(next.transform.rotation, [0, 0, 0], "transform.rotation");
    const scale = vector3(next.transform.scale, [1, 1, 1], "transform.scale");
    const material = validateMaterial(next.material);
    entry.mesh.position.set(...position);
    entry.mesh.rotation.set(...rotation);
    entry.mesh.scale.set(...scale);
    entry.mesh.material.color.set(material.color);
    entry.mesh.material.metalness = material.metalness;
    entry.mesh.material.roughness = material.roughness;
    entry.mesh.material.transparent = material.transparent;
    entry.mesh.material.opacity = material.opacity;
    entry.mesh.material.needsUpdate = true;
    entry.mesh.name = next.name || id;
    entry.mesh.userData.a01.name = entry.mesh.name;
    entry.config = this._normalise(next, position, rotation, scale, material);
    return entry.mesh;
  }

  removeObject(id) {
    this._assertActive();
    const entry = this.objects.get(id);
    if (!entry) return false;
    this.root.remove(entry.mesh);
    entry.mesh.geometry.dispose();
    entry.mesh.material.dispose();
    this.objects.delete(id);
    return true;
  }

  getObject(id) {
    return this.objects.get(id)?.mesh ?? null;
  }

  listObjects() {
    return [...this.objects.values()].map(({ config }) => structuredClone(config));
  }

  serialize() {
    return { version: 1, name: this.root.name, objects: this.listObjects() };
  }

  load(config, { replace = true } = {}) {
    this._assertActive();
    validateSceneConfig(config);
    if (replace) this.clear();
    this.root.name = config.name || this.root.name;
    for (const item of config.objects) this.addObject(item);
    return this;
  }

  clear() {
    for (const id of [...this.objects.keys()]) this.removeObject(id);
  }

  dispose() {
    if (this.disposed) return;
    this.clear();
    this.disposed = true;
    this.root.clear();
  }

  _normalise(item, position, rotation, scale, material) {
    return {
      id: item.id,
      name: item.name || item.id,
      geometry: structuredClone(item.geometry),
      material: { ...material },
      transform: {
        position: [...position],
        rotation: [...rotation],
        scale: [...scale]
      },
      castShadow: item.castShadow !== false,
      receiveShadow: item.receiveShadow !== false
    };
  }

  _assertActive() {
    if (this.disposed) throw new Error("SceneBuilder has been disposed");
  }
}
