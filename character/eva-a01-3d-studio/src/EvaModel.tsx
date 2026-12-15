import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { makeHairGeometry, makeIrisTexture, makeSkirtGeometry, makeStripeTexture } from "./geometry";
import { palette } from "./palette";
import { POSES, type Euler3 } from "./poses";
import { expressionById, useStudio } from "./store";

const HIP_Y = 0.86;
const THIGH = 0.39;
const SHIN = 0.39;
const UPPER = 0.27;
const FORE = 0.24;

type Mats = {
  skin: THREE.MeshPhysicalMaterial;
  lip: THREE.MeshPhysicalMaterial;
  brow: THREE.MeshStandardMaterial;
  lash: THREE.MeshStandardMaterial;
  blush: THREE.MeshBasicMaterial;
  sclera: THREE.MeshPhysicalMaterial;
  iris: THREE.MeshBasicMaterial;
  pupil: THREE.MeshBasicMaterial;
  catch: THREE.MeshBasicMaterial;
  hair: THREE.MeshPhysicalMaterial;
  hairCap: THREE.MeshPhysicalMaterial;
  sweater: THREE.MeshPhysicalMaterial;
  sleeveUpper: THREE.MeshPhysicalMaterial;
  sleeveFore: THREE.MeshPhysicalMaterial;
  tights: THREE.MeshPhysicalMaterial;
  skirt: THREE.MeshPhysicalMaterial;
  shoe: THREE.MeshPhysicalMaterial;
  choker: THREE.MeshPhysicalMaterial;
  metal: THREE.MeshStandardMaterial;
  teeth: THREE.MeshStandardMaterial;
  mouth: THREE.MeshStandardMaterial;
};

function useMaterials(): Mats {
  const mats = useMemo(() => {
    const irisMap = makeIrisTexture();
    const sweaterMap = makeStripeTexture(4.2);
    const upperMap = makeStripeTexture(2.2);
    const foreMap = makeStripeTexture(3.4);
    const skin = new THREE.MeshPhysicalMaterial({
      color: palette.skin,
      roughness: 0.58,
      metalness: 0,
      sheen: 0.28,
      sheenColor: new THREE.Color("#ffd0c4"),
      sheenRoughness: 0.7,
      clearcoat: 0.06,
      clearcoatRoughness: 0.65,
    });
    const sweater = (map: THREE.Texture) =>
      new THREE.MeshPhysicalMaterial({
        map,
        roughness: 0.92,
        metalness: 0,
        side: THREE.DoubleSide,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      });
    const bag: Mats = {
      skin,
      lip: new THREE.MeshPhysicalMaterial({
        color: palette.lip,
        roughness: 0.34,
        metalness: 0,
        clearcoat: 0.45,
        clearcoatRoughness: 0.35,
        sheen: 0.4,
        sheenColor: new THREE.Color("#ffd0d4"),
      }),
      brow: new THREE.MeshStandardMaterial({ color: palette.brow, roughness: 0.7 }),
      lash: new THREE.MeshStandardMaterial({ color: palette.lash, roughness: 0.45 }),
      blush: new THREE.MeshBasicMaterial({
        color: palette.blush,
        transparent: true,
        opacity: 0.34,
        depthWrite: false,
      }),
      sclera: new THREE.MeshPhysicalMaterial({
        color: palette.sclera,
        roughness: 0.28,
        clearcoat: 0.4,
        clearcoatRoughness: 0.2,
      }),
      iris: new THREE.MeshBasicMaterial({ map: irisMap }),
      pupil: new THREE.MeshBasicMaterial({ color: palette.pupil }),
      catch: new THREE.MeshBasicMaterial({ color: palette.catch }),
      hair: new THREE.MeshPhysicalMaterial({
        vertexColors: true,
        roughness: 0.48,
        metalness: 0.03,
        sheen: 0.9,
        sheenColor: new THREE.Color("#ffe7b8"),
        sheenRoughness: 0.35,
        clearcoat: 0.12,
        side: THREE.DoubleSide,
      }),
      hairCap: new THREE.MeshPhysicalMaterial({
        color: palette.hairCap,
        roughness: 0.5,
        metalness: 0.03,
        sheen: 0.7,
        sheenColor: new THREE.Color("#fff0cc"),
      }),
      sweater: sweater(sweaterMap),
      sleeveUpper: sweater(upperMap),
      sleeveFore: sweater(foreMap),
      tights: new THREE.MeshPhysicalMaterial({
        color: palette.tights,
        roughness: 0.28,
        metalness: 0.08,
        clearcoat: 0.55,
        clearcoatRoughness: 0.22,
        sheen: 0.6,
        sheenColor: new THREE.Color("#9a9094"),
      }),
      skirt: new THREE.MeshPhysicalMaterial({
        color: palette.skirt,
        roughness: 0.72,
        metalness: 0.02,
        side: THREE.DoubleSide,
      }),
      shoe: new THREE.MeshPhysicalMaterial({
        color: palette.shoe,
        roughness: 0.32,
        metalness: 0.12,
        clearcoat: 0.65,
        clearcoatRoughness: 0.25,
      }),
      choker: new THREE.MeshPhysicalMaterial({ color: palette.choker, roughness: 0.4, metalness: 0.15 }),
      metal: new THREE.MeshStandardMaterial({ color: palette.metal, roughness: 0.25, metalness: 0.85 }),
      teeth: new THREE.MeshStandardMaterial({ color: palette.teeth, roughness: 0.4 }),
      mouth: new THREE.MeshStandardMaterial({ color: palette.mouth, roughness: 0.7 }),
    };
    return bag;
  }, []);

  useEffect(() => {
    return () => {
      for (const m of Object.values(mats)) {
        const mat = m as THREE.Material & { map?: THREE.Texture | null };
        mat.map?.dispose();
        mat.dispose();
      }
    };
  }, [mats]);

  return mats;
}

