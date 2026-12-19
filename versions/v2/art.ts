import type { ConsoleId } from "./data";

/**
 * Pixel art. Each string is a row and each character is one pixel: "." is empty and any other
 * character is looked up in the palette given to <Sprite>.
 */
export type Art = readonly string[];

function canvas(width: number, height: number) {
  const cells = Array.from({ length: height }, () => Array<string>(width).fill("."));
  const api = {
    rect(x: number, y: number, w: number, h: number, color: string) {
      for (let row = y; row < y + h; row++) {
        for (let col = x; col < x + w; col++) {
          if (cells[row]?.[col] !== undefined) cells[row][col] = color;
        }
      }
      return api;
    },
    stamp(art: Art, x: number, y: number, color?: string) {
      art.forEach((line, row) =>
        [...line].forEach((cell, col) => {
          if (cell !== ".") api.rect(x + col, y + row, 1, 1, color ?? cell);
        }),
      );
      return api;
    },
    /** Hard two-tone lighting: a light band along the top edge, a dark band along the bottom. */
    bevel(fill: string, light: string, dark: string, depth: number) {
      const solid = cells.map((row) => row.map((cell) => cell === fill));
      solid.forEach((row, y) =>
        row.forEach((on, x) => {
          if (!on) return;
          if (!solid[y + depth]?.[x]) cells[y][x] = dark;
          else if (!solid[y - 1]?.[x]) cells[y][x] = light;
        }),
      );
      return api;
    },
    art: (): Art => cells.map((row) => row.join("")),
  };
  return api;
}

/* ---------- Letters ---------- */

const LETTERS: Record<string, Art> = {
  R: ["#####.", "##..##", "##..##", "#####.", "####..", "##.##.", "##..##"],
  E: ["######", "##....", "##....", "#####.", "##....", "##....", "######"],
  T: ["######", "######", "..##..", "..##..", "..##..", "..##..", "..##.."],
  O: [".####.", "##..##", "##..##", "##..##", "##..##", "##..##", ".####."],
  F: ["######", "##....", "##....", "#####.", "##....", "##....", "##...."],
  Y: ["##..##", "##..##", "##..##", ".####.", "..##..", "..##..", "..##.."],
};

export const LOGO: Art = (() => {
  const c = canvas(49, 8);
  [..."RETROFY"].forEach((letter, i) => c.stamp(LETTERS[letter], i * 7 + 1, 1, "s"));
  [..."RETROFY"].forEach((letter, i) => {
    c.stamp(LETTERS[letter].slice(0, 4), i * 7, 0, "g");
    c.stamp(LETTERS[letter].slice(4), i * 7, 4, "a");
  });
  return c.art();
})();

/* ---------- Icons ---------- */

export const ARROW: Art = ["#...", "##..", "###.", "####", "###.", "##..", "#..."];
export const BACK: Art = ["...##", "..##.", ".##..", "##...", ".##..", "..##.", "...##"];
export const CLOSE: Art = [
  "##...##",
  ".##.##.",
  "..###..",
  "...#...",
  "..###..",
  ".##.##.",
  "##...##",
];
export const CHECK: Art = [".......#", "......##", "#....##.", "##..##..", ".####...", "..##...."];
export const PLUS: Art = [".#.", "###", ".#."];

const HEART: Art = [
  ".##...##.",
  "####.####",
  "#########",
  "#########",
  ".#######.",
  "..#####..",
  "...###...",
  "....#....",
];
const STAR: Art = [
  "....#....",
  "...###...",
  "...###...",
  "#########",
  ".#######.",
  "..#####..",
  ".#######.",
  ".##...##.",
];
const BOLT: Art = [
  ".....##..",
  "....##...",
  "...##....",
  "..######.",
  "....##...",
  "...##....",
  "..##.....",
  "..#......",
];

/** Checkerboard that thins out to the right, for the ends of the main button. */
export const DITHER: Art = Array.from({ length: 10 }, (_, y) =>
  [true, y % 4 !== 1, y % 2 === 0, y % 4 === 1, y % 4 === 3 && y < 9]
    .map((on) => (on ? "#" : "."))
    .join(""),
);

/* ---------- Cartridges: b body, l light, d dark, w label, i label art, k slot ---------- */

const cartridge = (icon: Art) =>
  canvas(22, 28)
    .rect(1, 0, 20, 28, "b")
    .rect(0, 1, 22, 24, "b")
    .bevel("b", "l", "d", 3)
    .rect(3, 4, 16, 13, "k")
    .rect(4, 5, 14, 11, "w")
    .stamp(icon, 6, 6, "i")
    .rect(5, 20, 12, 1, "d")
    .rect(5, 22, 12, 1, "d")
    .art();

export const CARTRIDGES = [cartridge(HEART), cartridge(BOLT), cartridge(STAR)];

/* ---------- Controller, 64x30: f face, l light, s shade, b button, p pressed edge, k ink ---------- */

export const CONTROLLER: Art = (() => {
  const c = canvas(64, 30);
  for (let y = 0; y < 30; y++) {
    const inset = Math.round(15 - Math.sqrt(225 - (y + 0.5 - 15) ** 2));
    c.rect(inset, y, 64 - inset * 2, 1, "f");
  }
  c.bevel("f", "l", "s", 4);
  c.rect(8, 11, 13, 5, "k").rect(12, 7, 5, 13, "k").rect(13, 12, 3, 3, "n");
  for (const [x, y] of [
    [49, 7],
    [41, 14],
  ]) {
    c.rect(x + 1, y, 5, 7, "b").rect(x, y + 1, 7, 5, "b");
    c.rect(x + 1, y + 6, 5, 1, "p").rect(x, y + 5, 7, 1, "p");
  }
  return c.rect(24, 20, 6, 2, "k").rect(32, 20, 6, 2, "k").art();
})();

