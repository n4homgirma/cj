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
      <ul className="mt-3 flex flex-wrap gap-2">
        {versions.map(({ id }) => {
          const active = id === current;
          return (
            <li key={id}>
              <button
                type="button"
                aria-current={active || undefined}
                onClick={() => onSelect(id)}
                className={`size-11 rounded-xl border text-[15px] font-medium transition-colors focus-visible:outline-violet ${
                  active
                    ? "border-violet bg-violet text-white"
                    : "border-[#cfc4ee] text-night hover:bg-white"
                }`}
              >
                {id}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
