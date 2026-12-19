import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { ARROW, BACK, CLOSE, CONSOLE_ART, CONTROLLER, DITHER, HILLS, PLUS, type Art } from "./art";
import { CONSOLES, SKINS, type SkinId } from "./data";

/** Draws pixel art as one flat-colored path per palette entry. `px` is the size of one pixel. */
export function Sprite({
  art,
  colors,
  px,
  className,
  style,
}: {
  art: Art;
  colors: Record<string, string>;
  px: number;
  className?: string;
  style?: CSSProperties;
}) {
  const paths: Record<string, string> = {};
  art.forEach((row, y) => {
    for (const { 0: run, index: x } of row.matchAll(/([^.])\1*/g)) {
      paths[run[0]] = `${paths[run[0]] ?? ""}M${x} ${y}h${run.length}v1h-${run.length}z`;
    }
  });
  const width = art[0].length;
  return (
    <svg
      aria-hidden
      width={width * px}
      height={art.length * px}
      viewBox={`0 0 ${width} ${art.length}`}
      shapeRendering="crispEdges"
      className={className}
      style={style}
    >
      {Object.entries(paths).map(([key, d]) => (
        <path key={key} d={d} fill={colors[key]} />
      ))}
    </svg>
  );
}

export function Cta({
  children,
  cursor,
  ...props
}: ComponentProps<"button"> & { /** Blinking arrow before the label. */ cursor?: boolean }) {
  return (
    <button type="button" className="cta" {...props}>
      {!props.disabled && (
        <>
          <Sprite
            art={DITHER}
            colors={{ "#": "var(--amber)" }}
            px={4}
            className="absolute top-1 left-0"
          />
          <Sprite
            art={DITHER}
            colors={{ "#": "var(--amber)" }}
            px={4}
            className="absolute top-1 right-0 -scale-x-100"
          />
        </>
      )}
      <span className="relative flex items-center justify-center gap-3">
        {cursor && <Sprite art={ARROW} colors={{ "#": "var(--ink)" }} px={2} className="blink" />}
        {children}
      </span>
    </button>
  );
}

const ICONS = { back: BACK, close: CLOSE };

export function IconButton({
  icon,
  label,
  onClick,
}: {
  icon: keyof typeof ICONS;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="box key grid size-9 shrink-0 place-items-center"
    >
      <Sprite art={ICONS[icon]} colors={{ "#": "white" }} px={2} />
    </button>
  );
}

/** Progress through the three setup steps, framed like an old health bar. */
export function Progress({ step }: { step: 1 | 2 | 3 }) {
  return (
    <div
      role="img"
      aria-label={`Step ${step} of 3`}
      className="health flex h-3 min-w-0 flex-1 gap-1"
    >
      {[1, 2, 3].map((n) => (
        <span key={n} className={`flex-1 ${n <= step ? "bg-(--magenta)" : ""}`} />
      ))}
    </div>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <p className="inline-block bg-(--magenta) px-2 py-1 text-[13px] leading-4 font-black tracking-wide text-(--ink) uppercase">
      {children}
    </p>
  );
}

export function Controller({ skin, px }: { skin: SkinId; px: number }) {
  const { face, light, shade, button, press } = SKINS[skin];
  return (
    <Sprite
      art={CONTROLLER}
      colors={{ f: face, l: light, s: shade, b: button, p: press, k: "var(--ink)", n: "#3d2a80" }}
      px={px}
      className="h-auto max-w-full shrink-0"
    />
  );
}

export function ConsoleSprite({
  console: { id, color, shade },
  inverted = false,
}: {
  console: (typeof CONSOLES)[number];
  inverted?: boolean;
}) {
  return (
    <Sprite
      art={CONSOLE_ART[id]}
      colors={
        inverted
          ? { a: "white", s: shade, k: "var(--ink)", w: color }
          : { a: color, s: shade, k: "var(--ink)", w: "white" }
      }
      px={3}
      className="h-auto min-w-0"
    />
  );
}

/** The low ones only fit where the tall layout leaves open sky above the copy. */
const STARS = [
  { x: 7, y: 18, plus: true },
  { x: 88, y: 20, plus: true },
  { x: 24, y: 21, plus: false },
  { x: 70, y: 18, plus: false },
  { x: 14, y: 53, plus: true, low: true },
  { x: 56, y: 55, plus: false, low: true },
  { x: 84, y: 51, plus: true, low: true },
];

/** Night sky and terrain behind every screen. */
export function Scenery({ stars }: { stars: "all" | "high" | "none" }) {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      <Sprite
        art={HILLS}
        colors={{ "1": "var(--hill-back)", "2": "var(--hill-front)" }}
        px={4}
        className="absolute bottom-0 left-1/2 max-w-none -translate-x-1/2"
      />
      {STARS.filter(({ low }) => stars === "all" || (stars === "high" && !low)).map(
        ({ x, y, plus, low }, i) => (
          <span
            key={`${x}-${y}`}
            className={`absolute ${i % 2 ? "twinkle" : ""} ${low ? "short:hidden" : ""}`}
            style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * -0.5}s` }}
          >
            {plus ? (
              <Sprite art={PLUS} colors={{ "#": "var(--gold)" }} px={4} />
            ) : (
              <span className="block size-1.5 bg-(--magenta)" />
            )}
          </span>
        ),
      )}
    </div>
  );
}
