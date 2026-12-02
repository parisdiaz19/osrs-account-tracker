import {
  formatStat,
  getLevelProgress,
  getXpToNextLevel,
} from "@/lib/constants";
import type { SkillCardProps } from "./SkillCard.types";
import { ProgressBar } from "../ProgressBar";

export const SkillCard = ({ name, rank, level, xp }: SkillCardProps) => {
  const iconSrc = `/icons/skills/${name.toLowerCase()}.png`;
  const xpToNextLevel = getXpToNextLevel(xp, level);
  const isMaxed = level >= 99;

  return (
    <li className="stone-frame flex flex-col gap-2 bg-panel p-3">
      <div className="flex items-center gap-2">
        <img
          src={iconSrc}
          alt=""
          width={24}
          height={24}
          className="size-6 shrink-0 object-contain [image-rendering:pixelated]"
        />
        <h3 className="truncate text-base">{name}</h3>
        <span className="ml-auto text-xl tabular-nums text-white">
          <span className="sr-only">Level </span>
          {level}
        </span>
      </div>

      <ProgressBar
        label={`${name} progress to next level`}
        progress={isMaxed ? 100 : getLevelProgress(xp, level)}
      />

      <dl className="grid grid-cols-[auto_1fr] gap-x-2 text-sm tabular-nums text-chat-stone">
        <dt>XP</dt>
        <dd className="text-right text-white">{formatStat(xp)}</dd>
        <dt>To next</dt>
        <dd className="text-right">
          {isMaxed ? "Maxed" : formatStat(xpToNextLevel ?? -1)}
        </dd>
        <dt>Rank</dt>
        <dd className="text-right">{formatStat(rank)}</dd>
      </dl>
    </li>
  );
};
