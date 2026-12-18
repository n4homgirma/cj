export const FIGMA_URL = "https://www.figma.com/design/012t33xm41VlPAbqGB7e0h";

export type Gradient = readonly [from: string, to: string];

export const CONSOLES = [
  { id: "p", name: "Pocket", subtitle: "Mono handheld", colors: ["#B8FF8C", "#2BB673"] },
  { id: "pc", name: "Pocket Color", subtitle: "Color handheld", colors: ["#FFD23F", "#FF8A3D"] },
  { id: "pa", name: "Pocket Advance", subtitle: "32-bit handheld", colors: ["#B07BFF", "#FF3EA5"] },
  { id: "h8", name: "8-bit Home", subtitle: "Living room classic", colors: ["#FF5F6D", "#FFC371"] },
  { id: "h16", name: "16-bit Home", subtitle: "The golden era", colors: ["#2EE6FF", "#4A6CFF"] },
  { id: "h64", name: "64 Home", subtitle: "Early 3D", colors: ["#FF3EA5", "#FFD23F"] },
] as const satisfies readonly { id: string; name: string; subtitle: string; colors: Gradient }[];

export const SKINS = {
  neon: { name: "Arcade neon", body: ["#2EE6FF", "#7B2FF7"], button: "#FF3EA5" },
  bubble: { name: "Bubblegum", body: ["#FF9BD8", "#FF3EA5"], button: "#FFD23F" },
  sunset: { name: "Sunset cab", body: ["#FFC371", "#FF5F6D"], button: "#2EE6FF" },
  mint: { name: "Mint pocket", body: ["#B8FF8C", "#2BB673"], button: "#7B2FF7" },
} as const satisfies Record<string, { name: string; body: Gradient; button: string }>;

export type SkinId = keyof typeof SKINS;
export const SKIN_IDS = Object.keys(SKINS) as SkinId[];

export const PERKS = [
  "Every console, not just one",
  "Unlimited save slots",
  "All controller skins and themes",
  "Cloud saves on every device",
];

export const STEPS = [
  {
    title: "Welcome",
    note: "Three floating cartridges with a soft glow set the mood in one look. One clear action: Press start.",
  },
  {
    title: "Pick your consoles",
    note: "Picking consoles is a small yes before the ask. Each pick pops a check and glows; the button counts your picks.",
  },
  {
    title: "Pick a controller",
    note: "Skins are a paid feature, so people try one early. The controller restyles live as you tap a swatch.",
  },
  {
    title: "Paywall",
    note: "The paywall reuses your picks (your skin, your consoles). Real price from the App Store listing. Opt-in reminder before renewal builds trust.",
  },
  {
    title: "Done",
    note: "A 1UP coin and your shelf by name. Next step points to adding a game file you own.",
  },
];

export type Step = 0 | 1 | 2 | 3 | 4;

export type Flow = {
  step: Step;
  picked: string[];
  skin: SkinId;
  remind: boolean;
};

export const INITIAL_FLOW: Flow = {
  step: 0,
  picked: ["pc", "h16"],
  skin: "neon",
  remind: true,
};

export const countConsoles = (n: number) => `${n} ${n === 1 ? "console" : "consoles"}`;
