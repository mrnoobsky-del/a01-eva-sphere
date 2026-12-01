import { A01Platform } from "../src/platform.js";

export function createMinimalScene({ THREE, mount }) {
  const platform = new A01Platform({
    THREE,
    mount,
    background: 0xe9eef2,
    camera: { position: [5, 4, 7], fov: 42 }
  });

  const ambient = new THREE.HemisphereLight(0xffffff, 0x667080, 2);
  platform.scene.add(ambient);

  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(5, 8, 4);
  platform.scene.add(key);

  const geometry = new THREE.BoxGeometry(2, 2, 2);
  const material = new THREE.MeshStandardMaterial({
    color: 0xd9e2e8,
    metalness: 0.18,
    roughness: 0.38
  });
  const cube = new THREE.Mesh(geometry, material);
  platform.scene.add(cube);

  platform.interactions.register(cube, {
    id: "demo-cube",
    onHover: () => { mount.style.cursor = "pointer"; },
    onLeave: () => { mount.style.cursor = ""; },
    onSelect: () => { cube.rotation.y += Math.PI / 8; }
  });

  platform.start();
  return {
    platform,
    dispose() {
      platform.dispose();
      geometry.dispose();
      material.dispose();
      mount.style.cursor = "";
    }
  };
}
