import { useState } from "react";
import type { PrototypeProps } from "../types";
import { INITIAL_FLOW, STEPS, type Flow } from "./data";
import { SCREENS } from "./screens";

export function Prototype({ step, onStepChange, onRestart }: PrototypeProps) {
  const [flow, setFlow] = useState<Flow>(INITIAL_FLOW);
  const update = (patch: Partial<Flow>) => setFlow((f) => ({ ...f, ...patch }));
  const Screen = SCREENS[step];

  return (
    <div className="v1 absolute inset-0">
      <section key={step} aria-label={STEPS[step].title} data-current className="screen">
        <Screen flow={flow} update={update} go={onStepChange} restart={onRestart} />
      </section>
    </div>
  );
}
