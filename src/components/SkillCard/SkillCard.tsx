import { SkillCardProps } from "./SkillCard.types";

export const SkillCard = ({ name, level, xp }: SkillCardProps) => {
  return (
    <div className="p-3.5 border rounded-md border-stone-highlight bg-panel">
      <p>{name}</p>
      <p>{level}</p>
      <p>{xp}</p>
    </div>
  );
};

export default SkillCard;
