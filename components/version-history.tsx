import type { Version } from "@/versions/types";

export function VersionHistory({
  versions,
  current,
  onSelect,
}: {
  versions: Version[];
  current: string;
  onSelect: (id: string) => void;
}) {
  return (
    <nav aria-labelledby="version-history" className="mt-10 w-full">
      <h2 id="version-history" className="text-[13px] font-medium text-[#574a80]">
        Version history
      </h2>
      <ul className="mt-3 flex flex-col gap-2">
        {versions.map(({ id, date, summary }) => {
          const active = id === current;
          return (
            <li key={id}>
              <button
                type="button"
                aria-current={active || undefined}
                onClick={() => onSelect(id)}
                className={`flex w-full items-center gap-3.5 rounded-2xl border px-4 py-3 text-left transition-colors focus-visible:outline-violet ${
                  active ? "border-violet bg-white" : "border-[#cfc4ee] hover:bg-white"
                }`}
              >
                <span
                  className={`grid h-8 w-10 shrink-0 place-items-center rounded-lg font-pixel text-[11px] leading-none uppercase ${
                    active ? "bg-violet text-white" : "bg-[#e6dffa] text-violet"
                  }`}
                >
                  {id}
                </span>
                <span>
                  <span className="block text-[15px] leading-5 font-medium text-night">
                    {summary}
                  </span>
                  <span className="block text-[13px] leading-[18px] text-[#6b5f94]">{date}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
