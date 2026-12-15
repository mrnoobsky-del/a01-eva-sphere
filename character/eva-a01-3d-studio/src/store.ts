import { create } from "zustand";
import type { PoseId } from "./poses";

export type ExpressionId =
  | "neutral"
  | "happy"
  | "laugh"
  | "surprised"
  | "thoughtful"
  | "sad"
  | "angry"
  | "smiling"
  | "calm"
  | "flirty";

export type ViewId = "body" | "portrait" | "three" | "profile" | "back" | "orbit";

export type Expression = {
  id: ExpressionId;
  label: string;
  smile: number;
  eye: number;
  brow: number;
  inner: number;
  open: number;
  lookX: number;
  lookY: number;
  wink: number;
};

export const EXPRESSIONS: Expression[] = [
  { id: "neutral", label: "Нейтральная", smile: 0.06, eye: 1, brow: 0, inner: 0, open: 0, lookX: 0, lookY: 0, wink: 0 },
  { id: "happy", label: "Довольная", smile: 0.62, eye: 0.84, brow: 0.16, inner: -0.04, open: 0.05, lookX: 0, lookY: 0, wink: 0 },
  { id: "laugh", label: "Смеётся", smile: 0.88, eye: 0.22, brow: 0.3, inner: -0.08, open: 0.62, lookX: 0, lookY: 0.02, wink: 0 },
  { id: "surprised", label: "Удивлённая", smile: 0, eye: 1.28, brow: 0.58, inner: -0.22, open: 0.4, lookX: 0, lookY: 0, wink: 0 },
  { id: "thoughtful", label: "Задумчивая", smile: 0.02, eye: 0.9, brow: 0.05, inner: 0.38, open: 0, lookX: 0.18, lookY: 0.16, wink: 0 },
  { id: "sad", label: "Грустная", smile: -0.55, eye: 0.7, brow: 0.2, inner: 0.55, open: 0.03, lookX: 0, lookY: -0.12, wink: 0 },
  { id: "angry", label: "Сердитая", smile: -0.34, eye: 0.76, brow: -0.4, inner: 0.72, open: 0.05, lookX: 0, lookY: 0, wink: 0 },
  { id: "smiling", label: "Улыбчивая", smile: 0.4, eye: 0.96, brow: 0.1, inner: 0, open: 0, lookX: 0, lookY: 0, wink: 0 },
  { id: "calm", label: "Спокойная", smile: 0.12, eye: 0.68, brow: 0, inner: 0.04, open: 0, lookX: 0, lookY: -0.04, wink: 0 },
  { id: "flirty", label: "Кокетливая", smile: 0.36, eye: 0.86, brow: 0.2, inner: -0.06, open: 0, lookX: 0.26, lookY: -0.02, wink: 0.82 },
];

export const expressionById = Object.fromEntries(EXPRESSIONS.map((e) => [e.id, e])) as Record<
  ExpressionId,
  Expression
>;

export const VIEWS: Record<Exclude<ViewId, "orbit">, { label: string; pos: [number, number, number]; target: [number, number, number] }> = {
  body: { label: "В рост", pos: [0.32, 1.08, 3.55], target: [0, 0.74, 0] },
  portrait: { label: "Портрет", pos: [0.02, 1.5, 0.7], target: [0, 1.46, 0.02] },
  three: { label: "Три четверти", pos: [0.58, 1.5, 0.52], target: [0, 1.46, 0] },
  profile: { label: "Профиль", pos: [0.92, 1.48, 0.06], target: [0, 1.46, 0] },
  back: { label: "Спина", pos: [-0.2, 1.0, -3.25], target: [0, 0.86, 0] },
};

type StudioState = {
  expression: ExpressionId;
  pose: PoseId;
  view: ViewId;
  turntable: boolean;
  setExpression: (id: ExpressionId) => void;
  setPose: (id: PoseId) => void;
  setView: (id: ViewId) => void;
  setTurntable: (on: boolean) => void;
  grabCamera: () => void;
};

export const useStudio = create<StudioState>((set) => ({
  expression: "smiling",
  pose: "stand",
  view: "body",
  turntable: false,
  setExpression: (expression) => set({ expression }),
  setPose: (pose) => set({ pose, view: "body" }),
  setView: (view) => set({ view, turntable: false }),
  grabCamera: () => set((state) => (state.view === "orbit" ? state : { ...state, view: "orbit" })),
  setTurntable: (turntable) => set({ turntable, view: turntable ? "orbit" : "body" }),
}));
