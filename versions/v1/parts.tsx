import Image from "next/image";
import type { ComponentProps, CSSProperties } from "react";
import { SKINS, type Gradient, type SkinId } from "./data";

type Vars = CSSProperties & Record<`--${string}`, string | number>;

export function Cta({ className = "", ...props }: ComponentProps<"button">) {
  return (
    <button
      type="button"
      className={`cta h-[60px] w-full shrink-0 rounded-[30px] text-[18px] font-bold text-ink disabled:text-soft ${className}`}
      {...props}
    />
  );
}

/** Icon exported from Figma inside a tap target of at least 44px. */
export function IconButton({
  icon,
  size,
  label,
  onClick,
  className = "",
}: {
  icon: "back" | "close";
  size: number;
  label: string;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`grid size-11 shrink-0 place-items-center rounded-full ${className}`}
    >
      <Image src={`/v1/icons/${icon}.svg`} alt="" width={size} height={size} />
    </button>
  );
}

export function Cartridge({
  colors,
  rotate,
  left,
  top,
  time,
  delay,
}: {
  colors: Gradient;
  rotate: number;
  left: number;
  top: number;
  time: number;
  delay: number;
}) {
  const float: Vars = { left, top, "--float-time": `${time}s`, "--float-delay": `${delay}s` };
  return (
    <div className="float absolute" style={float}>
      <div
        className="relative h-[136px] w-[110px] rounded-2xl shadow-[0_16px_30px_#00000059]"
        style={{
          rotate: `${rotate}deg`,
          background: `linear-gradient(${colors[0]}, ${colors[1]})`,
        }}
      >
        <div className="absolute top-[22px] left-4 h-14 w-[78px] rounded-lg bg-white/85" />
        <div className="absolute top-[114px] left-6 h-2.5 w-[62px] rounded-[3px] bg-black/25" />
      </div>
    </div>
  );
}

/** Geometry is the 320x149 Figma controller; everything scales from `width`. */
const CONTROLLER_PARTS = [
  { x: 36.27, y: 65.07, w: 61.87, h: 19.2, r: 4.27, color: "#160a36" },
  { x: 57.6, y: 43.73, w: 19.2, h: 61.87, r: 4.27, color: "#160a36" },
  { x: 247.47, y: 46.93, w: 32, h: 32, r: 16, color: "var(--v1-skin-button)" },
  { x: 209.07, y: 74.67, w: 32, h: 32, r: 16, color: "var(--v1-skin-button)" },
  { x: 125.87, y: 102.4, w: 29.87, h: 9.6, r: 4.8, color: "#0000004d" },
  { x: 162.13, y: 102.4, w: 29.87, h: 9.6, r: 4.8, color: "#0000004d" },
];

export function Controller({ skin, width }: { skin: SkinId; width: number }) {
  const { body, button } = SKINS[skin];
  const style: Vars = {
    // Never wider than the screen minus its 24px side padding.
    "--u": `calc(min(${width}px, 100cqw - 48px) / 320)`,
    "--v1-skin-from": body[0],
    "--v1-skin-to": body[1],
    "--v1-skin-button": button,
  };
  return (
    <div className="controller" style={style} aria-hidden>
      {CONTROLLER_PARTS.map(({ x, y, w, h, r, color }) => {
        const part: Vars = { "--x": x, "--y": y, "--w": w, "--h": h, "--r": r, background: color };
        return <span key={`${x}-${y}`} style={part} />;
      })}
    </div>
  );
}
