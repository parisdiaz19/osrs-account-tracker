"use client";

import { useAppContext } from "@/app/context/AppContext/AppContext";
import { SkillCard } from "@/components/SkillCard";

export const PlayerContainer = () => {
  const { hiscores } = useAppContext();

  return (
    <table className="w-full border-collapse">
      <thead>
        <tr className="bg-stone text-gold">
          <th scope="col" className="p-3.5 text-left">
            Skill
          </th>
          <th scope="col" className="p-3.5 text-right">
            Level
          </th>
          <th scope="col" className="p-3.5 text-right">
            XP
          </th>
        </tr>
      </thead>
      <tbody>
        {hiscores.skills.map((skill) => (
          <SkillCard
            key={skill.id}
            name={skill.name}
            level={skill.level}
            xp={skill.xp}
          />
        ))}
      </tbody>
    </table>
  );
};