function dampEuler(g: THREE.Object3D, target: Euler3, lambda: number, dt: number) {
  g.rotation.x = THREE.MathUtils.damp(g.rotation.x, target[0], lambda, dt);
  g.rotation.y = THREE.MathUtils.damp(g.rotation.y, target[1], lambda, dt);
  g.rotation.z = THREE.MathUtils.damp(g.rotation.z, target[2], lambda, dt);
}

function Eye({
  side,
  mats,
  lidRef,
  lookRef,
}: {
  side: 1 | -1;
  mats: Mats;
  lidRef: RefObject<THREE.Group | null>;
  lookRef: RefObject<THREE.Group | null>;
}) {
  return (
    <group position={[0.036 * side, 0.016, 0.086]}>
      <group ref={lookRef}>
        <mesh material={mats.sclera} scale={[1.05, 0.78, 0.62]}>
          <sphereGeometry args={[0.0195, 28, 20]} />
        </mesh>
        <mesh material={mats.iris} position={[0, 0, 0.012]}>
          <circleGeometry args={[0.0094, 32]} />
        </mesh>
        <mesh material={mats.pupil} position={[0, 0, 0.013]}>
          <circleGeometry args={[0.0047, 24]} />
        </mesh>
        <mesh material={mats.catch} position={[0.0032, 0.0034, 0.014]}>
          <circleGeometry args={[0.0021, 12]} />
        </mesh>
        <mesh material={mats.catch} position={[-0.0024, -0.0016, 0.014]}>
          <circleGeometry args={[0.0009, 8]} />
        </mesh>
        <group ref={lidRef}>
          <mesh material={mats.skin} position={[0, 0.006, 0.004]} rotation={[0.35, 0, 0]}>
            <sphereGeometry args={[0.021, 22, 12, 0, Math.PI * 2, 0, Math.PI * 0.38]} />
          </mesh>
          <mesh material={mats.lash} position={[0, 0.001, 0.014]} rotation={[0.15, 0, 0]}>
            <torusGeometry args={[0.0165, 0.00115, 4, 18, Math.PI * 0.92]} />
          </mesh>
        </group>
        <mesh material={mats.skin} position={[0, -0.012, 0.006]} rotation={[-0.45, 0, 0]} scale={[1, 0.45, 0.7]}>
          <sphereGeometry args={[0.018, 16, 10]} />
        </mesh>
      </group>
    </group>
  );
}

