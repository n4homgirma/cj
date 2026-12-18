import Image from "next/image";
import type { ReactNode } from "react";
import { CONSOLES, PERKS, SKIN_IDS, SKINS, countConsoles, type Flow, type Step } from "@/lib/data";
import { Cartridge, Controller, Cta, IconButton } from "./parts";

export type ScreenProps = {
  flow: Flow;
  update: (patch: Partial<Flow>) => void;
  go: (step: Step) => void;
  restart: () => void;
};

/** Receives focus on step change so keyboard and screen reader users follow along. */
function Title({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <h2 tabIndex={-1} data-step-title className={`font-bold text-white outline-none ${className}`}>
      {children}
    </h2>
  );
}

const BOTTOM = "shrink-0 px-6 pt-4 pb-10 short:pb-7";

function Welcome({ go }: ScreenProps) {
  return (
    <>
      <p className="mt-[72px] shrink-0 text-center font-pixel text-[20px] leading-none text-gold short:mt-8">
        RETROFY
      </p>
      <div className="relative min-h-40 flex-1" aria-hidden>
        <div className="absolute top-[20%] left-1/2 h-[206px] w-[390px] origin-top -translate-x-1/2 short:top-[12%] tiny:scale-75">
          <div className="absolute -top-[30px] left-[45px] size-[300px] rounded-full bg-magenta opacity-35 blur-[45px]" />
          <Cartridge
            colors={CONSOLES[2].colors}
            rotate={12}
            left={54.7}
            top={60}
            time={3.4}
            delay={-1.2}
          />
          <Cartridge
            colors={CONSOLES[4].colors}
            rotate={0}
            left={140}
            top={0}
            time={2.8}
            delay={-0.4}
          />
          <Cartridge
            colors={CONSOLES[1].colors}
            rotate={-12}
            left={223}
            top={37}
            time={3.9}
            delay={-2.3}
          />
        </div>
      </div>
      <div className="relative shrink-0 px-6 pb-3">
        <p className="font-pixel text-[11px] leading-none text-cyan">PLAYER 1</p>
        <Title className="mt-3.5 text-[34px] leading-10 tiny:text-[28px] tiny:leading-[34px]">
          Your childhood,
          <br />
          back in your pocket
        </Title>
        <p className="mt-3.5 text-[16px] leading-6 text-soft">
          Play your own classic game files with arcade-grade skins. Save anywhere, pick up on any
          device.
        </p>
      </div>
      <div className={BOTTOM}>
        <Cta onClick={() => go(1)}>Press start</Cta>
      </div>
    </>
  );
}

function Header({ title, sub, onBack }: { title: string; sub: string; onBack: () => void }) {
  return (
    <div className="shrink-0 px-6 pt-[58px] short:pt-4">
      <IconButton icon="back" size={40} label="Back" onClick={onBack} className="-ml-0.5" />
      <Title className="mt-[22px] text-[28px] leading-[34px] short:mt-2 short:text-[26px]">
        {title}
      </Title>
      <p className="mt-2.5 text-[15px] leading-[22px] text-soft short:mt-1.5">{sub}</p>
    </div>
  );
}

