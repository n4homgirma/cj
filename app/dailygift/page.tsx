import type { Metadata } from "next";
import { Manrope, Sora } from "next/font/google";
import { DailyGiftShowcase } from "@/components/dailygift/showcase";

const sora = Sora({ weight: ["600", "700", "800"], subsets: ["latin"], variable: "--font-sora" });
const manrope = Manrope({ weight: ["500", "600", "700"], subsets: ["latin"], variable: "--font-manrope" });

const title = "DailyGift home redesign by Nahom Girma";
const description =
  "A redesign of the DailyGift home screen for the CJ Apps test task: the balance card becomes a plan to the next cashout, a daily gift strip, filter chips and a four-tab bar.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", url: "/dailygift" },
  twitter: { card: "summary", title, description },
};

export default function DailyGiftPage() {
  return (
    <div className={`${sora.variable} ${manrope.variable}`}>
      <DailyGiftShowcase />
    </div>
  );
}
