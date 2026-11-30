import {
  formatStat,
  getLevelProgress,
  getXpToNextLevel,
} from "@/lib/constants";
import type { SkillCardProps } from "./SkillCard.types";
import { ProgressBar } from "../ProgressBar";
import { Spinner } from "../Spinner";

export const SkillCard = ({ name, rank, level, xp }: SkillCardProps) => {
  const iconSrc = `/icons/skills/${name.toLowerCase()}.png`;

  return (
    <tr className="border-b border-stone-highlight bg-panel">
      <td className="p-3.5">
        <span className="flex items-center gap-2">
          <img
            src={iconSrc}
            alt={`Skill icon for ${name.toLowerCase()}`}
            width={20}
            height={20}
            className="[image-rendering:pixelated]"
          />
          {name}
        </span>
      </td>
      <td className="p-3.5 text-right tabular-nums">{formatStat(rank)}</td>
      <td className="p-3.5 text-right tabular-nums">{level}</td>
      <td className="p-3.5 text-right tabular-nums">{formatStat(xp)}</td>
      <td className="p-3.5 text-right tabular-nums">
        <ProgressBar
          label={name}
          progress={getLevelProgress(xp, level)}
          tooltip={`${getXpToNextLevel(xp, level)?.toLocaleString()} xp remaining to Level ${level + 1} ${name}`}
        />
      </td>
    </tr>
  );
};
