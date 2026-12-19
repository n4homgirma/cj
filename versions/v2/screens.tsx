import type { ReactNode } from "react";
import { CARTRIDGES, CHECK, COIN, COIN_FRAMES, LOGO, PLUS } from "./art";
import { CONSOLES, PERKS, SKIN_IDS, SKINS, countConsoles, type ConsoleId, type Flow } from "./data";
import { ConsoleSprite, Controller, Cta, IconButton, Progress, Sprite, Tag } from "./parts";

export type ScreenProps = {
  flow: Flow;
  update: (patch: Partial<Flow>) => void;
  go: (step: number) => void;
  restart: () => void;
};

/** Receives focus on step change so keyboard and screen reader users follow along. */
function Title({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <h2
      tabIndex={-1}
      data-step-title
      className={`font-black tracking-[-0.03em] text-balance text-white outline-none ${className}`}
    >
      {children}
    </h2>
  );
}

const BOTTOM = "shrink-0 px-6 pt-4 pb-10 short:pb-7";

const CARTRIDGE_COLORS = [
  { b: "#FF6BB8", l: "#FFC2E2", d: "#B31B6E", i: "#C92A80" },
  { b: "#2EE6FF", l: "#B5F7FF", d: "#2A78E0", i: "#2A78E0" },
  { b: "#FFD23F", l: "#FFF0B0", d: "#E08A1E", i: "#E0701E" },
];

function Welcome({ go }: ScreenProps) {
  return (
    <>
      <h1 className="mt-[72px] shrink-0 px-6 short:mt-7">
        <span className="sr-only">Retrofy</span>
        <Sprite
          art={LOGO}
          colors={{ g: "var(--gold)", a: "var(--amber)", s: "#5a2bd0" }}
          px={7}
          className="mx-auto h-auto max-w-full"
        />
      </h1>
      <div className="flex min-h-40 flex-1 items-center justify-center px-6" aria-hidden>
        <div className="flex items-end justify-center gap-1.5 tiny:w-[78%]">
          {CARTRIDGES.map((art, i) => (
            <Sprite
              key={i}
              art={art}
              colors={{ ...CARTRIDGE_COLORS[i], w: "#FFF6E0", k: "var(--ink)" }}
              px={5}
              className={`bob h-auto min-w-0 flex-1 ${i === 1 ? "mb-9" : ""}`}
              style={{ animationDelay: `${i * -0.4}s` }}
            />
          ))}
        </div>
      </div>
      <div className="relative shrink-0 px-6 pb-3">
        <Tag>Player 1</Tag>
        <Title className="mt-3 text-[37px] leading-[38px] tiny:text-[29px] tiny:leading-[31px]">
          Your childhood,
          <br />
          back in your pocket
        </Title>
        <p className="mt-3 text-[16px] leading-6 font-medium text-(--soft)">
          Play your own classic game files with arcade-grade skins. Save anywhere, pick up on any
          device.
        </p>
      </div>
      <div className={BOTTOM}>
        <Cta cursor onClick={() => go(1)}>
          Press start
        </Cta>
      </div>
    </>
  );
}

function Header({
  step,
  title,
  sub,
  onBack,
}: {
  step: 1 | 2;
  title: string;
  sub: string;
  onBack: () => void;
}) {
  return (
    <div className="shrink-0 px-6 pt-[58px] short:pt-4">
      <div className="flex items-center gap-5">
        <IconButton icon="back" label="Back" onClick={onBack} />
        <Progress step={step} />
      </div>
      <Title className="mt-5 text-[32px] leading-[34px] short:mt-3 short:text-[26px] short:leading-[30px]">
        {title}
      </Title>
      <p className="mt-2 text-[15px] leading-[22px] font-medium text-(--soft) short:mt-1">{sub}</p>
    </div>
  );
}

