"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { FIGMA_URL, INITIAL_FLOW, STEPS, type Flow, type Step } from "@/lib/data";
import { FigmaIcon, RestartIcon } from "./icons";
import { IphoneFrame, IphoneOverlay } from "./iphone-frame";
import { SCREENS } from "./screens";

const PILL =
  "inline-flex h-11 items-center gap-2.5 rounded-full px-5 text-[15px] font-medium transition-colors focus-visible:outline-violet";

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
    <div className="min-h-dvh lg:grid lg:px-10 lg:py-8">
      <main className="mx-auto grid w-full justify-center lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-x-10 xl:gap-x-14">
        <aside className="hidden max-w-[320px] flex-col items-start justify-self-end text-night lg:flex">
          <p className="font-pixel text-[12px] leading-none text-magenta">RETROFY CONCEPT</p>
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
              <FigmaIcon />
              View in Figma
            </a>
            <button
              type="button"
              onClick={restart}
              className={`${PILL} border border-[#cfc4ee] text-night hover:bg-white`}
            >
              <RestartIcon />
              Restart
            </button>
          </div>
        </aside>

        <div className="stage max-lg:w-screen max-lg:max-w-[430px]">
          <IphoneFrame>
            <div
              ref={phone}
              style={{ "--dir": dir } as CSSProperties}
              className="phone relative h-dvh overflow-hidden lg:h-[844px] lg:rounded-[44px]"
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
              <IphoneOverlay />
            </div>
          </IphoneFrame>
        </div>
        <aside aria-live="polite" className="hidden min-h-[190px] max-w-[300px] lg:block">
          <p className="font-pixel text-[12px] leading-[18px] text-violet">
            0{flow.step + 1} {title}
          </p>
          <p className="mt-3 text-[17px] leading-[26px] text-[#574a80]">{note}</p>
        </aside>
      </main>
    </div>
  );
}