/* ---------- Consoles, 16x12: a body, s shade, w light, k ink ---------- */

const dpad = (c: ReturnType<typeof canvas>, x: number, y: number) =>
  c.rect(x, y + 1, 3, 1, "k").rect(x + 1, y, 1, 3, "k");

export const CONSOLE_ART: Record<ConsoleId, Art> = {
  p: dpad(
    canvas(16, 12)
      .rect(3, 0, 10, 12, "a")
      .rect(3, 11, 10, 1, "s")
      .rect(4, 1, 8, 5, "k")
      .rect(5, 2, 6, 3, "w"),
    4,
    7,
  )
    .rect(9, 9, 1, 1, "k")
    .rect(11, 8, 1, 1, "k")
    .art(),
  pc: dpad(
    canvas(16, 12)
      .rect(4, 0, 8, 12, "a")
      .rect(3, 1, 10, 10, "a")
      .rect(4, 11, 8, 1, "s")
      .rect(4, 1, 8, 6, "k")
      .rect(5, 2, 6, 4, "w")
      .rect(5, 4, 3, 2, "s"),
    4,
    8,
  )
    .rect(9, 9, 1, 1, "k")
    .rect(11, 8, 1, 1, "k")
    .art(),
  pa: dpad(
    canvas(16, 12)
      .rect(1, 2, 14, 8, "a")
      .rect(0, 3, 16, 6, "a")
      .rect(1, 9, 14, 1, "s")
      .rect(4, 3, 8, 6, "k")
      .rect(5, 4, 6, 4, "w"),
    0,
    4,
  )
    .rect(13, 6, 1, 1, "k")
    .rect(14, 4, 1, 1, "k")
    .art(),
  h8: canvas(16, 12)
    .rect(0, 3, 16, 7, "a")
    .rect(3, 1, 10, 2, "s")
    .rect(0, 5, 16, 1, "k")
    .rect(0, 9, 16, 1, "s")
    .rect(2, 7, 2, 1, "k")
    .rect(5, 7, 2, 1, "k")
    .rect(12, 7, 2, 1, "w")
    .art(),
  h16: canvas(16, 12)
    .rect(1, 3, 14, 7, "a")
    .rect(0, 5, 16, 4, "a")
    .rect(4, 1, 8, 2, "s")
    .rect(4, 3, 8, 1, "k")
    .rect(1, 9, 14, 1, "s")
    .rect(2, 5, 2, 1, "w")
    .rect(12, 5, 2, 1, "w")
    .rect(4, 7, 3, 1, "k")
    .rect(9, 7, 3, 1, "k")
    .art(),
  h64: canvas(16, 12)
    .rect(2, 3, 12, 3, "a")
    .rect(0, 5, 16, 5, "a")
    .rect(5, 1, 6, 3, "s")
    .rect(6, 4, 4, 1, "w")
    .rect(0, 9, 16, 1, "s")
    .rect(2, 7, 2, 1, "k")
    .rect(5, 7, 2, 1, "k")
    .rect(9, 7, 2, 1, "k")
    .rect(12, 7, 2, 1, "k")
    .art(),
};

/* ---------- Coin: four 24x24 frames side by side ---------- */

const ONE_UP: Art = [
  ".#..#..#.###.",
  "##..#..#.#..#",
  ".#..#..#.#..#",
  ".#..#..#.###.",
  ".#..#..#.#...",
  ".#..#..#.#...",
  "###..##..#...",
];

export const COIN_FRAMES = 4;
export const COIN: Art = (() => {
  const c = canvas(24 * COIN_FRAMES, 24);
  [12, 7, 2, 7].forEach((halfWidth, frame) => {
    const center = frame * 24 + 12;
    for (let y = 0; y < 24; y++) {
      const half = Math.max(1, Math.round(halfWidth * Math.sqrt(1 - ((y + 0.5 - 12) / 12) ** 2)));
      c.rect(center - half, y, half * 2, 1, "d").rect(center - half, y, half * 2 - 2, 1, "l");
      if (y > 1 && y < 22 && half > 3) c.rect(center - half + 2, y, half * 2 - 4, 1, "g");
    }
    if (frame === 0) c.stamp(ONE_UP, center - 6, 9, "k");
    else if (halfWidth > 2) c.rect(center - 1, 7, 2, 10, "d");
  });
  return c.art();
})();

/* ---------- Terrain, 108 columns wide: 1 back ridge, 2 front ridge ---------- */

export const HILLS: Art = (() => {
  const c = canvas(108, 52);
  for (let x = 0; x < 108; x += 3) {
    const edge = Math.abs(x - 52) / 54;
    const back = Math.round(16 + 26 * edge ** 1.5 + 3 * Math.sin(x / 5) + 2 * Math.sin(x / 2.3));
    const front = Math.round(6 + 20 * edge ** 2 + 2 * Math.sin(x / 4 + 2) + 2 * Math.sin(x / 1.7));
    c.rect(x, 52 - back, 3, back, "1").rect(x, 52 - front, 3, front, "2");
  }
  return c.art();
})();
