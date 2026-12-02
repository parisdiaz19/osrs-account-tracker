import { formatStat, getBossIconSrc, getClueIconSrc, isClue } from "@/lib/constants";
import type { ActivityCardProps } from "./ActivityCard.types";

export const ActivityCard = ({ name, rank, score }: ActivityCardProps) => {
  const isClueActivity = isClue(name);
  const iconSrc = isClueActivity ? getClueIconSrc(name) : getBossIconSrc(name);

  return (
    <tr className="border-t border-stone bg-panel">
      <td className="px-3 py-2">
        <span className="flex items-center gap-2">
          {iconSrc && (
            <img
              src={iconSrc}
              alt=""
              width={20}
              height={20}
              // Some activities have no icon file
              onError={(event) => {
                event.currentTarget.style.visibility = "hidden";
              }}
              className={`size-5 shrink-0 object-contain ${isClueActivity ? "[image-rendering:pixelated]" : ""}`}
            />
          )}
          {name}
        </span>
      </td>
      <td className="px-3 py-2 text-right tabular-nums text-chat-stone">{formatStat(rank)}</td>
      <td className="px-3 py-2 text-right tabular-nums text-white">{formatStat(score)}</td>
    </tr>
  );
};
