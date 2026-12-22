"use client";

import { useState, type ReactNode } from "react";

const GOAL = 15000;
const START_BALANCE = 12450;
const fmt = (n: number) => n.toLocaleString("en-US");

const LIME =
  "bg-[linear-gradient(180deg,#b6ef3a_0%,#7fc312_100%)] text-[#132000] shadow-[inset_0_-3px_0_#4e8a06]";
const CARD = "bg-[#262628]";

type Brand = { name: string; mark: ReactNode; bg: string };

const BRANDS: Record<string, Brand> = {
  chime: { name: "Chime", bg: "#1ec677", mark: <span className="text-[15px] font-bold lowercase text-white">chime</span> },
  doordash: { name: "DoorDash", bg: "#eb1700", mark: <span className="text-[12px] font-extrabold text-white">DOORDASH</span> },
  costco: { name: "Costco", bg: "#0054a8", mark: <span className="text-[13px] font-extrabold tracking-tight text-[#e31837] [text-shadow:0_0_1px_#fff]">COSTCO</span> },
  walmart: { name: "Walmart", bg: "#0071ce", mark: <span className="text-[15px] font-bold text-white">Walmart <span className="text-[#ffc220]">✱</span></span> },
  chase: { name: "Chase", bg: "#117aca", mark: <span className="text-[12px] font-bold tracking-wide text-white">CHASE ◆</span> },
};

