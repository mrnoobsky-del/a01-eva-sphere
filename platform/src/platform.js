import { InteractionRegistry } from "./interaction-registry.js";

export class A01Platform {
  constructor({
    THREE,
    mount,
    background = 0xf3f5f7,
    camera = {},
    Controls = null,
    controlsOptions = {},
    pixelRatioLimit = 2,
    rendererOptions = {}
  }) {
    if (!THREE) throw new TypeError("A01Platform requires the existing THREE namespace");
    if (!mount || typeof mount.appendChild !== "function") {
      throw new TypeError("A01Platform requires a valid mount element");
    }

    this.THREE = THREE;
    this.mount = mount;
    this.disposed = false;
    this.running = false;
    this.updateCallback = null;
    this.elapsed = 0;
    this.lastFrame = 0;
    this.pixelRatioLimit = Math.max(1, Number(pixelRatioLimit) || 2);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(background);

    const width = Math.max(1, mount.clientWidth || 1);
    const height = Math.max(1, mount.clientHeight || 1);
    this.camera = new THREE.PerspectiveCamera(
      camera.fov ?? 45,
      width / height,
      camera.near ?? 0.1,
      camera.far ?? 2000
    );
    const position = camera.position || [8, 6, 10];
    this.camera.position.set(position[0], position[1], position[2]);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
      ...rendererOptions
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.pixelRatioLimit));
    this.renderer.setSize(width, height, false);
    if ("outputColorSpace" in this.renderer && THREE.SRGBColorSpace) {
      this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    }
    this.renderer.domElement.style.display = "block";
    this.renderer.domElement.style.width = "100%";
    this.renderer.domElement.style.height = "100%";
    this.mount.appendChild(this.renderer.domElement);

    this.controls = Controls ? new Controls(this.camera, this.renderer.domElement) : null;
    if (this.controls && controlsOptions) Object.assign(this.controls, controlsOptions);

    this.interactions = new InteractionRegistry(
      THREE,
      this.camera,
      this.renderer.domElement
    );

    this._onResize = this.resize.bind(this);
    if (typeof ResizeObserver !== "undefined") {
      this.resizeObserver = new ResizeObserver(this._onResize);
      this.resizeObserver.observe(this.mount);
    } else {
      window.addEventListener("resize", this._onResize);
    }

    this._tick = this._tick.bind(this);
  }

  setUpdate(callback) {
    this.updateCallback = typeof callback === "function" ? callback : null;
  }

  start() {
    if (this.disposed) throw new Error("Cannot start a disposed A01Platform");
    if (this.running) return;
    this.running = true;
    this.lastFrame = 0;
    this.renderer.setAnimationLoop(this._tick);
  }

  stop() {
    if (!this.running) return;
    this.running = false;
    this.renderer.setAnimationLoop(null);
    this.lastFrame = 0;
  }

  _tick(timestamp) {
    if (!this.running || this.disposed) return;
    const delta = this.lastFrame ? Math.min((timestamp - this.lastFrame) / 1000, 0.1) : 0;
    this.lastFrame = timestamp;
    this.elapsed += delta;
    this.controls?.update?.();
    if (this.updateCallback) this.updateCallback(delta, this.elapsed);
    this.renderer.render(this.scene, this.camera);
  }

  resize() {
    if (this.disposed) return;
    const width = Math.max(1, this.mount.clientWidth || 1);
    const height = Math.max(1, this.mount.clientHeight || 1);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.pixelRatioLimit));
    this.renderer.setSize(width, height, false);
  }

  dispose() {
    if (this.disposed) return;
    this.stop();
    this.disposed = true;
    this.interactions.dispose();
    this.controls?.dispose?.();
    this.resizeObserver?.disconnect();
    if (!this.resizeObserver) window.removeEventListener("resize", this._onResize);
    this.renderer.dispose();
    if (this.renderer.domElement.parentNode === this.mount) {
      this.mount.removeChild(this.renderer.domElement);
    }
    this.scene.clear();
  }
}
