"use client";

import { useState, type ReactNode } from "react";

const BALANCE = 12450;
const GOAL = 15000;
const fmt = (n: number) => n.toLocaleString("en-US");

const LIME =
  "bg-[linear-gradient(180deg,#b6ef3a_0%,#7fc312_100%)] text-[#132000] shadow-[inset_0_-3px_0_#4e8a06,0_6px_14px_#7fc31233]";

function Coin({ size = 18 }: { size?: number }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="11" fill="#e8a400" />
      <circle cx="12" cy="11" r="9" fill="#ffc92e" />
      <circle cx="12" cy="11" r="6" fill="none" stroke="#e8a400" strokeWidth="1.6" />
      <path d="M9.5 8.5h5M9.5 13.5h5" stroke="#e8a400" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function Pill({ children, label }: { children: ReactNode; label: string }) {
  return (
    <span
      aria-label={label}
      className="inline-flex h-8 items-center gap-1.5 rounded-full bg-white/[0.07] pr-2.5 pl-2 text-[13px] font-bold text-white"
    >
      {children}
    </span>
  );
}

function TopBar() {
  return (
    <div className="flex items-center gap-1 px-4">
      <Pill label="Level 6.7, 10K XP">
        <span className="grid size-5 place-items-center rounded-full bg-[#c4703a] text-[11px]">⚡</span>
        6,7<span className="font-semibold text-white/45">/10K XP</span>
      </Pill>
      <Pill label="2 day streak">
        <span className="text-[14px]">🔥</span>2
      </Pill>
      <Pill label="4 tickets">
        <span className="grid size-5 place-items-center rounded-[5px] bg-[#2b8cff] text-[11px]">★</span>4
      </Pill>
      <Pill label="Invite friends">
        <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d9d9d9" strokeWidth="2" strokeLinejoin="round">
          <path d="M3 10v4h3l6 4V6L6 10H3Z" fill="#d9d9d9" />
          <path d="M16 9.5a3.5 3.5 0 0 1 0 5M19 7a7 7 0 0 1 0 10" strokeLinecap="round" />
        </svg>
        Invite
      </Pill>
      <button type="button" aria-label="Notifications, 1 new" className="relative ml-auto grid size-10 place-items-center">
        <svg aria-hidden width="24" height="24" viewBox="0 0 24 24" fill="#8ed40d">
          <path d="M12 3a6 6 0 0 0-6 6v3.5L4.5 16h15L18 12.5V9a6 6 0 0 0-6-6Zm-2.5 15a2.5 2.5 0 0 0 5 0h-5Z" />
        </svg>
        <span className="absolute top-0.5 right-0.5 grid size-4 place-items-center rounded-full bg-[#ff2d2d] text-[10px] font-bold text-white">
          1
        </span>
      </button>
    </div>
  );
}

function BalanceCard() {
  const pct = Math.min(100, Math.round((BALANCE / GOAL) * 100));
  return (
    <section
      aria-label="Your balance"
      className="mx-4 rounded-[24px] border border-[#7cb51a]/70 bg-[radial-gradient(120%_140%_at_0%_0%,#4b7607_0%,#2c4a04_70%)] px-5 pt-5 pb-5"
    >
      <div className="flex items-end gap-2">
        <div className="min-w-0 flex-1">
          <p className="font-[family-name:var(--font-manrope)] text-[14px] font-medium text-white/80">
            Your balance
          </p>
          <p className="mt-1.5 flex items-baseline gap-1 font-[family-name:var(--font-sora)] font-bold text-white">
            <span className="self-center">
              <Coin size={28} />
            </span>
            <span className="text-[26px] leading-8">{fmt(BALANCE)}</span>
            <span className="text-[13px] text-white/50">/{fmt(GOAL)}</span>
          </p>
        </div>
        <button type="button" className={`flex h-12 items-center gap-2 rounded-2xl px-4 text-[16px] font-bold ${LIME}`}>
          <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="#132000">
            <path d="M7 10V8a5 5 0 0 1 10 0v2h1v11H6V10h1Zm2 0h6V8a3 3 0 0 0-6 0v2Z" />
          </svg>
          Cashout
        </button>
      </div>
      <div
        role="progressbar"
        aria-label="Progress to cashout"
        aria-valuenow={BALANCE}
        aria-valuemin={0}
        aria-valuemax={GOAL}
        className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/15"
      >
        <div className="h-full rounded-full bg-[#ffc21a]" style={{ width: `${pct}%` }} />
      </div>
    </section>
  );
}

function Section({ icon, title, sub, children }: { icon: string; title: string; sub: string; children: ReactNode }) {
  return (
    <section className="overflow-hidden rounded-[24px] border border-white/[0.08] bg-white/[0.04] py-4">
      <div className="flex items-start gap-3 px-4">
        <span aria-hidden className="mt-0.5 grid size-6 place-items-center rounded-md bg-[#ffb800] text-[13px]">
          {icon}
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="font-[family-name:var(--font-sora)] text-[18px] leading-6 font-semibold text-white">{title}</h2>
          <p className="mt-0.5 text-[13px] text-white/60">{sub}</p>
        </div>
        <button type="button" className="h-9 rounded-full border border-white/25 px-3.5 text-[14px] font-medium text-white">
          View all ›
        </button>
      </div>
      <div className="mt-3">{children}</div>
    </section>
  );
}

const SURVEYS = [
  { brand: "COSTCO", bg: "#0b5fb0", fg: "#e31837", reward: 640, mins: 2, users: "1,420", tag: "Survey of the day" },
  { brand: "DOORDASH", bg: "#ff3008", fg: "#ffffff", reward: 930, was: 720, mins: 4, users: "980", tag: "Limited time" },
  { brand: "DAILY POLL", bg: "#5a2fd6", fg: "#ffffff", reward: 310, mins: 1, users: "3,204", tag: "Quick one" },
];

function Surveys() {
  return (
    <ul className="flex snap-x gap-3 overflow-x-auto px-3 pb-1 [scrollbar-width:none]">
      {SURVEYS.map((s) => (
        <li key={s.brand} className="w-[236px] shrink-0 snap-start overflow-hidden rounded-[22px] bg-[#1d1d1d]">
          <div className="relative h-[150px]" style={{ background: s.bg }}>
            <span className="absolute top-2.5 right-2.5 rounded-full bg-black/35 px-2 py-0.5 text-[12px] font-semibold text-white">
              👤 {s.users}
            </span>
            <span
              className="absolute inset-x-0 top-[52px] text-center font-[family-name:var(--font-sora)] text-[28px] font-extrabold tracking-tight"
              style={{ color: s.fg }}
            >
              {s.brand}
            </span>
            <span className="absolute bottom-3 left-3 rounded-lg bg-[#1d1d1d] px-2 py-1 text-[11px] font-semibold text-[#ffb800]">
              {s.tag}
            </span>
          </div>
          <div className="flex items-end justify-between p-3">
            <div>
              {s.was ? <p className="text-[13px] text-[#ff6b3d] line-through">+{s.was}</p> : null}
              <p className="flex items-center gap-1 font-[family-name:var(--font-sora)] text-[20px] font-bold text-[#ffc21a]">
                <Coin /> +{s.reward}
              </p>
              <p className="text-[12px] text-white/50">≈{s.mins} min</p>
            </div>
            <button type="button" className={`h-10 rounded-xl px-5 text-[15px] font-bold ${LIME}`}>
              Start
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

function Partner() {
  return (
    <div className="mx-3 flex overflow-hidden rounded-[22px] bg-[#1d1d1d]">
      <div className="relative grid w-[44%] place-items-center bg-[#1ec677]">
        <span className="absolute top-2.5 right-2.5 rounded-full bg-black/25 px-2 py-0.5 text-[12px] font-semibold text-white">
          👤 712
        </span>
        <span className="font-[family-name:var(--font-sora)] text-[30px] font-bold text-white">chime</span>
      </div>
      <div className="flex-1 p-3">
        <p className="flex items-center gap-1 font-[family-name:var(--font-sora)] text-[20px] font-bold text-[#ffc21a]">
          <Coin /> +950
        </p>
        <p className="mt-1 text-[12px] text-white/50">3 tasks · ≈5 min</p>
        <button type="button" className={`mt-3 h-11 w-full rounded-xl text-[15px] font-bold ${LIME}`}>
          Start
        </button>
      </div>
    </div>
  );
}

const GAMES = [
  { name: "Car Chase", up: 600, from: "#3b2a8f", to: "#0e1a4a" },
  { name: "Ice Rush", up: 400, from: "#5fb7ff", to: "#1b3e7a" },
  { name: "Toon Pop", up: 450, from: "#ff7ac2", to: "#7a2a8f" },
  { name: "Web Swing", up: 600, from: "#e3262f", to: "#1b1240" },
];

function Games() {
  return (
    <ul className="grid grid-cols-2 gap-3 px-3">
      {GAMES.map((g) => (
        <li
          key={g.name}
          className="relative flex h-[226px] flex-col justify-between overflow-hidden rounded-[20px] p-2"
          style={{ background: `linear-gradient(160deg, ${g.from}, ${g.to})` }}
        >
          <span className="mx-auto flex items-center gap-1 rounded-full bg-[#ffc21a] px-2.5 py-1 text-[12px] font-semibold text-[#2a1a00]">
            Earn up to <Coin size={14} /> {g.up}
          </span>
          <span className="text-center font-[family-name:var(--font-sora)] text-[20px] font-extrabold text-white/90 drop-shadow">
            {g.name}
          </span>
          <button type="button" className={`h-11 rounded-xl text-[15px] font-bold ${LIME}`}>
            🎮 Play
          </button>
        </li>
      ))}
    </ul>
  );
}

const TABS = ["Earn", "Rewards", "Cashout", "Profile"] as const;
const TAB_ICON: Record<(typeof TABS)[number], string> = { Earn: "$", Rewards: "★", Cashout: "▣", Profile: "●" };

function TabBar() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Earn");
  return (
    <nav aria-label="Main" className="absolute inset-x-8 bottom-[max(20px,env(safe-area-inset-bottom))] lg:bottom-7">
      <ul className="flex rounded-[28px] border border-white/10 bg-[#1b1b1b]/95 p-1.5 backdrop-blur">
        {TABS.map((t) => {
          const active = t === tab;
          return (
            <li key={t} className="flex-1">
              <button
                type="button"
                aria-current={active ? "page" : undefined}
                onClick={() => setTab(t)}
                className={`flex w-full flex-col items-center gap-1 rounded-[22px] py-2 text-[12px] font-medium ${active ? "text-[#8ed40d]" : "text-white/70"}`}
              >
                <span
                  aria-hidden
                  className={`grid size-6 place-items-center rounded-full text-[12px] font-bold ${active ? "bg-[#8ed40d] text-[#132000]" : "bg-white/15 text-white"}`}
                >
                  {TAB_ICON[t]}
                </span>
                {t}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function DailyGiftHome() {
  return (
    <div className="relative h-full bg-[#0a0a0a] font-[family-name:var(--font-manrope)] text-white">
      <div className="h-full overflow-y-auto pt-[max(12px,env(safe-area-inset-top))] pb-32 [scrollbar-width:none] lg:pt-[60px]">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[320px] bg-[radial-gradient(80%_60%_at_50%_0%,#2f5a0a66,transparent)]" />
        <div className="relative space-y-3">
          <TopBar />
          <BalanceCard />
          <div className="space-y-3 px-3 pt-1">
            <Section icon="☰" title="Brand surveys" sub="Answer questions, get paid">
              <Surveys />
            </Section>
            <Section icon="💼" title="Partners Offers" sub="Complete tasks to earn more">
              <Partner />
            </Section>
            <Section icon="🚀" title="Play & Earn" sub="Pick a game and start earning">
              <Games />
            </Section>
          </div>
        </div>
      </div>
      <TabBar />
    </div>
  );
}