function Face({ mats }: { mats: Mats }) {
  const lidL = useRef<THREE.Group>(null);
  const lidR = useRef<THREE.Group>(null);
  const lookL = useRef<THREE.Group>(null);
  const lookR = useRef<THREE.Group>(null);
  const browL = useRef<THREE.Mesh>(null);
  const browR = useRef<THREE.Mesh>(null);
  const mouth = useRef<THREE.Group>(null);
  const upper = useRef<THREE.Mesh>(null);
  const lower = useRef<THREE.Mesh>(null);
  const cavity = useRef<THREE.Mesh>(null);
  const teeth = useRef<THREE.Mesh>(null);
  const blushL = useRef<THREE.Mesh>(null);
  const blushR = useRef<THREE.Mesh>(null);
  const blink = useRef(0);
  const blinking = useRef(false);
  const blinkT = useRef(0);
  const nextBlink = useRef(1.6);
  const face = useRef({
    smile: 0.4,
    eye: 0.96,
    brow: 0.1,
    inner: 0,
    open: 0,
    lookX: 0,
    lookY: 0,
    wink: 0,
  });

  useFrame((state, raw) => {
    const dt = Math.min(raw, 0.1);
    const expr = expressionById[useStudio.getState().expression];
    const f = face.current;
    const k = 7;
    f.smile = THREE.MathUtils.damp(f.smile, expr.smile, k, dt);
    f.eye = THREE.MathUtils.damp(f.eye, expr.eye, k, dt);
    f.brow = THREE.MathUtils.damp(f.brow, expr.brow, k, dt);
    f.inner = THREE.MathUtils.damp(f.inner, expr.inner, k, dt);
    f.open = THREE.MathUtils.damp(f.open, expr.open, k, dt);
    f.lookX = THREE.MathUtils.damp(f.lookX, expr.lookX, k, dt);
    f.lookY = THREE.MathUtils.damp(f.lookY, expr.lookY, k, dt);
    f.wink = THREE.MathUtils.damp(f.wink, expr.wink, 10, dt);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const time = state.clock.elapsedTime;
    if (!reduced) {
      if (!blinking.current && time > nextBlink.current) {
        blinking.current = true;
        blinkT.current = 0;
      }
      if (blinking.current) {
        blinkT.current += dt;
        const u = blinkT.current / 0.13;
        const tri = u < 0.45 ? u / 0.45 : Math.max(0, 1 - (u - 0.45) / 0.55);
        blink.current = tri;
        if (u >= 1) {
          blinking.current = false;
          blink.current = 0;
          nextBlink.current = time + 2.2 + Math.random() * 2.8;
        }
      }
    } else {
      blink.current = 0;
    }

    const smileLift = Math.max(f.smile, 0);
    const setLid = (lid: THREE.Group | null, wink: number) => {
      if (!lid) return;
      const open = f.eye * (1 - wink * f.wink);
      const shut = THREE.MathUtils.clamp(1 - open, 0, 1.35);
      const wide = Math.max(open - 1, 0);
      lid.rotation.x = -0.08 + shut * 0.7 - wide * 0.18 - smileLift * 0.1 + blink.current * 0.62 * (1 - wink * 0.2);
    };
    setLid(lidL.current, 1);
    setLid(lidR.current, 0);

    const look = (g: THREE.Group | null, sign: number) => {
      if (!g) return;
      g.rotation.y = f.lookX * 0.45 * sign * 0.15 + f.lookX * 0.35;
      g.rotation.x = -f.lookY * 0.4;
    };
    look(lookL.current, 1);
    look(lookR.current, -1);

    const placeBrow = (m: THREE.Mesh | null, sign: number) => {
      if (!m) return;
      m.position.y = 0.052 + f.brow * 0.012 + smileLift * 0.003;
      m.rotation.set(0.25, sign * -0.35, Math.PI / 2 + sign * (0.18 + f.inner * 0.45 - f.brow * 0.2));
    };
    placeBrow(browL.current, -1);
    placeBrow(browR.current, 1);

    if (mouth.current) {
      mouth.current.position.y = -0.05 + f.smile * 0.006;
      mouth.current.scale.x = 1 + Math.max(f.smile, 0) * 0.16 + Math.min(f.smile, 0) * 0.1;
      mouth.current.rotation.z = 0;
    }
    if (upper.current) upper.current.position.y = 0.0055 + f.open * 0.004;
    if (lower.current) lower.current.position.y = -0.008 - f.open * 0.016 + f.smile * 0.001;
    if (cavity.current) {
      cavity.current.scale.y = 0.12 + f.open * 1.35;
      cavity.current.scale.x = 0.85 + f.open * 0.2;
    }
    if (teeth.current) {
      teeth.current.scale.y = f.open > 0.12 ? 0.45 + f.open * 0.7 : 0.001;
      teeth.current.position.y = 0.001 - f.open * 0.002;
    }
    const blushOp = 0.28 + smileLift * 0.16;
    if (blushL.current) (blushL.current.material as THREE.MeshBasicMaterial).opacity = blushOp;
    if (blushR.current) (blushR.current.material as THREE.MeshBasicMaterial).opacity = blushOp;
  });

  return (
    <group>
      <Eye side={1} mats={mats} lidRef={lidL} lookRef={lookL} />
      <Eye side={-1} mats={mats} lidRef={lidR} lookRef={lookR} />

      <mesh ref={browL} material={mats.brow} position={[0.038, 0.052, 0.092]} rotation={[0.15, 0.25, 0.22]} scale={[1, 0.28, 0.32]}>
        <capsuleGeometry args={[0.011, 0.03, 4, 8]} />
      </mesh>
      <mesh ref={browR} material={mats.brow} position={[-0.038, 0.052, 0.092]} rotation={[0.15, -0.25, -0.22]} scale={[1, 0.28, 0.32]}>
        <capsuleGeometry args={[0.011, 0.03, 4, 8]} />
      </mesh>

      <mesh material={mats.skin} position={[0, -0.004, 0.1]} scale={[0.62, 0.95, 0.72]}>
        <sphereGeometry args={[0.016, 18, 14]} />
      </mesh>
      <mesh material={mats.skin} position={[0, -0.02, 0.108]} scale={[0.78, 0.62, 0.7]}>
        <sphereGeometry args={[0.014, 18, 14]} />
      </mesh>
      <mesh material={mats.skin} position={[0.008, -0.026, 0.1]} scale={[0.7, 0.45, 0.55]}>
        <sphereGeometry args={[0.007, 12, 10]} />
      </mesh>
      <mesh material={mats.skin} position={[-0.008, -0.026, 0.1]} scale={[0.7, 0.45, 0.55]}>
        <sphereGeometry args={[0.007, 12, 10]} />
      </mesh>

      <group ref={mouth} position={[0, -0.05, 0.09]}>
        <mesh ref={cavity} material={mats.mouth} position={[0, -0.001, -0.006]} scale={[0.9, 0.12, 0.35]}>
          <sphereGeometry args={[0.02, 16, 12]} />
        </mesh>
        <mesh ref={teeth} material={mats.teeth} position={[0, 0.001, 0.001]} scale={[0.72, 0.001, 0.28]}>
          <boxGeometry args={[0.034, 0.012, 0.012]} />
        </mesh>
        <mesh ref={upper} material={mats.lip} position={[0, 0.0055, 0.002]} scale={[1.2, 0.34, 0.52]}>
          <sphereGeometry args={[0.022, 24, 16]} />
        </mesh>
        <mesh ref={lower} material={mats.lip} position={[0, -0.008, 0.004]} scale={[1.08, 0.5, 0.58]}>
          <sphereGeometry args={[0.023, 24, 16]} />
        </mesh>
      </group>

      <mesh ref={blushL} material={mats.blush} position={[0.055, -0.02, 0.086]} rotation={[0, 0.45, 0]}>
        <circleGeometry args={[0.028, 24]} />
      </mesh>
      <mesh ref={blushR} material={mats.blush} position={[-0.055, -0.02, 0.086]} rotation={[0, -0.45, 0]}>
        <circleGeometry args={[0.028, 24]} />
      </mesh>

      <mesh material={mats.skin} position={[0.104, -0.006, 0]} rotation={[0, 0, -0.2]} scale={[0.32, 0.78, 0.48]}>
        <sphereGeometry args={[0.042, 16, 12]} />
      </mesh>
      <mesh material={mats.skin} position={[-0.104, -0.006, 0]} rotation={[0, 0, 0.2]} scale={[0.32, 0.78, 0.48]}>
        <sphereGeometry args={[0.042, 16, 12]} />
      </mesh>
    </group>
  );
}

