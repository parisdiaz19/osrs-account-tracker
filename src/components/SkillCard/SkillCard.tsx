import type { SkillCardProps } from "./SkillCard.types";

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
      <td className="p-3.5 text-right tabular-nums">{rank.toLocaleString()}</td>
      <td className="p-3.5 text-right tabular-nums">{level}</td>
      <td className="p-3.5 text-right tabular-nums">{xp.toLocaleString()}</td>
    </tr>
  );
};
