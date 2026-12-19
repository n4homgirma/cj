import type { ComponentType } from "react";

/** What the showcase passes to a version. Everything else (picks, skins...) is the version's own state. */
export type PrototypeProps = {
  step: number;
  onStepChange: (step: number) => void;
  onRestart: () => void;
};

export type Version = {
  id: string;
  date: string;
  summary: string;
  figmaUrl: string;
  /** One entry per step; shown beside the phone. */
  steps: { title: string; note: string }[];
  Prototype: ComponentType<PrototypeProps>;
};
