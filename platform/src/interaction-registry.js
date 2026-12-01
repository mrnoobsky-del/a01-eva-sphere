export class InteractionRegistry {
  constructor(THREE, camera, domElement) {
    this.THREE = THREE;
    this.camera = camera;
    this.domElement = domElement;
    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    this.entries = new Map();
    this.hovered = null;
    this.enabled = true;
    this._onPointerMove = this._onPointerMove.bind(this);
    this._onPointerLeave = this._onPointerLeave.bind(this);
    this._onClick = this._onClick.bind(this);
    domElement.addEventListener("pointermove", this._onPointerMove);
    domElement.addEventListener("pointerleave", this._onPointerLeave);
    domElement.addEventListener("click", this._onClick);
  }

  register(object, handlers = {}) {
    if (!object || !object.isObject3D) {
      throw new TypeError("Interaction target must be a THREE.Object3D");
    }
    const id = handlers.id || object.uuid;
    this.entries.set(id, { id, object, handlers });
    return () => this.unregister(id);
  }

  unregister(id) {
    const entry = this.entries.get(id);
    if (!entry) return;
    if (this.hovered === entry) this._setHovered(null, null);
    this.entries.delete(id);
  }

  setEnabled(value) {
    this.enabled = Boolean(value);
    if (!this.enabled) this._setHovered(null, null);
  }

  _setPointer(event) {
    const rect = this.domElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return false;
    this.pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    return true;
  }

  _intersections(event) {
    if (!this.enabled || !this._setPointer(event)) return [];
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const targets = [];
    for (const entry of this.entries.values()) {
      if (entry.object.visible) targets.push(entry.object);
    }
    return this.raycaster.intersectObjects(targets, true);
  }

  _entryFor(object) {
    let current = object;
    while (current) {
      for (const entry of this.entries.values()) {
        if (entry.object === current) return entry;
      }
      current = current.parent;
    }
    return null;
  }

  _setHovered(entry, point) {
    if (this.hovered === entry) return;
    if (this.hovered?.handlers.onLeave) {
      this.hovered.handlers.onLeave({ object: this.hovered.object });
    }
    this.hovered = entry;
    if (entry?.handlers.onHover) {
      entry.handlers.onHover({ object: entry.object, point });
    }
  }

  _onPointerMove(event) {
    const hit = this._intersections(event)[0];
    const entry = hit ? this._entryFor(hit.object) : null;
    this._setHovered(entry, hit?.point || null);
  }

  _onPointerLeave() {
    this._setHovered(null, null);
  }

  _onClick(event) {
    const hit = this._intersections(event)[0];
    if (!hit) return;
    const entry = this._entryFor(hit.object);
    if (entry?.handlers.onSelect) {
      entry.handlers.onSelect({ object: entry.object, point: hit.point });
    }
  }

  dispose() {
    this.domElement.removeEventListener("pointermove", this._onPointerMove);
    this.domElement.removeEventListener("pointerleave", this._onPointerLeave);
    this.domElement.removeEventListener("click", this._onClick);
    this._setHovered(null, null);
    this.entries.clear();
  }
}
