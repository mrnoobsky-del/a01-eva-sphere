import { useEffect, useState } from "react";
import { Eye, Hand, Heart, Moon, PersonStanding, RotateCw, Smile } from "lucide-react";
import { Scene } from "./Scene";
import { POSE_ORDER, POSES, type PoseId } from "./poses";
import { EXPRESSIONS, useStudio, VIEWS, type ExpressionId, type ViewId } from "./store";

const SWATCHES = [
  { name: "Слоновая кость", className: "bg-swatch-ivory" },
  { name: "Кожа", className: "bg-swatch-skin" },
  { name: "Румянец", className: "bg-swatch-blush" },
  { name: "Полоска", className: "bg-swatch-stripe" },
  { name: "Пыльная роза", className: "bg-swatch-mauve" },
  { name: "Графит", className: "bg-swatch-graphite" },
  { name: "Чёрный", className: "bg-swatch-ink" },
  { name: "Глаза", className: "bg-swatch-eye" },
] as const;

const POSE_ICON: Record<PoseId, typeof PersonStanding> = {
  stand: PersonStanding,
  wave: Hand,
  together: Hand,
  heart: Heart,
  chin: Smile,
  sit: PersonStanding,
  recline: Moon,
};

const VIEW_ORDER: Exclude<ViewId, "orbit">[] = ["body", "portrait", "three", "profile", "back"];

function Boot() {
  return <div className="absolute inset-0 bg-bg" />;
}

