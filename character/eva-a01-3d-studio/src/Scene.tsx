import { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { EvaModel, SitStool } from "./EvaModel";
import { palette } from "./palette";
import { useStudio, VIEWS, type ViewId } from "./store";

function CameraRig() {
  const controls = useThree((s) => s.controls) as OrbitControlsImpl | null;
  const camera = useThree((s) => s.camera);
  const desired = useRef(new THREE.Vector3());
  const look = useRef(new THREE.Vector3());

  useFrame((_, raw) => {
    const dt = Math.min(raw, 0.1);
    const { view, turntable } = useStudio.getState();
    if (!controls) return;
    controls.autoRotate = view === "orbit" && turntable;
    controls.autoRotateSpeed = 0.85;
    if (view === "orbit") return;
    const preset = VIEWS[view as Exclude<ViewId, "orbit">];
    if (!preset) return;
    const compact = window.matchMedia("(max-width: 800px)").matches;
    const lift = compact && (view === "body" || view === "back") ? 0.28 : 0;
    const zoom = compact && (view === "body" || view === "back") ? 1.08 : 1;
    desired.current.set(preset.pos[0] * zoom, preset.pos[1] + lift * 0.2, preset.pos[2] * zoom);
    look.current.set(preset.target[0], preset.target[1] - lift, preset.target[2]);
    const a = 1 - Math.exp(-3.2 * dt);
    camera.position.lerp(desired.current, a);
    controls.target.lerp(look.current, a);
    controls.update();
  });

  return null;
}

function Stage() {
  return (
    <>
      <color attach="background" args={[palette.stage]} />
      <hemisphereLight args={[palette.hemiSky, palette.hemiGround, 0.78]} />
      <ambientLight intensity={0.32} color={palette.key} />
      <directionalLight position={[1.7, 3.4, 2.4]} intensity={1.65} color={palette.key} />
      <directionalLight position={[-2.6, 1.8, 1.5]} intensity={0.55} color={palette.fill} />
      <directionalLight position={[0.1, 2.4, -3]} intensity={0.9} color={palette.rim} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <circleGeometry args={[4.2, 64]} />
        <meshStandardMaterial color={palette.floor} roughness={1} />
      </mesh>
      <mesh position={[0, 1.35, 0]}>
        <cylinderGeometry args={[4.2, 4.2, 3.4, 48, 1, true]} />
        <meshStandardMaterial color={palette.cove} side={THREE.BackSide} roughness={1} />
      </mesh>
      <ContactShadows position={[0, 0.001, 0]} opacity={0.38} scale={5} blur={2.6} far={1.4} color={palette.shadow} />
      <EvaModel />
      <SitStool />
      <OrbitControls
        makeDefault
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        minDistance={0.48}
        maxDistance={6.5}
        minPolarAngle={0.35}
        maxPolarAngle={Math.PI / 2.02}
        onStart={() => useStudio.getState().grabCamera()}
      />
      <CameraRig />
    </>
  );
}

export function Scene() {
  return (
    <Canvas
      className="touch-none h-full w-full"
      camera={{ position: [0.32, 1.08, 3.55], fov: 30, near: 0.08, far: 40 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
        gl.outputColorSpace = THREE.SRGBColorSpace;
      }}
    >
      <Stage />
    </Canvas>
  );
}
