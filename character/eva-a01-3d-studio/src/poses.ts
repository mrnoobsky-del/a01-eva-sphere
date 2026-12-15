export type Euler3 = [number, number, number];
export type Vec3 = [number, number, number];

export type PoseId = "stand" | "wave" | "together" | "heart" | "chin" | "sit" | "recline";

export type Pose = {
  id: PoseId;
  label: string;
  root: Euler3;
  rootPos: Vec3;
  hips: Euler3;
  torso: Euler3;
  head: Euler3;
  lArm: Euler3;
  lFore: Euler3;
  lHand: Euler3;
  rArm: Euler3;
  rFore: Euler3;
  rHand: Euler3;
  lThigh: Euler3;
  lShin: Euler3;
  lFoot: Euler3;
  rThigh: Euler3;
  rShin: Euler3;
  rFoot: Euler3;
  lCurl: number;
  rCurl: number;
  wave: boolean;
};

const standArms = {
  lArm: [-0.08, 0.05, 0.16] as Euler3,
  lFore: [-0.3, 0, 0.04] as Euler3,
  lHand: [0.1, 0, 0] as Euler3,
  rArm: [-0.08, -0.05, -0.16] as Euler3,
  rFore: [-0.3, 0, -0.04] as Euler3,
  rHand: [0.1, 0, 0] as Euler3,
  lCurl: 0.32,
  rCurl: 0.32,
};

const standLegs = {
  lThigh: [-0.02, 0.02, 0.035] as Euler3,
  lShin: [0.05, 0, 0] as Euler3,
  lFoot: [0.02, 0.08, 0] as Euler3,
  rThigh: [-0.02, -0.02, -0.035] as Euler3,
  rShin: [0.05, 0, 0] as Euler3,
  rFoot: [0.02, -0.08, 0] as Euler3,
};

export const POSES: Record<PoseId, Pose> = {
  stand: {
    id: "stand",
    label: "Стоя",
    root: [0, 0, 0],
    rootPos: [0, 0, 0],
    hips: [0, 0, 0],
    torso: [0.02, 0, 0],
    head: [-0.02, 0, 0],
    ...standArms,
    ...standLegs,
    wave: false,
  },
  wave: {
    id: "wave",
    label: "Привет",
    root: [0, 0, 0],
    rootPos: [0, 0, 0],
    hips: [0, -0.12, 0],
    torso: [0.02, -0.08, 0],
    head: [-0.04, -0.12, 0.03],
    lArm: [-0.08, 0.05, 0.16],
    lFore: [-0.3, 0, 0.04],
    lHand: [0.1, 0, 0],
    rArm: [-0.48, 0.18, -2.08],
    rFore: [-1.18, 0.05, 0.12],
    rHand: [0.2, 0, 0.15],
    ...standLegs,
    lCurl: 0.32,
    rCurl: 0.06,
    wave: true,
  },
  together: {
    id: "together",
    label: "Вместе",
    root: [0, 0, 0],
    rootPos: [0, 0, 0],
    hips: [0, 0, 0],
    torso: [0.04, 0, 0],
    head: [0.04, 0, 0],
    lArm: [0.02, -0.42, -0.22],
    lFore: [-1.12, 0, 0],
    lHand: [0.2, 0.4, 0.2],
    rArm: [0.02, 0.42, 0.22],
    rFore: [-1.12, 0, 0],
    rHand: [0.2, -0.4, -0.2],
    ...standLegs,
    lCurl: 0.42,
    rCurl: 0.42,
    wave: false,
  },
  heart: {
    id: "heart",
    label: "Сердце",
    root: [0, 0, 0],
    rootPos: [0, 0, 0],
    hips: [0, 0, 0],
    torso: [0.03, 0, 0],
    head: [0.06, 0, 0.02],
    lArm: [0.2, 0.22, -1.2],
    lFore: [-1.75, 0, 0.15],
    lHand: [0.5, 0.7, 0.45],
    rArm: [0.2, -0.22, 1.2],
    rFore: [-1.75, 0, -0.15],
    rHand: [0.5, -0.7, -0.45],
    ...standLegs,
    lCurl: 0.62,
    rCurl: 0.62,
    wave: false,
  },
  chin: {
    id: "chin",
    label: "У лица",
    root: [0, 0, 0],
    rootPos: [0, 0, 0],
    hips: [0, 0.08, 0],
    torso: [0.04, 0.06, 0],
    head: [0.08, -0.18, 0.04],
    lArm: [-1.28, -0.2, 0.42],
    lFore: [-1.32, 0.15, 0.1],
    lHand: [0.35, 0.2, 0.2],
    rArm: [-0.12, -0.08, -0.22],
    rFore: [-0.34, 0, -0.04],
    rHand: [0.1, 0, 0],
    ...standLegs,
    lCurl: 0.48,
    rCurl: 0.3,
    wave: false,
  },
  sit: {
    id: "sit",
    label: "Сидя",
    root: [0, 0, 0],
    rootPos: [0, -0.38, 0],
    hips: [0, 0, 0],
    torso: [0.06, 0.05, 0],
    head: [-0.04, 0.08, 0],
    lArm: [-0.28, 0.15, 0.28],
    lFore: [-0.85, 0, 0.08],
    lHand: [0.15, 0, 0],
    rArm: [-0.15, -0.25, -0.48],
    rFore: [-0.45, 0, 0],
    rHand: [0.2, 0, 0],
    lThigh: [-1.46, 0.06, 0.08],
    lShin: [1.5, 0, 0],
    lFoot: [-0.12, 0.1, 0],
    rThigh: [-1.46, -0.06, -0.08],
    rShin: [1.5, 0, 0],
    rFoot: [-0.12, -0.1, 0],
    lCurl: 0.25,
    rCurl: 0.2,
    wave: false,
  },
  recline: {
    id: "recline",
    label: "На боку",
    root: [0.18, -0.35, 1.18],
    rootPos: [0.05, 0.2, 0],
    hips: [0, 0, 0],
    torso: [0.08, 0, -0.08],
    head: [0.15, 0.1, -0.35],
    lArm: [-0.35, 0.2, 0.9],
    lFore: [-1.25, 0, 0],
    lHand: [0.2, 0, 0.2],
    rArm: [0.45, -0.2, -1.15],
    rFore: [-0.7, 0, 0],
    rHand: [0.1, 0, 0],
    lThigh: [-0.85, 0.1, 0.25],
    lShin: [1.15, 0, 0],
    lFoot: [0.1, 0, 0],
    rThigh: [-0.55, -0.05, -0.15],
    rShin: [0.85, 0, 0],
    rFoot: [0.1, 0, 0],
    lCurl: 0.35,
    rCurl: 0.4,
    wave: false,
  },
};

export const POSE_ORDER: PoseId[] = ["stand", "wave", "together", "heart", "chin", "sit", "recline"];