function PickConsoles({ flow, update, go }: ScreenProps) {
  const { picked } = flow;
  const toggle = (id: string) =>
    update({ picked: picked.includes(id) ? picked.filter((p) => p !== id) : [...picked, id] });

  return (
    <>
      <Header
        title="What did you grow up on?"
        sub="Pick any. We'll set up your shelf and controls for each one."
        onBack={() => go(0)}
      />
      <div className="min-h-0 flex-1 overflow-y-auto px-6 pt-7 pb-4 short:pt-4 short:pb-2">
        <div role="group" aria-label="Consoles" className="grid grid-cols-2 gap-4 short:gap-2.5">
          {CONSOLES.map(({ id, name, subtitle, colors }) => {
            const selected = picked.includes(id);
            return (
              <button
                key={id}
                type="button"
                aria-pressed={selected}
                onClick={() => toggle(id)}
                className={`relative flex h-[118px] flex-col items-start gap-1.5 rounded-[20px] text-left transition-[background-color,border-color,box-shadow] duration-200 short:h-[104px] ${
                  selected
                    ? "border-2 border-magenta bg-panel-on p-[15px] shadow-[0_0_18px_#ff3ea559] short:p-[9px]"
                    : "border border-line bg-panel p-4 short:p-2.5"
                }`}
              >
                <span
                  className="h-8 w-[26px] shrink-0 rounded-md"
                  style={{ background: `linear-gradient(${colors[0]}, ${colors[1]})` }}
                />
                <span className="text-[16px] leading-5 font-medium whitespace-nowrap text-white">
                  {name}
                </span>
                <span className="text-[12px] leading-[15px] text-soft">{subtitle}</span>
                {selected && (
                  <span className="pop absolute top-3 right-3 grid size-6 place-items-center">
                    <Image
                      src="/icons/badge.svg"
                      alt=""
                      width={24}
                      height={24}
                      className="absolute"
                    />
                    <Image
                      src="/icons/check.svg"
                      alt=""
                      width={14}
                      height={14}
                      className="relative"
                    />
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
        title="Pick your controller"
        sub="This is what your thumbs see. You can swap it any time."
        onBack={() => go(1)}
      />
      <div className="flex shrink-0 flex-col items-center pt-[88px] pb-4 short:pt-12 tiny:pt-5">
        <Controller skin={flow.skin} width={320} />
        <p
          aria-live="polite"
          className="mt-[51px] font-pixel text-[12px] leading-none text-cyan uppercase short:mt-9 tiny:mt-5"
        >
          {SKINS[flow.skin].name}
        </p>
        <div role="group" aria-label="Controller skin" className="mt-9 flex gap-5 tiny:mt-5">
          {SKIN_IDS.map((id) => {
            const { name, body } = SKINS[id];
            const selected = id === flow.skin;
            return (
              <button
                key={id}
                type="button"
                aria-label={name}
                aria-pressed={selected}
                onClick={() => update({ skin: id })}
                className={`size-[52px] rounded-full transition-shadow duration-200 focus-visible:outline-offset-[6px] ${
                  selected ? "shadow-[0_0_0_3px_white]" : ""
                }`}
                style={{ background: `linear-gradient(135deg, ${body[0]}, ${body[1]} 71%)` }}
              />
            );
          })}
        </div>
      </div>
      <div className={`mt-auto ${BOTTOM}`}>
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
      <div className="flex shrink-0 justify-end px-5 pt-[52px] short:pt-2">
        <IconButton icon="close" size={36} label="Maybe later" onClick={() => go(4)} />
      </div>
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-6 pt-2">
        <div className="flex shrink-0 grow flex-col justify-between gap-[18px]">
          <div className="flex items-center gap-3.5 rounded-[18px] bg-panel px-3.5 py-3">
            <Controller skin={flow.skin} width={72} />
            <p className="text-[13px] leading-[18px] font-medium text-pale">
              Your {skinName} controller and {countConsoles(count)} {count === 1 ? "is" : "are"} set
              up
            </p>
          </div>
          <div>
            <Title className="text-[28px] leading-[34px]">Unlock every console</Title>
            <ul className="mt-[18px] flex flex-col gap-3.5 short:gap-2.5">
              {PERKS.map((perk) => (
                <li
                  key={perk}
                  className="flex items-center gap-2.5 text-[15px] leading-[22px] text-pale"
                >
                  <Image src="/icons/perk.svg" alt="" width={22} height={22} />
                  {perk}
                </li>
              ))}
            </ul>
          </div>
          <div className="plan-card flex flex-col items-start gap-1 rounded-[22px] px-5 py-[18px]">
            <p className="rounded-lg bg-gold px-2 py-[5px] font-pixel text-[8px] leading-none text-ink">
              FIRST WEEK
            </p>
            <p className="flex items-baseline gap-2">
              <span className="text-[34px] leading-[43px] font-bold text-white">$0.99</span>
              <span className="text-[15px] font-medium text-soft">for 7 days</span>
            </p>
            <p className="text-[13px] leading-[17px] text-soft">
              Then $8.99 a week. Cancel any time.
            </p>
          </div>
          <div className="flex h-7 items-center justify-between">
            <span id="remind-label" className="text-[14px] text-pale">
              Remind me 1 day before it renews
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={flow.remind}
              aria-labelledby="remind-label"
              onClick={() => update({ remind: !flow.remind })}
              className="grid h-11 place-items-center rounded-full"
            >
              <span
                className={`flex h-7 w-[46px] items-center rounded-full p-[3px] transition-colors duration-200 ${
                  flow.remind ? "bg-mint" : "bg-line"
                }`}
              >
                <span
                  className={`size-[22px] rounded-full transition-[translate,background-color] duration-200 ${
                    flow.remind ? "translate-x-[18px] bg-night" : "bg-soft"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
        {/* Keeps the 44px switch target inside the scroll area. */}
        <div className="h-2 shrink-0" />
      </div>
      <div className="shrink-0 px-6 pt-2.5 pb-[13px]">
        <Cta onClick={() => go(4)}>Start for $0.99</Cta>
        <div className="mt-1 flex items-center justify-center text-[12px] text-muted">
          {["Restore", "Terms", "Privacy"].map((link, i) => (
            <span key={link} className="flex items-center">
              {i > 0 && <span aria-hidden>·</span>}
              <button
                type="button"
                className="h-11 min-w-11 px-2.5 focus-visible:-outline-offset-4"
              >
                {link}
              </button>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}

function Done({ flow, restart }: ScreenProps) {
  const names = CONSOLES.filter(({ id }) => flow.picked.includes(id)).map(({ name }) => name);
  return (
    <>
      <div className="relative mx-auto mt-[205px] shrink-0 short:mt-[18cqh]">
        <div
          aria-hidden
          className="absolute -inset-[55px] rounded-full bg-gold opacity-30 blur-[40px]"
        />
        <div
          aria-hidden
          className="coin relative grid size-[150px] place-items-center rounded-full border-6 border-[#fff3b0] bg-[linear-gradient(#ffe27a,#ffd23f_50%,#ff8a3d)] font-pixel text-[24px] leading-none text-ink"
        >
          1UP
        </div>
      </div>
      <div className="relative mt-[65px] shrink-0 px-6 pb-4 text-center short:mt-10">
        <Title className="text-[32px] leading-[41px]">Player 1 ready</Title>
        <p className="mt-3 text-[16px] leading-6 text-soft">
          Your shelf for {names.join(", ")} is ready. Drop in a game file you own to start.
        </p>
      </div>
      <div className={`mt-auto ${BOTTOM}`}>
        <Cta onClick={restart}>Add your first game</Cta>
      </div>
    </>
  );
}

export const SCREENS = [Welcome, PickConsoles, PickController, Paywall, Done];
