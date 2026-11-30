import { formatStat, getBossIconSrc, getClueIconSrc, isClue } from "@/lib/constants";
import type { ActivityCardProps } from "./ActivityCard.types";

export const ActivityCard = ({ name, rank, score }: ActivityCardProps) => {
  const isClueActivity = isClue(name);
  const iconSrc = isClueActivity ? getClueIconSrc(name) : getBossIconSrc(name);

  return (
    <tr className="border-b border-stone-highlight bg-panel">
      <td className="p-3.5">
        <span className="flex items-center gap-2">
          {iconSrc && (
            <img
              src={iconSrc}
              alt=""
              width={20}
              height={20}
              className={
                isClueActivity ? "[image-rendering:pixelated]" : undefined
              }
            />
          )}
          {name}
        </span>
      </td>
      <td className="p-3.5 text-right tabular-nums">{formatStat(rank)}</td>
      <td className="p-3.5 text-right tabular-nums">{formatStat(score)}</td>
    </tr>
  );
};
