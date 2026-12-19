"use client";

import { useEffect, useRef, useState } from "react";
import { VERSIONS } from "@/versions";
import { FigmaIcon, RestartIcon } from "./icons";
import { IphoneFrame, IphoneOverlay } from "./iphone-frame";
import { VersionHistory } from "./version-history";

const PILL =
  "inline-flex h-11 items-center gap-2.5 rounded-full px-5 text-[15px] font-medium transition-colors focus-visible:outline-violet";

export function Showcase() {
  const [versionId, setVersionId] = useState(VERSIONS[0].id);
  const [step, setStep] = useState(0);
  // Changing the run remounts the prototype, which resets everything it remembers.
  const [run, setRun] = useState(0);
  const phone = useRef<HTMLDivElement>(null);
  const shownStep = useRef(step);

  const version = VERSIONS.find(({ id }) => id === versionId) ?? VERSIONS[0];
  const { Prototype, figmaUrl, steps } = version;
  const { title, note } = steps[step];

  const restart = () => {
    setStep(0);
    setRun((n) => n + 1);
  };
  const selectVersion = (id: string) => {
    if (id === versionId) return;
    setVersionId(id);
    restart();
  };

  useEffect(() => {
    if (shownStep.current === step) return;
    shownStep.current = step;
    phone.current
      ?.querySelector<HTMLElement>("[data-current] [data-step-title]")
      ?.focus({ preventScroll: true });
  }, [step]);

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
              href={figmaUrl}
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
          <VersionHistory versions={VERSIONS} current={version.id} onSelect={selectVersion} />
        </aside>

        <div className="stage max-lg:w-screen max-lg:max-w-[430px]">
          <IphoneFrame>
            <div
              ref={phone}
              className="phone relative h-dvh overflow-hidden lg:h-[844px] lg:rounded-[44px]"
            >
              <Prototype
                key={`${version.id}-${run}`}
                step={step}
                onStepChange={setStep}
                onRestart={restart}
              />
              <IphoneOverlay />
            </div>
          </IphoneFrame>
        </div>
        <aside aria-live="polite" className="hidden min-h-[190px] max-w-[300px] lg:block">
          <p className="font-pixel text-[12px] leading-[18px] text-violet">
            0{step + 1} {title}
          </p>
          <p className="mt-3 text-[17px] leading-[26px] text-[#574a80]">{note}</p>
        </aside>
      </main>
    </div>
  );
}
