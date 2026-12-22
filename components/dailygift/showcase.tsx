import { FigmaIcon } from "@/components/icons";
import { IphoneFrame, IphoneOverlay } from "@/components/iphone-frame";
import { DailyGiftHome } from "./home";

const FIGMA_URL =
  "https://www.figma.com/design/012t33xm41VlPAbqGB7e0h/Retrofy-concept-for-CJ-Apps?node-id=55-6355";

const CHANGES = [
  {
    title: "The balance card becomes a plan",
    note: "Balance, the 15,000 goal and the 3 fastest tasks to get there, in one card. Tap a task to see the goal fill up.",
  },
  {
    title: "3 ways to earn above the fold",
    note: "The current screen shows one survey before you scroll. Now the first screen has three, plus the daily gift.",
  },
  {
    title: "Daily gift on home",
    note: "The app is called DailyGift, so the week gets its own strip with a one-tap claim. The streak counter stays in the top bar.",
  },
  {
    title: "Chips and lighter sections",
    note: "Filter chips jump to surveys, offers or games. Surveys became compact tiles, offers became rows.",
  },
  {
    title: "One balance, four tabs",
    note: "The coin balance left the top bar, and Referrals moved up as an Invite pill.",
  },
];

export function DailyGiftShowcase() {
  return (
    <div className="min-h-dvh bg-[#0a0a0a] lg:grid lg:bg-[#f4f5ef] lg:px-10 lg:py-8">
      <main className="mx-auto grid w-full justify-center lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-x-10 xl:gap-x-14">
        <aside className="hidden max-w-[340px] flex-col items-start justify-self-end text-[#141414] lg:flex">
          <p className="text-[12px] font-semibold tracking-[0.14em] text-[#5b8f0a]">
            CJ APPS TEST TASK
          </p>
          <h1 className="mt-5 text-[34px] leading-[1.12] font-bold tracking-tight text-balance">
            DailyGift home redesign
          </h1>
          <p className="mt-5 text-[15px] leading-6 text-[#55584d]">
            Built from the live app&apos;s components. The full process, research, audit and six
            iterations, is in Figma. By Nahom Girma. Game art and logos are stand-ins here.
          </p>
          <a
            href={FIGMA_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex h-11 items-center gap-2.5 rounded-full bg-[#141414] px-5 text-[15px] font-medium text-white transition-colors hover:bg-[#2f4a05]"
          >
            <FigmaIcon />
            View in Figma
          </a>
        </aside>

        <div className="stage max-lg:w-screen max-lg:max-w-[430px]">
          <IphoneFrame>
            <div className="phone relative h-dvh overflow-hidden lg:h-[844px] lg:rounded-[44px]">
              <DailyGiftHome />
              <IphoneOverlay />
            </div>
          </IphoneFrame>
        </div>

        <aside className="hidden max-w-[320px] lg:block">
          <ol className="space-y-6">
            {CHANGES.map(({ title, note }, i) => (
              <li key={title} className="flex gap-4">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#8ed40d] text-[13px] font-bold text-[#111]">
                  {i + 1}
                </span>
                <div>
                  <p className="text-[16px] font-semibold text-[#141414]">{title}</p>
                  <p className="mt-1 text-[14px] leading-[22px] text-[#55584d]">{note}</p>
                </div>
              </li>
            ))}
          </ol>
        </aside>
      </main>
    </div>
  );
}
