import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { palette } from "./palette";

export function makeSkirtGeometry() {
  const pleats = 26;
  const rows = 7;
  const topR = 0.122;
  const botR = 0.21;
  const length = 0.2;
  const positions: number[] = [];

  const quad = (
    aA: number,
    rA0: number,
    rA1: number,
    aB: number,
    rB0: number,
    rB1: number,
    y0: number,
    y1: number,
  ) => {
    const p = (a: number, r: number, y: number) => [Math.cos(a) * r, y, Math.sin(a) * r];
    const p00 = p(aA, rA0, y0);
    const p10 = p(aB, rB0, y0);
    const p01 = p(aA, rA1, y1);
    const p11 = p(aB, rB1, y1);
    positions.push(...p00, ...p10, ...p01, ...p10, ...p11, ...p01);
  };

  for (let i = 0; i < pleats; i++) {
    const a0 = (i / pleats) * Math.PI * 2;
    const a1 = ((i + 0.5) / pleats) * Math.PI * 2;
    const a2 = ((i + 1) / pleats) * Math.PI * 2;
    for (let y = 0; y < rows; y++) {
      const t0 = y / rows;
      const t1 = (y + 1) / rows;
      const y0 = -t0 * length;
      const y1 = -t1 * length;
      const flare = (t: number) => topR + (botR - topR) * Math.pow(t, 0.9);
      const depth = (t: number) => 0.003 + t * 0.013;
      quad(a0, flare(t0) + depth(t0), flare(t1) + depth(t1), a1, flare(t0) - depth(t0) * 0.55, flare(t1) - depth(t1) * 0.55, y0, y1);
      quad(a1, flare(t0) - depth(t0) * 0.55, flare(t1) - depth(t1) * 0.55, a2, flare(t0) + depth(t0), flare(t1) + depth(t1), y0, y1);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.computeVertexNormals();
  return geo;
}

function hash(i: number) {
  const x = Math.sin(i * 127.1 + 3.7) * 43758.5453;
  return x - Math.floor(x);
}

function makeRibbon(pts: THREE.Vector3[], width: number, colorA: THREE.Color, colorB: THREE.Color) {
  const positions: number[] = [];
  const normals: number[] = [];
  const colors: number[] = [];
  const left: THREE.Vector3[] = [];
  const right: THREE.Vector3[] = [];
  const norms: THREE.Vector3[] = [];
  const up = new THREE.Vector3(0, 1, 0);
  const alt = new THREE.Vector3(1, 0, 0);

  for (let i = 0; i < pts.length; i++) {
    const prev = pts[Math.max(0, i - 1)]!;
    const next = pts[Math.min(pts.length - 1, i + 1)]!;
    const tangent = next.clone().sub(prev);
    if (tangent.lengthSq() < 1e-8) tangent.set(0, -1, 0);
    tangent.normalize();
    let side = new THREE.Vector3().crossVectors(up, tangent);
    if (side.lengthSq() < 1e-4) side.crossVectors(alt, tangent);
    side.normalize();
    const n = new THREE.Vector3().crossVectors(tangent, side).normalize();
    const w = width * (1 - (i / (pts.length - 1)) * 0.28);
    left.push(pts[i]!.clone().addScaledVector(side, w));
    right.push(pts[i]!.clone().addScaledVector(side, -w));
    norms.push(n);
  }

  const tint = new THREE.Color();
  for (let i = 0; i < pts.length - 1; i++) {
    const quad = [left[i]!, right[i]!, left[i + 1]!, right[i]!, right[i + 1]!, left[i + 1]!];
    const ns = [norms[i]!, norms[i]!, norms[i + 1]!, norms[i]!, norms[i + 1]!, norms[i + 1]!];
    const ts = [
      i / (pts.length - 1),
      i / (pts.length - 1),
      (i + 1) / (pts.length - 1),
      i / (pts.length - 1),
      (i + 1) / (pts.length - 1),
      (i + 1) / (pts.length - 1),
    ];
    for (let k = 0; k < 6; k++) {
      positions.push(quad[k]!.x, quad[k]!.y, quad[k]!.z);
      normals.push(ns[k]!.x, ns[k]!.y, ns[k]!.z);
      tint.copy(colorA).lerp(colorB, ts[k]!);
      colors.push(tint.r, tint.g, tint.b);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  return geo;
}

export function makeHairGeometry() {
  const pieces: THREE.BufferGeometry[] = [];
  const root = new THREE.Color(palette.hairRoot);
  const tip = new THREE.Color(palette.hairTip);

  const push = (pts: THREE.Vector3[], width: number, seed: number) => {
    const a = root.clone().lerp(tip, 0.15 + hash(seed) * 0.2);
    const b = tip.clone().lerp(new THREE.Color("#fff4d4"), hash(seed + 4) * 0.35);
    if (hash(seed + 9) > 0.72) a.offsetHSL(0.02, 0.05, -0.06);
    pieces.push(makeRibbon(pts, width, a, b));
  };

  for (let i = 0; i < 12; i++) {
    const x = -0.078 + (i / 11) * 0.156;
    const seed = hash(i + 2);
    const pts: THREE.Vector3[] = [];
    for (let s = 0; s <= 5; s++) {
      const t = s / 5;
      pts.push(
        new THREE.Vector3(
          x * (0.28 + t * 0.92) + Math.sin(t * 5.2 + seed * 8) * 0.005,
          0.098 - t * 0.06 + (seed - 0.5) * 0.008,
          0.03 + t * 0.062 + Math.sin(t * Math.PI) * 0.012,
        ),
      );
    }
    push(pts, 0.012 + seed * 0.006, i + 2);
  }

  for (let n = 0; n < 2; n++) {
    const sign = n === 0 ? 1 : -1;
    for (let i = 0; i < 5; i++) {
      const seed = hash(30 + n * 10 + i);
      const pts: THREE.Vector3[] = [];
      for (let s = 0; s <= 6; s++) {
        const t = s / 6;
        const curl = t > 0.72 ? (t - 0.72) * 0.05 : 0;
        pts.push(
          new THREE.Vector3(
            sign * (0.078 + t * 0.028 - curl) + Math.sin(t * 7 + seed * 5) * 0.008,
            0.055 - t * 0.17 + Math.sin(t * 3.2 + i) * 0.008,
            0.055 * (1 - t * 0.35) + Math.cos(t * 5 + seed * 4) * 0.012 - curl * 0.3,
          ),
        );
      }
      push(pts, 0.014, 40 + n * 8 + i);
    }
  }

  const around = 20;
  for (let i = 0; i < around; i++) {
    const theta = 0.72 + (i / (around - 1)) * (Math.PI * 2 - 1.44);
    const seed = hash(80 + i);
    const pts: THREE.Vector3[] = [];
    for (let s = 0; s <= 6; s++) {
      const t = s / 6;
      const curl = t > 0.78 ? (t - 0.78) * 0.045 : 0;
      const r = 0.1 + t * 0.03 - curl + Math.sin(t * Math.PI * 2 + i * 0.7) * 0.006;
      const y = 0.075 - t * 0.185 + Math.sin(t * 4 + seed * 6) * 0.006;
      pts.push(new THREE.Vector3(Math.sin(theta) * r, y, Math.cos(theta) * r));
    }
    push(pts, 0.015 + hash(i + 3) * 0.006, 90 + i);
  }

  return mergeGeometries(pieces, false)!;
}

export function makeStripeTexture(repeatY: number) {
  const canvas = document.createElement("canvas");
  canvas.width = 4;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas");
  const bands = 8;
  for (let i = 0; i < bands; i++) {
    ctx.fillStyle = i % 2 === 0 ? palette.stripePink : palette.stripeBlack;
    ctx.fillRect(0, (i * canvas.height) / bands, canvas.width, canvas.height / bands + 1);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, repeatY);
  tex.anisotropy = 8;
  return tex;
}

export function makeIrisTexture() {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas");
  const c = size / 2;
  const grd = ctx.createRadialGradient(c, c, size * 0.06, c, c, size * 0.48);
  grd.addColorStop(0, "#1a3d66");
  grd.addColorStop(0.2, "#2f74c2");
  grd.addColorStop(0.48, "#5aa4e4");
  grd.addColorStop(0.74, "#2a649f");
  grd.addColorStop(1, "#10283f");
  ctx.fillStyle = grd;
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    ctx.strokeStyle = i % 3 === 0 ? "rgba(210,232,255,0.38)" : "rgba(12,40,78,0.28)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(c + Math.cos(a) * 22, c + Math.sin(a) * 22);
    ctx.lineTo(c + Math.cos(a) * 118, c + Math.sin(a) * 118);
    ctx.stroke();
  }
  ctx.strokeStyle = "#0c2034";
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.arc(c, c, size * 0.45, 0, Math.PI * 2);
  ctx.stroke();
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}