function PickConsoles({ flow, update, go }: ScreenProps) {
  const { picked } = flow;
  const toggle = (id: ConsoleId) =>
    update({ picked: picked.includes(id) ? picked.filter((p) => p !== id) : [...picked, id] });

  return (
    <>
      <Header
        step={1}
        title="What did you grow up on?"
        sub="Pick any. We'll set up your shelf and controls for each one."
        onBack={() => go(0)}
      />
      <div className="min-h-0 flex-1 overflow-y-auto px-5 pt-5 pb-3 short:pt-3 short:pb-1">
        <div role="group" aria-label="Consoles" className="grid grid-cols-2 gap-2 short:gap-1">
          {CONSOLES.map((item) => {
            const selected = picked.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => toggle(item.id)}
                className={`box chip relative flex h-[112px] flex-col items-start justify-between p-3 text-left short:h-[94px] short:p-2 ${
                  selected ? "text-(--ink)" : "text-white"
                }`}
                style={
                  selected ? { background: item.color, ["--low" as string]: item.shade } : undefined
                }
              >
                <ConsoleSprite console={item} inverted={selected} />
                <span>
                  <span className="block text-[16px] leading-5 font-black tracking-[-0.02em] whitespace-nowrap">
                    {item.name}
                  </span>
                  <span
                    className={`block text-[12px] leading-4 font-medium whitespace-nowrap ${selected ? "" : "text-(--soft)"}`}
                  >
                    {item.subtitle}
                  </span>
                </span>
                {selected && (
                  <span className="pop absolute top-2 right-2 grid size-6 place-items-center bg-(--ink)">
                    <Sprite art={CHECK} colors={{ "#": "white" }} px={2} />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
      <div className={BOTTOM}>
        <Cta disabled={picked.length === 0} onClick={() => go(2)}>
          {picked.length === 0
            ? "Pick at least one"
            : `Continue with ${countConsoles(picked.length)}`}
        </Cta>
      </div>
    </>
  );
}

function PickController({ flow, update, go }: ScreenProps) {
  return (
    <>
      <Header
        step={2}
        title="Pick your controller"
        sub="This is what your thumbs see. You can swap it any time."
        onBack={() => go(1)}
      />
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center px-6 py-3">
        {/* A new key replays the hop each time the skin changes. */}
        <div key={flow.skin} className="hop">
          <Controller skin={flow.skin} px={5} />
        </div>
        <p
          aria-live="polite"
          className="mt-9 text-[22px] leading-6 font-black tracking-[-0.02em] text-white short:mt-6 tiny:mt-4"
        >
          {SKINS[flow.skin].name}
        </p>
        <div
          role="group"
          aria-label="Controller skin"
          className="mt-6 flex gap-4 short:mt-5 tiny:mt-3"
        >
          {SKIN_IDS.map((id) => {
            const { name, face, shade, button } = SKINS[id];
            const selected = id === flow.skin;
            return (
              <button
                key={id}
                type="button"
                aria-label={name}
                aria-pressed={selected}
                onClick={() => update({ skin: id })}
                className="box swatch relative size-11"
                style={{ background: face, ["--low" as string]: shade }}
              >
                <span className="absolute top-3 left-4 size-3" style={{ background: button }} />
              </button>
            );
          })}
        </div>
      </div>
      <div className={BOTTOM}>
        <Cta onClick={() => go(3)}>Looks good</Cta>
      </div>
    </>
  );
}

function Paywall({ flow, update, go }: ScreenProps) {
  const skinName = SKINS[flow.skin].name.toLowerCase();
  const count = flow.picked.length;
  return (
    <>
      <div className="flex shrink-0 items-center gap-5 px-6 pt-[58px] short:pt-3">
        <Progress step={3} />
        <IconButton icon="close" label="Maybe later" onClick={() => go(4)} />
      </div>
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-5 pt-3">
        <div className="flex shrink-0 grow flex-col justify-between gap-4 short:gap-3">
          <div className="box flex items-center gap-3.5 px-3 py-2.5">
            <Controller skin={flow.skin} px={1} />
            <p className="text-[13px] leading-[18px] font-bold text-white">
              Your {skinName} controller and {countConsoles(count)} {count === 1 ? "is" : "are"} set
              up
            </p>
          </div>
          <div className="px-1">
            <Title className="text-[36px] leading-[36px] short:text-[30px] short:leading-[32px]">
              Unlock every console
            </Title>
            <ul className="mt-4 flex flex-col gap-3 short:mt-3 short:gap-2">
              {PERKS.map((perk) => (
                <li
                  key={perk}
                  className="flex items-center gap-3 text-[16px] leading-[22px] font-medium text-white"
                >
                  <Sprite art={CHECK} colors={{ "#": "var(--mint)" }} px={2} className="shrink-0" />
                  {perk}
                </li>
              ))}
            </ul>
          </div>
          <div className="box plan flex flex-col items-start px-4 pt-3.5 pb-5 text-white">
            <p className="bg-white px-2 py-0.5 text-[13px] leading-5 font-black text-(--ink)">
              First week
            </p>
            <p className="mt-1.5 flex items-baseline gap-2.5">
              <span className="text-[50px] leading-[52px] font-black tracking-[-0.04em]">
                $0.99
              </span>
              <span className="text-[17px] font-bold">for 7 days</span>
            </p>
            <p className="mt-1 text-[14px] leading-5 font-medium">
              Then $8.99 a week. Cancel any time.
            </p>
          </div>
          <div className="flex h-8 items-center justify-between px-1">
            <span id="remind-label-v2" className="text-[15px] font-medium text-white">
              Remind me 1 day before it renews
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={flow.remind}
              aria-labelledby="remind-label-v2"
              onClick={() => update({ remind: !flow.remind })}
              className="grid h-11 place-items-center"
            >
              <span className="switch">
                <span />
              </span>
            </button>
          </div>
        </div>
        {/* Keeps the 44px switch target inside the scroll area. */}
        <div className="h-2 shrink-0" />
      </div>
      <div className="shrink-0 px-6 pt-2 pb-[13px]">
        <Cta onClick={() => go(4)}>Start for $0.99</Cta>
        <div className="mt-1 flex items-center justify-center gap-2 text-[13px] font-medium text-(--soft)">
          {["Restore", "Terms", "Privacy"].map((link) => (
            <button
              key={link}
              type="button"
              className="h-11 min-w-11 px-2.5 focus-visible:-outline-offset-4"
            >
              {link}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

const SPARKS = ["top-2 -left-9", "top-[104px] -left-14", "-top-3 -right-8", "top-[92px] -right-12"];

function Done({ flow, restart }: ScreenProps) {
  const shelf = CONSOLES.filter(({ id }) => flow.picked.includes(id));
  return (
    <>
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-6 pt-12 short:pt-4">
        <div className="my-auto flex shrink-0 flex-col items-center">
          <div className="relative" aria-hidden>
            <div className="size-36 overflow-hidden">
              <Sprite
                art={COIN}
                colors={{
                  g: "var(--gold)",
                  l: "#FFF0B0",
                  d: "var(--amber)",
                  k: "var(--ink)",
                }}
                px={6}
                className="coin max-w-none"
                style={{ ["--frames" as string]: COIN_FRAMES }}
              />
            </div>
            {SPARKS.map((position, i) => (
              <span
                key={position}
                className={`twinkle absolute ${position}`}
                style={{ animationDelay: `${i * -0.5}s` }}
              >
                <Sprite
                  art={PLUS}
                  colors={{ "#": i % 2 ? "var(--magenta)" : "var(--gold)" }}
                  px={4}
                />
              </span>
            ))}
          </div>
          <div className="mt-12 w-full short:mt-7 tiny:mt-4" aria-hidden>
            <div className="flex items-end justify-center gap-1.5">
              {shelf.map((item) => (
                <ConsoleSprite key={item.id} console={item} />
              ))}
            </div>
            <div className="shelf" />
          </div>
          <Title className="mt-9 text-center text-[38px] leading-10 short:mt-6 short:text-[34px] tiny:mt-5 tiny:text-[30px] tiny:leading-8">
            Player 1 ready
          </Title>
          <p className="mt-2.5 text-center text-[16px] leading-6 font-medium text-(--soft)">
            Your shelf for {shelf.map(({ name }) => name).join(", ")} is ready. Drop in a game file
            you own to start.
          </p>
        </div>
      </div>
      <div className={BOTTOM}>
        <Cta onClick={restart}>Add your first game</Cta>
      </div>
    </>
  );
}

export const SCREENS = [Welcome, PickConsoles, PickController, Paywall, Done];
