import Image from "next/image";
import { Hiscores } from "@/lib";
import { Mode } from "@/lib/constants";

type PlayerHeaderProps = {
  username: string;
  mode: Mode;
  hiscores: Hiscores;
};

// Full class strings so Tailwind can find them at build time
const MODE_STYLES: Record<
  Mode,
  { label: string; badge: string; ring: string }
> = {
  regular: {
    label: "Regular",
    badge: "bg-amber-500/15 text-amber-300 ring-amber-500/30",
    ring: "ring-amber-500/40",
  },
  ironman: {
    label: "Ironman",
    badge: "bg-zinc-400/15 text-zinc-200 ring-zinc-400/30",
    ring: "ring-zinc-400/40",
  },
  hardcore: {
    label: "Hardcore Ironman",
    badge: "bg-red-500/15 text-red-300 ring-red-500/30",
    ring: "ring-red-500/40",
  },
  ultimate: {
    label: "Ultimate Ironman",
    badge: "bg-slate-100/15 text-slate-100 ring-slate-100/30",
    ring: "ring-slate-100/40",
  },
};

export const PlayerHeader = ({
  username,
  mode,
  hiscores,
}: PlayerHeaderProps) => {
  const style = MODE_STYLES[mode];
  const overall = hiscores.skills[0];

  return (
    <header className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-zinc-900/80 p-4 shadow-lg sm:flex-row sm:items-center sm:p-5">
      <div className="flex min-w-0 items-center gap-4">
        {mode !== "regular" && (
          <div
            className={`grid size-12 shrink-0 place-items-center rounded-xl bg-black ring-2 sm:size-14 ${style.ring}`}
          >
            <Image
              src={`/icons/${mode}.png`}
              alt={`${style.label} icon`}
              width={28}
              height={28}
              className="[image-rendering:pixelated]"
            />
          </div>
        )}

        <div className="flex min-w-0 flex-col gap-1">
          <h2 className="truncate text-xl font-bold tracking-tight text-white sm:text-2xl">
            {username}
          </h2>
          <span
            className={`w-fit rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide ring-1 ${style.badge}`}
          >
            {style.label}
          </span>
        </div>
      </div>

      <dl className="flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-4 sm:ml-auto sm:flex-nowrap sm:border-0 sm:pt-0 sm:text-right">
        {[
          { label: "Total level", value: overall.level },
          { label: "Total XP", value: overall.xp },
          { label: "Rank", value: overall.rank },
        ].map(({ label, value }) => (
          <div key={label}>
            <dt className="text-xs uppercase tracking-wide text-zinc-400">
              {label}
            </dt>
            <dd className="text-lg font-semibold tabular-nums text-white sm:text-xl">
              {value.toLocaleString()}
            </dd>
          </div>
        ))}
      </dl>
    </header>
  );
};
