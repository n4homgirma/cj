"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { FIGMA_URL, INITIAL_FLOW, STEPS, type Flow, type Step } from "@/lib/data";
import { SCREENS } from "./screens";

const DISCLAIMER = "Unofficial concept. Not affiliated with CJ Apps.";
const PILL =
  "inline-flex h-11 items-center rounded-full px-5 text-[15px] font-medium transition-colors focus-visible:outline-violet";

export function Prototype() {
  const [flow, setFlow] = useState<Flow>(INITIAL_FLOW);
  // Snapshot of the screen that is sliding out; it keeps its own data while it leaves.
  const [leaving, setLeaving] = useState<Flow | null>(null);
  // Slide direction: 1 forward, -1 back, 0 before the first navigation (no animation on load).
  const [dir, setDir] = useState<-1 | 0 | 1>(0);
  const phone = useRef<HTMLDivElement>(null);
  const shownStep = useRef<Step>(flow.step);

  const update = (patch: Partial<Flow>) => setFlow((f) => ({ ...f, ...patch }));
  const show = (next: Flow) => {
    if (next.step !== flow.step) {
      setLeaving(flow);
      setDir(next.step > flow.step ? 1 : -1);
    }
    setFlow(next);
  };
  const go = (step: Step) => show({ ...flow, step });
  const restart = () => show(INITIAL_FLOW);

  useEffect(() => {
    if (shownStep.current === flow.step) return;
    shownStep.current = flow.step;
    phone.current
      ?.querySelector<HTMLElement>("[data-current] [data-step-title]")
      ?.focus({ preventScroll: true });
  }, [flow.step]);

  const { title, note } = STEPS[flow.step];

  return (
    <div className="flex min-h-dvh flex-col lg:px-10 lg:pt-10">
      <main className="mx-auto grid w-full flex-1 justify-center lg:grid-cols-[1fr_390px_1fr] lg:gap-x-14">
        <aside className="hidden max-w-[320px] flex-col items-start justify-self-end pt-[200px] text-night lg:flex">
          <p className="font-pixel text-[12px] leading-none text-magenta">RETROFY V1</p>
          <h1 className="mt-6 text-[34px] leading-[1.12] font-bold tracking-tight text-balance">
            Onboarding and paywall concept for CJ Apps
          </h1>
          <p className="mt-5 text-[15px] leading-6 text-[#574a80]">
            Concept by Nahom Girma. Unofficial, not affiliated with CJ Apps.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={FIGMA_URL}
              target="_blank"
              rel="noreferrer"
              className={`${PILL} bg-night text-white hover:bg-violet`}
            >
              View in Figma
            </a>
            <button
              type="button"
              onClick={restart}
              className={`${PILL} border border-[#cfc4ee] text-night hover:bg-white`}
            >
              Restart
            </button>
          </div>
        </aside>

        <div className="w-screen max-w-[430px] lg:w-[390px]">
          <div
            ref={phone}
            style={{ "--dir": dir } as CSSProperties}
            className="phone relative h-dvh overflow-hidden lg:h-[844px] lg:rounded-[44px] lg:shadow-[0_24px_60px_#3a158038]"
          >
            {SCREENS.map((Screen, i) => {
              const current = i === flow.step;
              const data = current ? flow : leaving?.step === i ? leaving : null;
              if (!data) return null;
              return (
                <section
                  key={i}
                  aria-label={STEPS[i].title}
                  data-current={current || undefined}
                  inert={!current}
                  onAnimationEnd={(e) => {
                    if (!current && e.target === e.currentTarget) setLeaving(null);
                  }}
                  className={`screen ${current ? (dir ? "screen-enter" : "") : "screen-exit"}`}
                >
                  <Screen flow={data} update={update} go={go} restart={restart} />
                </section>
              );
            })}
            <p className="pointer-events-none absolute inset-x-0 bottom-[calc(5px+env(safe-area-inset-bottom))] text-center text-[10px] leading-3 text-muted lg:hidden">
              {DISCLAIMER}
            </p>
          </div>
          <div aria-live="polite" className="mt-6 hidden min-h-[96px] lg:block">
            <p className="font-pixel text-[12px] leading-none text-violet">
              0{flow.step + 1} {title}
            </p>
            <p className="mt-3 text-[15px] leading-6 text-[#574a80]">{note}</p>
          </div>
        </div>
      </main>
      <footer className="hidden py-6 text-center text-[13px] text-[#6b5f94] lg:block">
        {DISCLAIMER}
      </footer>
    </div>
  );
}