function Coin({ size = 18 }: { size?: number }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 24 24" className="shrink-0">
      <circle cx="12" cy="12" r="11" fill="#e8a400" />
      <circle cx="12" cy="11" r="9" fill="#ffc92e" />
      <circle cx="12" cy="11" r="6" fill="none" stroke="#e8a400" strokeWidth="1.6" />
      <path d="M9.5 8.5h5M9.5 13.5h5" stroke="#e8a400" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function Logo({ brand, size }: { brand: Brand; size: number }) {
  return (
    <span
      aria-hidden
      className="grid shrink-0 place-items-center overflow-hidden rounded-[12px]"
      style={{ width: size, height: size, background: brand.bg }}
    >
      <span className="whitespace-nowrap" style={{ transform: `scale(${size / 92})` }}>
        {brand.mark}
      </span>
    </span>
  );
}

function Reward({ value, size = 16 }: { value: string; size?: number }) {
  return (
    <span className="flex items-center gap-1 font-[family-name:var(--font-sora)] font-bold text-[#ffc21a]" style={{ fontSize: size }}>
      <Coin size={size} /> {value}
    </span>
  );
}

function Pill({ children, label }: { children: ReactNode; label: string }) {
  return (
    <span aria-label={label} className="inline-flex h-8 items-center gap-1.5 rounded-full bg-white/[0.07] pr-2.5 pl-2 text-[13px] font-bold text-white">
      {children}
    </span>
  );
}

function TopBar() {
  return (
    <div className="flex items-center gap-1 px-4">
      <div className="ml-auto flex items-center gap-1">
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
      </div>
      <button type="button" aria-label="Notifications, 1 new" className="relative grid size-10 place-items-center">
        <svg aria-hidden width="24" height="24" viewBox="0 0 24 24" fill="#8ed40d">
          <path d="M12 3a6 6 0 0 0-6 6v3.5L4.5 16h15L18 12.5V9a6 6 0 0 0-6-6Zm-2.5 15a2.5 2.5 0 0 0 5 0h-5Z" />
        </svg>
        <span className="absolute top-0.5 right-0.5 grid size-4 place-items-center rounded-full bg-[#ff2d2d] text-[10px] font-bold text-white">1</span>
      </button>
    </div>
  );
}

const PATH = [
  { id: "chime", brand: BRANDS.chime, title: "Chime", sub: "3 tasks · ≈ 5 min", reward: 950 },
  { id: "doordash", brand: BRANDS.doordash, title: "DoorDash survey", sub: "≈ 4 min", reward: 930 },
  { id: "costco", brand: BRANDS.costco, title: "Costco survey", sub: "≈ 2 min", reward: 640 },
];

function Hero({
  balance,
  done,
  giftClaimed,
  onDo,
}: {
  balance: number;
  done: string[];
  giftClaimed: boolean;
  onDo: (id: string, reward: number) => void;
}) {
  const pct = Math.min(100, (balance / GOAL) * 100);
  const unlocked = balance >= GOAL;
  const left = PATH.filter((p) => !done.includes(p.id));
  const projected = balance + left.reduce((n, p) => n + p.reward, 0) + (giftClaimed ? 0 : 50);
  return (
    <section
      aria-label="Your balance and the fastest way to cash out"
      className="mx-4 rounded-[24px] border border-[#7cb51a]/70 bg-[radial-gradient(120%_100%_at_0%_0%,#4b7607_0%,#2c4a04_75%)] pt-5 pb-4"
    >
      <div className="flex items-end gap-2 px-5">
        <div className="min-w-0 flex-1">
          <p className="text-[14px] font-medium text-white/80">Your balance</p>
          <p className="mt-1.5 flex items-baseline gap-1 font-[family-name:var(--font-sora)] font-bold text-white">
            <span className="self-center">
              <Coin size={28} />
            </span>
            <span className="text-[26px] leading-8 tabular-nums">{fmt(balance)}</span>
            <span className="text-[13px] text-white/50">/{fmt(GOAL)}</span>
          </p>
        </div>
        <button
          type="button"
          disabled={!unlocked}
          className={`flex h-12 items-center gap-2 rounded-2xl px-4 text-[16px] font-bold ${LIME} disabled:opacity-100`}
        >
          <span aria-hidden>{unlocked ? "💸" : "🔒"}</span>
          Cashout
        </button>
      </div>
      <div
        role="progressbar"
        aria-label="Progress to cashout"
        aria-valuenow={balance}
        aria-valuemin={0}
        aria-valuemax={GOAL}
        className="mx-5 mt-3 h-1.5 overflow-hidden rounded-full bg-white/15"
      >
        <div className="h-full rounded-full bg-[#ffc21a] transition-[width] duration-500" style={{ width: `${pct}%` }} />
      </div>

      <div className="mt-4 border-t border-white/10 px-3.5 pt-3">
        <div className="flex items-center px-1.5">
          <h2 className="flex-1 font-[family-name:var(--font-sora)] text-[15px] font-semibold text-white">
            {unlocked ? "Cashout unlocked" : "Fastest way to cashout"}
          </h2>
          <span className="text-[12px] font-semibold text-white/60">≈ 11 min</span>
        </div>
        <ul className="mt-2 space-y-2">
          {PATH.map((p) => {
            const isDone = done.includes(p.id);
            return (
              <li key={p.id}>
                <button
                  type="button"
                  onClick={() => onDo(p.id, p.reward)}
                  disabled={isDone}
                  className="flex w-full items-center gap-2.5 rounded-[14px] bg-black/25 py-2 pr-2.5 pl-2 text-left disabled:opacity-50"
                >
                  <Logo brand={p.brand} size={36} />
                  <span className="min-w-0 flex-1">
                    <span className="block font-[family-name:var(--font-sora)] text-[14px] font-semibold text-white">{p.title}</span>
                    <span className="block text-[11px] text-white/55">{isDone ? "Done" : p.sub}</span>
                  </span>
                  {isDone ? <span className="text-[14px] font-bold text-[#9ede22]">✓</span> : <Reward value={`+${p.reward}`} size={15} />}
                </button>
              </li>
            );
          })}
        </ul>
        <p className="mt-2.5 flex px-1.5 text-[13px] font-semibold">
          <span className="flex-1 text-white/80">
            {giftClaimed ? "" : "+ today's gift 50  "}= {fmt(projected)}
          </span>
          <span className={projected >= GOAL ? "text-[#9ede22]" : "text-white/60"}>
            {projected >= GOAL ? "Cashout unlocked ✓" : `${fmt(GOAL - projected)} to go`}
          </span>
        </p>
      </div>
    </section>
  );
}

const DAYS = [10, 20, 50, 75, 100, 150, 500];

function DailyGift({ claimed, onClaim }: { claimed: boolean; onClaim: () => void }) {
  return (
    <section aria-label="Daily gift" className="mx-4 rounded-[20px] border border-white/[0.08] bg-white/[0.04] p-3.5">
      <div className="flex items-center gap-2">
        <span aria-hidden className="text-[20px]">🔥</span>
        <div className="flex-1">
          <h2 className="font-[family-name:var(--font-sora)] text-[16px] font-semibold text-white">Daily gift</h2>
          <p className="text-[12px] text-white/60">Day 3 of 7 · {claimed ? 3 : 2} day streak</p>
        </div>
        <button
          type="button"
          onClick={onClaim}
          disabled={claimed}
          className={`flex h-9 items-center gap-1 rounded-xl px-3.5 text-[14px] font-bold ${claimed ? "bg-white/10 text-white/60" : LIME}`}
        >
          {claimed ? "Claimed" : (
            <>
              Claim <Coin size={16} /> 50
            </>
          )}
        </button>
      </div>
      <ol className="mt-3 grid grid-cols-7 gap-1.5">
        {DAYS.map((amount, i) => {
          const isToday = i === 2;
          const got = i < 2 || (isToday && claimed);
          const last = i === 6;
          return (
            <li
              key={amount}
              className={`flex flex-col items-center gap-1 rounded-xl py-2 ${
                last ? "bg-[#ffb81a]/20" : got ? "bg-[#9ede22]/15" : isToday ? "bg-[#9ede22]/15 ring-2 ring-[#9ede22] ring-inset" : "bg-white/[0.06]"
              }`}
            >
              <span className={`text-[11px] font-semibold ${isToday ? "text-white" : "text-white/60"}`}>{isToday ? "Today" : `D${i + 1}`}</span>
              {got ? <span className="text-[15px] font-bold text-[#9ede22]">✓</span> : <Coin size={last ? 22 : 18} />}
              <span className={`text-[11px] font-bold ${last ? "text-[#ffc833]" : got ? "text-white/50" : "text-white"}`}>+{amount}</span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

const FILTERS = [
  { id: "all", label: "All" },
  { id: "surveys", label: "Surveys", count: 12 },
  { id: "offers", label: "Offers", count: 8 },
  { id: "games", label: "Games", count: 24 },
] as const;
type Filter = (typeof FILTERS)[number]["id"];

function Chips({ value, onChange }: { value: Filter; onChange: (f: Filter) => void }) {
  return (
    <div role="tablist" aria-label="Filter ways to earn" className="flex gap-1.5 overflow-x-auto px-4 [scrollbar-width:none]">
      {FILTERS.map((f) => {
        const active = f.id === value;
        return (
          <button
            key={f.id}
            role="tab"
            aria-selected={active}
            type="button"
            onClick={() => onChange(f.id)}
            className={`flex h-9 shrink-0 items-center gap-1.5 rounded-full px-3 text-[14px] font-bold ${active ? "bg-[#9ede22] text-[#132000]" : "bg-white/[0.08] text-white/85"}`}
          >
            {f.label}
            {"count" in f ? (
              <span className={`rounded-md px-1.5 text-[11px] ${active ? "bg-black/15" : "bg-white/[0.12] text-white/70"}`}>{f.count}</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mx-3 overflow-hidden rounded-[24px] border border-white/[0.08] bg-white/[0.04] py-4">
      <div className="flex items-center px-4">
        <h2 className="flex-1 font-[family-name:var(--font-sora)] text-[17px] font-semibold text-white">{title}</h2>
        <button type="button" className="text-[14px] font-bold text-[#9ede22]">
          See all
        </button>
      </div>
      <div className="mt-3">{children}</div>
    </section>
  );
}

const SURVEYS = [
  { brand: BRANDS.walmart, reward: 540, mins: 3, people: "941", tag: "Limited time" },
  { brand: BRANDS.costco, reward: 640, mins: 2, people: "1,420", tag: "Survey of the day" },
  { brand: BRANDS.doordash, reward: 930, mins: 4, people: "577", tag: "x1.5 today" },
];

function Surveys() {
  return (
    <ul className="flex snap-x gap-2.5 overflow-x-auto px-3 [scrollbar-width:none]">
      {SURVEYS.map((s) => (
        <li key={s.brand.name} className={`w-[150px] shrink-0 snap-start overflow-hidden rounded-[18px] ${CARD}`}>
          <button type="button" className="block w-full text-left">
            <span className="relative grid h-[92px] place-items-center pt-3" style={{ background: s.brand.bg }}>
              <span className="absolute top-2 left-2 rounded-lg bg-[#121214]/85 px-2 py-0.5 text-[10px] font-semibold text-[#ffc21a]">{s.tag}</span>
              <span className="scale-125">{s.brand.mark}</span>
            </span>
            <span className="block px-3 pt-2.5 pb-3">
              <Reward value={`+${s.reward}`} size={18} />
              <span className="mt-0.5 block text-[11px] text-white/55">
                ≈ {s.mins} min · {s.people} did it
              </span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}

const OFFERS = [
  { brand: BRANDS.chase, tasks: 4, mins: 6, reward: 500 },
  { brand: BRANDS.costco, tasks: 2, mins: 4, reward: 380 },
  { brand: BRANDS.chime, tasks: 3, mins: 5, reward: 950 },
];

function Offers() {
  return (
    <ul className="space-y-2 px-3">
      {OFFERS.map((o) => (
        <li key={o.brand.name}>
          <button type="button" className={`flex w-full items-center gap-3 rounded-[18px] p-2.5 pr-3.5 text-left ${CARD}`}>
            <Logo brand={o.brand} size={52} />
            <span className="min-w-0 flex-1">
              <span className="block font-[family-name:var(--font-sora)] text-[15px] font-semibold text-white">{o.brand.name}</span>
              <span className="block text-[12px] text-white/55">
                {o.tasks} tasks · ≈ {o.mins} min
              </span>
            </span>
            <Reward value={`+${o.reward}`} />
            <span aria-hidden className="text-[18px] text-white/40">›</span>
          </button>
        </li>
      ))}
    </ul>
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
          className="relative flex h-[176px] flex-col justify-between overflow-hidden rounded-[20px] p-2"
          style={{ background: `linear-gradient(160deg, ${g.from}, ${g.to})` }}
        >
          <span className="mx-auto flex items-center gap-1 rounded-full bg-[#ffc21a] px-2.5 py-1 text-[12px] font-semibold text-[#2a1a00]">
            Earn up to <Coin size={14} /> {g.up}
          </span>
          <span className="text-center font-[family-name:var(--font-sora)] text-[19px] font-extrabold text-white/90 drop-shadow">{g.name}</span>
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
                className={`flex w-full flex-col items-center gap-1 rounded-[22px] py-2 text-[12px] font-medium ${active ? "text-[#9ede22]" : "text-white/70"}`}
              >
                <span
                  aria-hidden
                  className={`grid size-6 place-items-center rounded-full text-[12px] font-bold ${active ? "bg-[#9ede22] text-[#132000]" : "bg-white/15 text-white"}`}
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
  const [balance, setBalance] = useState(START_BALANCE);
  const [done, setDone] = useState<string[]>([]);
  const [gift, setGift] = useState(false);
  const [filter, setFilter] = useState<Filter>("all");

  const doTask = (id: string, reward: number) => {
    if (done.includes(id)) return;
    setDone([...done, id]);
    setBalance((b) => b + reward);
  };
  const claim = () => {
    if (gift) return;
    setGift(true);
    setBalance((b) => b + 50);
  };
  const show = (f: Filter) => filter === "all" || filter === f;

  return (
    <div className="relative h-full bg-[#0a0a0a] font-[family-name:var(--font-manrope)] text-white">
      <div className="h-full overflow-y-auto pt-[max(12px,env(safe-area-inset-top))] pb-32 [scrollbar-width:none] lg:pt-[60px]">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[320px] bg-[radial-gradient(80%_60%_at_50%_0%,#2f5a0a66,transparent)]" />
        <div className="relative space-y-3">
          <TopBar />
          <Hero balance={balance} done={done} giftClaimed={gift} onDo={doTask} />
          <DailyGift claimed={gift} onClaim={claim} />
          <Chips value={filter} onChange={setFilter} />
          {show("surveys") ? (
            <Section title="Brand surveys">
              <Surveys />
            </Section>
          ) : null}
          {show("offers") ? (
            <Section title="Partner offers">
              <Offers />
            </Section>
          ) : null}
          {show("games") ? (
            <Section title="Play & Earn">
              <Games />
            </Section>
          ) : null}
        </div>
      </div>
      <TabBar />
    </div>
  );
}
