import type { Metadata } from "next";
import { Manrope, Sora } from "next/font/google";
import { DailyGiftShowcase } from "@/components/dailygift/showcase";

const sora = Sora({ weight: ["600", "700", "800"], subsets: ["latin"], variable: "--font-sora" });
const manrope = Manrope({ weight: ["500", "600", "700"], subsets: ["latin"], variable: "--font-manrope" });

const title = "DailyGift home, layout fixes by Nahom Girma";
const description =
  "A layout pass on the DailyGift home screen for the CJ Apps test task: one balance, a goal at a glance, sections in containers and a four-tab bar.";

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
