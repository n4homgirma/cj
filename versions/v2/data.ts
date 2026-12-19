export const CONSOLES = [
  { id: "p", name: "Pocket", subtitle: "Mono handheld", color: "#B8FF8C", shade: "#4FBF5F" },
  {
    id: "pc",
    name: "Pocket Color",
    subtitle: "Color handheld",
    color: "#FFD23F",
    shade: "#E08A1E",
  },
  {
    id: "pa",
    name: "Pocket Advance",
    subtitle: "32-bit handheld",
    color: "#B68CFF",
    shade: "#7B47E0",
  },
  {
    id: "h8",
    name: "8-bit Home",
    subtitle: "Living room classic",
    color: "#FF7A66",
    shade: "#C93B4B",
  },
  {
    id: "h16",
    name: "16-bit Home",
    subtitle: "The golden era",
    color: "#2EE6FF",
    shade: "#2A86E0",
  },
  { id: "h64", name: "64 Home", subtitle: "Early 3D", color: "#FF6BB8", shade: "#C92A80" },
] as const;

export type ConsoleId = (typeof CONSOLES)[number]["id"];

export const SKINS = {
  neon: {
    name: "Arcade neon",
    face: "#2EE6FF",
    light: "#B5F7FF",
    shade: "#2A78E0",
    button: "#FF3EA5",
    press: "#B31B6E",
  },
  bubble: {
    name: "Bubblegum",
    face: "#FF9BD8",
    light: "#FFD6EF",
    shade: "#D9489B",
    button: "#FFD23F",
    press: "#D98A1E",
  },
  sunset: {
    name: "Sunset cab",
    face: "#FF8A5C",
    light: "#FFC9A3",
    shade: "#C93B4B",
    button: "#2EE6FF",
    press: "#2A78E0",
  },
  mint: {
    name: "Mint pocket",
    face: "#B8FF8C",
    light: "#E6FFD4",
    shade: "#2BB673",
    button: "#7B2FF7",
    press: "#4A15A8",
  },
} as const;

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
    note: "Everything is drawn on a pixel grid now. Flat colors and hard shadows replace the glow, and the cartridges bob frame by frame.",
  },
  {
    title: "Pick your consoles",
    note: "Each console has its own sprite. A pick fills the whole card with its color, so the choice reads at a glance. The bar up top tracks progress like a health bar.",
  },
  {
    title: "Pick a controller",
    note: "The controller is a sprite with two flat tones. Tap a skin and the palette swaps in one frame, the way old consoles did it.",
  },
  {
    title: "Paywall",
    note: "One solid block holds the price, so it is the first thing you read. Your controller and consoles still carry over from the steps before.",
  },
  {
    title: "Done",
    note: "The coin spins through four drawn frames, then lands. The consoles you picked are now sitting on your shelf.",
  },
];

export type Flow = {
  picked: ConsoleId[];
  skin: SkinId;
  remind: boolean;
};

export const INITIAL_FLOW: Flow = { picked: ["pc", "h16"], skin: "neon", remind: true };

export const countConsoles = (n: number) => `${n} ${n === 1 ? "console" : "consoles"}`;
