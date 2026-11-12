import type { SkillCardProps } from "./SkillCard.types";

export const SkillCard = ({ name, rank, level, xp }: SkillCardProps) => {
  return (
    <tr className="border-b border-stone-highlight bg-panel">
      <td className="p-3.5">{name}</td>
      <td className="p-3.5 text-right tabular-nums">{rank.toLocaleString()}</td>
      <td className="p-3.5 text-right tabular-nums">{level}</td>
      <td className="p-3.5 text-right tabular-nums">{xp.toLocaleString()}</td>
    </tr>
  );
};
