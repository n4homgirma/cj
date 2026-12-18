import type { ReactNode } from "react";

const SIDE_BUTTONS = [
  "-left-[3px] top-[122px] h-8 rounded-l-[3px]", // action
  "-left-[3px] top-[186px] h-[62px] rounded-l-[3px]", // volume up
  "-left-[3px] top-[262px] h-[62px] rounded-l-[3px]", // volume down
  "-right-[3px] top-[214px] h-[100px] rounded-r-[3px]", // side button
];

/** Desktop-only iPhone hardware around the 390x844 screen. On phones the children fill the screen. */
export function IphoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative lg:rounded-[56px] lg:bg-[#08070c] lg:p-3 lg:shadow-[inset_0_0_0_2px_#8d8799,inset_0_0_0_4px_#2b2833,0_24px_60px_#3a158038]">
      {SIDE_BUTTONS.map((position) => (
        <span
          key={position}
          aria-hidden
          className={`absolute hidden w-[3px] bg-[#77718a] lg:block ${position}`}
        />
      ))}
      {children}
    </div>
  );
}

/** Status bar, Dynamic Island and home indicator, drawn over the screen on desktop only. */
export function IphoneOverlay() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 hidden text-white lg:block">
      <span className="absolute top-[19px] left-0 w-[132px] text-center text-[16px] leading-5 font-bold">
        9:41
      </span>
      <span className="absolute top-[11px] left-1/2 h-[37px] w-[126px] -translate-x-1/2 rounded-full bg-black">
        <span className="absolute top-[12px] right-[12px] size-[13px] rounded-full bg-[radial-gradient(circle_at_40%_40%,#27305a,#0b0d1a_65%)]" />
      </span>
      <svg
        className="absolute top-[22px] right-[30px]"
        width="76"
        height="14"
        viewBox="0 0 76 14"
        fill="currentColor"
      >
        <rect x="0" y="8.5" width="3.2" height="4.5" rx="1" />
        <rect x="4.9" y="6" width="3.2" height="7" rx="1" />
        <rect x="9.8" y="3.5" width="3.2" height="9.5" rx="1" />
        <rect x="14.7" y="1" width="3.2" height="12" rx="1" />
        <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M25.2 5.2a10.2 10.2 0 0 1 13.6 0" />
          <path d="M28.3 8.5a5.6 5.6 0 0 1 7.4 0" />
        </g>
        <circle cx="32" cy="11.6" r="1.5" />
        <rect
          x="46.5"
          y="1"
          width="25"
          height="12"
          rx="3.8"
          fill="none"
          stroke="currentColor"
          opacity=".45"
        />
        <rect x="48.5" y="3" width="21" height="8" rx="2.2" />
        <path d="M73.3 5v4c.9-.3 1.5-1.1 1.5-2s-.6-1.7-1.5-2Z" opacity=".5" />
      </svg>
      <span className="absolute bottom-2 left-1/2 h-[5px] w-[139px] -translate-x-1/2 rounded-full bg-white" />
    </div>
  );
}