export function Studio() {
  const [live, setLive] = useState(false);
  const [tab, setTab] = useState<"mood" | "pose" | "view">("mood");
  const expression = useStudio((s) => s.expression);
  const pose = useStudio((s) => s.pose);
  const view = useStudio((s) => s.view);
  const turntable = useStudio((s) => s.turntable);
  const setExpression = useStudio((s) => s.setExpression);
  const setPose = useStudio((s) => s.setPose);
  const setView = useStudio((s) => s.setView);
  const setTurntable = useStudio((s) => s.setTurntable);

  useEffect(() => setLive(true), []);

  return (
    <div className="relative h-dvh overflow-hidden bg-bg text-fg">
      {live ? <Scene /> : <Boot />}

      <div className="pointer-events-none absolute inset-0 flex flex-col">
        <header className="flex items-start justify-between gap-3 p-4 sm:p-5">
          <div className="pointer-events-auto">
            <p className="text-xs font-semibold tracking-[0.22em] text-muted uppercase">Базовый персонаж</p>
            <h1 className="font-display text-5xl leading-none font-medium tracking-tight text-balance text-ink sm:text-6xl">
              EVA
            </h1>
            <p className="mt-1 text-sm font-semibold tracking-[0.28em] text-muted">A-01</p>
            <p className="mt-2 text-sm text-muted lg:hidden">~165 см · голубые глаза · чёрное колье</p>
          </div>
          <aside className="pointer-events-auto hidden max-w-xs rounded-3xl border border-line bg-surface/92 p-4 shadow-sm backdrop-blur-md lg:block">
            <h2 className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">Характеристики</h2>
            <ul className="mt-2 space-y-1 text-sm leading-relaxed">
              <li>Имя: Ева</li>
              <li>Модель: A-01</li>
              <li className="tabular-nums">Рост: ~165 см</li>
              <li>Стиль: мягкий, современный, минималистичный</li>
            </ul>
            <h2 className="mt-3 text-xs font-semibold tracking-[0.16em] text-muted uppercase">Особенности</h2>
            <ul className="mt-2 space-y-1 text-sm leading-relaxed text-pretty">
              <li>Короткая волнистая причёска</li>
              <li>Голубые глаза</li>
              <li>Чёрное колье</li>
            </ul>
          </aside>
        </header>

        <div className="flex min-h-0 flex-1 items-stretch justify-between gap-3 px-4 sm:px-5">
          <div className="pointer-events-auto hidden w-44 flex-col gap-3 self-center md:flex">
            <section className="rounded-3xl border border-line bg-surface/92 p-3 shadow-sm backdrop-blur-md">
              <h2 className="px-1 text-xs font-semibold tracking-[0.16em] text-muted uppercase">Цвета</h2>
              <ul className="mt-2 grid grid-cols-4 gap-2">
                {SWATCHES.map((swatch) => (
                  <li key={swatch.name}>
                    <span
                      title={swatch.name}
                      className={`block h-8 w-8 rounded-full border border-line ${swatch.className}`}
                    />
                  </li>
                ))}
              </ul>
            </section>
            <section className="rounded-3xl border border-line bg-surface/92 p-3 shadow-sm backdrop-blur-md">
              <h2 className="px-1 text-xs font-semibold tracking-[0.16em] text-muted uppercase">Ракурсы</h2>
              <div className="mt-2 flex flex-col gap-1">
                {VIEW_ORDER.map((id) => (
                  <button
                    key={id}
                    type="button"
                    data-on={view === id}
                    onClick={() => setView(id)}
                    className="rounded-full px-3 py-2 text-left text-sm data-[on=true]:bg-ink data-[on=true]:text-surface"
                  >
                    {VIEWS[id].label}
                  </button>
                ))}
              </div>
            </section>
          </div>

          <div className="pointer-events-auto hidden w-48 flex-col gap-3 self-center lg:flex">
            <section className="rounded-3xl border border-line bg-surface/92 p-3 shadow-sm backdrop-blur-md">
              <h2 className="px-1 text-xs font-semibold tracking-[0.16em] text-muted uppercase">Позы</h2>
              <div className="mt-2 flex flex-col gap-1">
                {POSE_ORDER.map((id) => {
                  const Icon = POSE_ICON[id];
                  return (
                    <button
                      key={id}
                      type="button"
                      data-on={pose === id}
                      onClick={() => setPose(id)}
                      className="flex items-center gap-2 rounded-full px-3 py-2 text-left text-sm data-[on=true]:bg-ink data-[on=true]:text-surface"
                    >
                      <Icon className="size-4 shrink-0" strokeWidth={1.75} aria-hidden />
                      {POSES[id].label}
                    </button>
                  );
                })}
              </div>
            </section>
            <button
              type="button"
              data-on={turntable}
              onClick={() => setTurntable(!turntable)}
              className="flex items-center justify-center gap-2 rounded-full border border-line bg-surface/92 px-3 py-3 text-sm shadow-sm backdrop-blur-md data-[on=true]:bg-ink data-[on=true]:text-surface"
            >
              <RotateCw className="size-4" strokeWidth={1.75} aria-hidden />
              Поворот
            </button>
          </div>
        </div>

        <footer className="pointer-events-auto hidden px-5 pb-5 md:block">
          <section className="rounded-3xl border border-line bg-surface/92 p-3 shadow-sm backdrop-blur-md">
            <div className="mb-2 flex items-center gap-2 px-1">
              <Eye className="size-4 text-muted" strokeWidth={1.75} aria-hidden />
              <h2 className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">Эмоции</h2>
            </div>
            <div className="flex gap-2 overflow-x-auto">
              {EXPRESSIONS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  data-on={expression === item.id}
                  onClick={() => setExpression(item.id as ExpressionId)}
                  className="shrink-0 rounded-full border border-line px-3 py-2 text-sm data-[on=true]:border-ink data-[on=true]:bg-ink data-[on=true]:text-surface"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </section>
        </footer>

        <div className="pointer-events-auto mt-auto border-t border-line bg-surface/95 p-3 backdrop-blur-md md:hidden">
          <div className="mb-2 grid grid-cols-3 gap-1 rounded-full bg-bg p-1">
            {(
              [
                ["mood", "Эмоции"],
                ["pose", "Позы"],
                ["view", "Ракурс"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                data-on={tab === id}
                onClick={() => setTab(id)}
                className="rounded-full px-2 py-2 text-sm data-[on=true]:bg-ink data-[on=true]:text-surface"
              >
                {label}
              </button>
            ))}
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {tab === "mood" &&
              EXPRESSIONS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  data-on={expression === item.id}
                  onClick={() => setExpression(item.id)}
                  className="shrink-0 rounded-full border border-line px-3 py-3 text-sm data-[on=true]:bg-ink data-[on=true]:text-surface"
                >
                  {item.label}
                </button>
              ))}
            {tab === "pose" &&
              POSE_ORDER.map((id) => (
                <button
                  key={id}
                  type="button"
                  data-on={pose === id}
                  onClick={() => setPose(id)}
                  className="shrink-0 rounded-full border border-line px-3 py-3 text-sm data-[on=true]:bg-ink data-[on=true]:text-surface"
                >
                  {POSES[id].label}
                </button>
              ))}
            {tab === "view" && (
              <>
                {VIEW_ORDER.map((id) => (
                  <button
                    key={id}
                    type="button"
                    data-on={view === id}
                    onClick={() => setView(id)}
                    className="shrink-0 rounded-full border border-line px-3 py-3 text-sm data-[on=true]:bg-ink data-[on=true]:text-surface"
                  >
                    {VIEWS[id].label}
                  </button>
                ))}
                <button
                  type="button"
                  data-on={turntable}
                  onClick={() => setTurntable(!turntable)}
                  className="shrink-0 rounded-full border border-line px-3 py-3 text-sm data-[on=true]:bg-ink data-[on=true]:text-surface"
                >
                  Поворот
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