function Hand({
  mats,
  sign,
  fingerRef,
}: {
  mats: Mats;
  sign: 1 | -1;
  fingerRef: RefObject<THREE.Group | null>;
}) {
  return (
    <group>
      <mesh material={mats.skin} position={[0, -0.026, 0]} scale={[0.92, 1.05, 0.46]}>
        <sphereGeometry args={[0.02, 16, 12]} />
      </mesh>
      <mesh material={mats.skin} position={[0.018 * sign, -0.028, 0.006]} rotation={[0.5, 0, -0.7 * sign]}>
        <capsuleGeometry args={[0.005, 0.016, 4, 6]} />
      </mesh>
      <group ref={fingerRef} position={[0, -0.046, 0.002]}>
        {[-0.012, -0.004, 0.004, 0.012].map((x) => (
          <mesh key={x} material={mats.skin} position={[x, -0.016, 0]}>
            <capsuleGeometry args={[0.0042, 0.018, 3, 6]} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function Shoe({ mats }: { mats: Mats }) {
  return (
    <group position={[0, -0.02, 0.015]}>
      <mesh material={mats.shoe} position={[0, 0.018, 0.02]}>
        <boxGeometry args={[0.068, 0.016, 0.155]} />
      </mesh>
      <mesh material={mats.shoe} position={[0, 0.03, -0.048]}>
        <boxGeometry args={[0.06, 0.038, 0.048]} />
      </mesh>
      <mesh material={mats.shoe} position={[0, 0.042, 0.028]} scale={[0.78, 0.5, 1.2]}>
        <sphereGeometry args={[0.04, 20, 14]} />
      </mesh>
      <mesh material={mats.shoe} position={[0, 0.038, 0.072]} scale={[0.82, 0.48, 0.7]}>
        <sphereGeometry args={[0.032, 16, 12]} />
      </mesh>
    </group>
  );
}

export function EvaModel() {
  const mats = useMaterials();
  const hair = useMemo(() => makeHairGeometry(), []);
  const skirt = useMemo(() => makeSkirtGeometry(), []);
  const torsoLathe = useMemo(
    () =>
      new THREE.LatheGeometry(
        [
          new THREE.Vector2(0.128, -0.03),
          new THREE.Vector2(0.112, 0.04),
          new THREE.Vector2(0.116, 0.1),
          new THREE.Vector2(0.136, 0.16),
          new THREE.Vector2(0.15, 0.21),
          new THREE.Vector2(0.136, 0.27),
          new THREE.Vector2(0.112, 0.33),
          new THREE.Vector2(0.072, 0.39),
          new THREE.Vector2(0.05, 0.45),
        ],
        32,
      ),
    [],
  );
  const sweaterLathe = useMemo(
    () =>
      new THREE.LatheGeometry(
        [
          new THREE.Vector2(0.142, -0.02),
          new THREE.Vector2(0.126, 0.05),
          new THREE.Vector2(0.132, 0.12),
          new THREE.Vector2(0.164, 0.2),
          new THREE.Vector2(0.156, 0.26),
          new THREE.Vector2(0.138, 0.28),
        ],
        32,
      ),
    [],
  );

  const root = useRef<THREE.Group>(null);
  const hips = useRef<THREE.Group>(null);
  const torso = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const lArm = useRef<THREE.Group>(null);
  const lFore = useRef<THREE.Group>(null);
  const lHand = useRef<THREE.Group>(null);
  const rArm = useRef<THREE.Group>(null);
  const rFore = useRef<THREE.Group>(null);
  const rHand = useRef<THREE.Group>(null);
  const lThigh = useRef<THREE.Group>(null);
  const lShin = useRef<THREE.Group>(null);
  const lFoot = useRef<THREE.Group>(null);
  const rThigh = useRef<THREE.Group>(null);
  const rShin = useRef<THREE.Group>(null);
  const rFoot = useRef<THREE.Group>(null);
  const lFingers = useRef<THREE.Group>(null);
  const rFingers = useRef<THREE.Group>(null);
  const booted = useRef(false);

  useEffect(() => {
    return () => {
      hair.dispose();
      skirt.dispose();
      torsoLathe.dispose();
      sweaterLathe.dispose();
    };
  }, [hair, skirt, torsoLathe, sweaterLathe]);

  useFrame((state, raw) => {
    const dt = Math.min(raw, 0.1);
    const pose = POSES[useStudio.getState().pose];
    const lambda = booted.current ? 5.5 : 40;
    booted.current = true;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = state.clock.elapsedTime;
    const idle = reduced ? 0 : 1;
    const lively = pose.id === "sit" || pose.id === "recline" ? 0 : 1;

    if (root.current) {
      dampEuler(root.current, pose.root, lambda, dt);
      root.current.position.x = THREE.MathUtils.damp(root.current.position.x, pose.rootPos[0], lambda, dt);
      root.current.position.y = THREE.MathUtils.damp(root.current.position.y, pose.rootPos[1], lambda, dt);
      root.current.position.z = THREE.MathUtils.damp(root.current.position.z, pose.rootPos[2], lambda, dt);
    }
    if (hips.current) {
      dampEuler(
        hips.current,
        [
          pose.hips[0],
          pose.hips[1] + Math.sin(t * 0.45) * 0.02 * idle * lively,
          pose.hips[2] + Math.sin(t * 0.7) * 0.012 * idle * lively,
        ],
        lambda,
        dt,
      );
    }
    if (torso.current) {
      dampEuler(
        torso.current,
        [pose.torso[0] + Math.sin(t * 1.55) * 0.012 * idle, pose.torso[1], pose.torso[2]],
        lambda,
        dt,
      );
    }
    if (head.current) {
      dampEuler(
        head.current,
        [
          pose.head[0] + Math.sin(t * 0.9) * 0.015 * idle * lively,
          pose.head[1] + Math.sin(t * 0.38) * 0.03 * idle * lively,
          pose.head[2] + Math.sin(t * 0.33) * 0.01 * idle,
        ],
        lambda,
        dt,
      );
    }

    const wave = pose.wave && !reduced ? Math.sin(t * 6.4) * 0.42 : 0;
    const arms: [React.RefObject<THREE.Group | null>, Euler3][] = [
      [lArm, pose.lArm],
      [lFore, pose.lFore],
      [lHand, pose.lHand],
      [rArm, pose.rArm],
      [rFore, [pose.rFore[0], pose.rFore[1], pose.rFore[2] + wave * 0.18]],
      [rHand, [pose.rHand[0], pose.rHand[1], pose.rHand[2] + wave]],
      [lThigh, pose.lThigh],
      [lShin, pose.lShin],
      [lFoot, pose.lFoot],
      [rThigh, pose.rThigh],
      [rShin, pose.rShin],
      [rFoot, pose.rFoot],
    ];
    for (const [ref, euler] of arms) {
      if (ref.current) dampEuler(ref.current, euler, lambda, dt);
    }
    if (lFingers.current) {
      lFingers.current.rotation.x = THREE.MathUtils.damp(lFingers.current.rotation.x, -pose.lCurl * 1.05, lambda, dt);
    }
    if (rFingers.current) {
      rFingers.current.rotation.x = THREE.MathUtils.damp(rFingers.current.rotation.x, -pose.rCurl * 1.05, lambda, dt);
    }
  });

  return (
    <group ref={root}>
      <group ref={hips} position={[0, HIP_Y, 0]}>
        <mesh material={mats.tights} scale={[1.25, 0.72, 1.05]}>
          <sphereGeometry args={[0.115, 28, 20]} />
        </mesh>
        <mesh material={mats.skirt} geometry={skirt} position={[0, 0.02, 0]} />
        <mesh material={mats.skirt} position={[0, 0.012, 0]}>
          <cylinderGeometry args={[0.132, 0.138, 0.028, 28]} />
        </mesh>

        <group ref={lThigh} position={[-0.082, -0.02, 0]}>
          <mesh material={mats.tights} position={[0, -THIGH / 2, 0]}>
            <cylinderGeometry args={[0.064, 0.05, THIGH, 22]} />
          </mesh>
          <mesh material={mats.tights}>
            <sphereGeometry args={[0.064, 18, 14]} />
          </mesh>
          <group ref={lShin} position={[0, -THIGH, 0]}>
            <mesh material={mats.tights}>
              <sphereGeometry args={[0.05, 16, 12]} />
            </mesh>
            <mesh material={mats.tights} position={[0, -SHIN / 2, 0]}>
              <cylinderGeometry args={[0.048, 0.034, SHIN, 20]} />
            </mesh>
            <group ref={lFoot} position={[0, -SHIN, 0]}>
              <Shoe mats={mats} />
            </group>
          </group>
        </group>
        <group ref={rThigh} position={[0.082, -0.02, 0]}>
          <mesh material={mats.tights} position={[0, -THIGH / 2, 0]}>
            <cylinderGeometry args={[0.064, 0.05, THIGH, 22]} />
          </mesh>
          <mesh material={mats.tights}>
            <sphereGeometry args={[0.064, 18, 14]} />
          </mesh>
          <group ref={rShin} position={[0, -THIGH, 0]}>
            <mesh material={mats.tights}>
              <sphereGeometry args={[0.05, 16, 12]} />
            </mesh>
            <mesh material={mats.tights} position={[0, -SHIN / 2, 0]}>
              <cylinderGeometry args={[0.048, 0.034, SHIN, 20]} />
            </mesh>
            <group ref={rFoot} position={[0, -SHIN, 0]}>
              <Shoe mats={mats} />
            </group>
          </group>
        </group>

        <group ref={torso} position={[0, 0.05, 0]}>
          <mesh material={mats.skin} geometry={torsoLathe} />
          <mesh material={mats.sweater} geometry={sweaterLathe} />

          <group position={[0, 0.45, 0.01]}>
            <mesh material={mats.skin}>
              <cylinderGeometry args={[0.048, 0.054, 0.1, 20]} />
            </mesh>
            <mesh material={mats.choker} position={[0, -0.03, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.052, 0.007, 10, 28]} />
            </mesh>
            <mesh material={mats.metal} position={[0, -0.03, 0.052]}>
              <torusGeometry args={[0.008, 0.0022, 8, 14]} />
            </mesh>
            <group ref={head} position={[0, 0.1, 0.012]}>
              <mesh material={mats.skin} scale={[0.98, 1.16, 1.02]}>
                <sphereGeometry args={[0.112, 40, 32]} />
              </mesh>
              <mesh material={mats.skin} position={[0, -0.07, 0.03]} scale={[0.78, 0.55, 0.7]}>
                <sphereGeometry args={[0.055, 20, 16]} />
              </mesh>
              <mesh material={mats.skin} position={[0.05, -0.012, 0.04]} scale={[0.7, 0.55, 0.6]}>
                <sphereGeometry args={[0.045, 16, 12]} />
              </mesh>
              <mesh material={mats.skin} position={[-0.05, -0.012, 0.04]} scale={[0.7, 0.55, 0.6]}>
                <sphereGeometry args={[0.045, 16, 12]} />
              </mesh>
              <Face mats={mats} />
              <mesh material={mats.hairCap} position={[0, 0.028, -0.02]} scale={[1.04, 0.82, 1.06]}>
                <sphereGeometry args={[0.12, 36, 24, 0, Math.PI * 2, 0, Math.PI * 0.56]} />
              </mesh>
              <mesh material={mats.hair} geometry={hair} />
            </group>
          </group>

          <group ref={lArm} position={[0.175, 0.36, 0]}>
            <mesh material={mats.skin}>
              <sphereGeometry args={[0.05, 18, 14]} />
            </mesh>
            <mesh material={mats.skin} position={[0, -UPPER / 2, 0]}>
              <cylinderGeometry args={[0.038, 0.032, UPPER, 18]} />
            </mesh>
            <mesh material={mats.sleeveUpper} position={[0, -0.19, 0]}>
              <cylinderGeometry args={[0.048, 0.044, 0.15, 18, 1, true]} />
            </mesh>
            <group ref={lFore} position={[0, -UPPER, 0]}>
              <mesh material={mats.skin}>
                <sphereGeometry args={[0.034, 14, 12]} />
              </mesh>
              <mesh material={mats.skin} position={[0, -FORE / 2, 0]}>
                <cylinderGeometry args={[0.032, 0.026, FORE, 16]} />
              </mesh>
              <mesh material={mats.sleeveFore} position={[0, -FORE / 2 + 0.01, 0]}>
                <cylinderGeometry args={[0.044, 0.036, FORE + 0.02, 16, 1, true]} />
              </mesh>
              <group ref={lHand} position={[0, -FORE, 0]}>
                <Hand mats={mats} sign={1} fingerRef={lFingers} />
              </group>
            </group>
          </group>

          <group ref={rArm} position={[-0.175, 0.36, 0]}>
            <mesh material={mats.skin}>
              <sphereGeometry args={[0.05, 18, 14]} />
            </mesh>
            <mesh material={mats.skin} position={[0, -UPPER / 2, 0]}>
              <cylinderGeometry args={[0.038, 0.032, UPPER, 18]} />
            </mesh>
            <mesh material={mats.sleeveUpper} position={[0, -0.19, 0]}>
              <cylinderGeometry args={[0.048, 0.044, 0.15, 18, 1, true]} />
            </mesh>
            <group ref={rFore} position={[0, -UPPER, 0]}>
              <mesh material={mats.skin}>
                <sphereGeometry args={[0.034, 14, 12]} />
              </mesh>
              <mesh material={mats.skin} position={[0, -FORE / 2, 0]}>
                <cylinderGeometry args={[0.032, 0.026, FORE, 16]} />
              </mesh>
              <mesh material={mats.sleeveFore} position={[0, -FORE / 2 + 0.01, 0]}>
                <cylinderGeometry args={[0.044, 0.036, FORE + 0.02, 16, 1, true]} />
              </mesh>
              <group ref={rHand} position={[0, -FORE, 0]}>
                <Hand mats={mats} sign={-1} fingerRef={rFingers} />
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}

export function SitStool() {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, raw) => {
    const dt = Math.min(raw, 0.1);
    const on = useStudio.getState().pose === "sit" ? 1 : 0;
    if (!ref.current) return;
    const s = THREE.MathUtils.damp(ref.current.scale.y, on, 8, dt);
    ref.current.scale.set(s, s, s);
    ref.current.visible = s > 0.02;
  });
  return (
    <group ref={ref} position={[0, 0.2, 0]} scale={[0, 0, 0]}>
      <mesh>
        <cylinderGeometry args={[0.2, 0.22, 0.4, 32]} />
        <meshStandardMaterial color={palette.stool} roughness={0.86} />
      </mesh>
    </group>
  );
}
