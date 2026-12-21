import { FigmaIcon } from "@/components/icons";
import { IphoneFrame, IphoneOverlay } from "@/components/iphone-frame";
import { DailyGiftHome } from "./home";

const FIGMA_URL =
  "https://www.figma.com/design/012t33xm41VlPAbqGB7e0h/Retrofy-concept-for-CJ-Apps?node-id=42-1838";

const CHANGES = [
  {
    title: "One balance",
    note: "The coin balance showed twice, in the top bar and in the balance card. It now lives only in the card, and Referrals moves up into its place as an Invite pill.",
  },
  {
    title: "Goal at a glance",
    note: "The card reads 12,450 /15,000, so you see how close you are to a cashout in one line. The progress bar runs the full width.",
  },
  {
    title: "Sections in containers",
    note: "Brand surveys, Partner offers and Play & Earn each sit in their own card, so it is clear where one ends and the next starts.",
  },
  {
    title: "Four tabs",
    note: "With Referrals in the top bar, the tab bar drops to Earn, Rewards, Cashout and Profile, and each tab gets a wider tap area.",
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
            DailyGift home, layout fixes
          </h1>
          <p className="mt-5 text-[15px] leading-6 text-[#55584d]">
            Same components as the live app. This pass only changes the layout, to cut repetition
            and give earning more room. By Nahom Girma.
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
