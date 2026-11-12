"use client";

import { useAppContext } from "@/app/context/AppContext/AppContext";
import { ActivityCard } from "@/components/ActivityCard";
import { SkillCard } from "@/components/SkillCard";

export const PlayerContainer = () => {
  const { hiscores } = useAppContext();
  const rankedActivities = hiscores.activities.filter(
    (activity) => activity.score > 0,
  );

  return (
    <div className="flex justify-center flex-col gap-8">
      <table className="w-3xl m-auto border-collapse">
        <caption className="p-3.5 text-left font-display text-gold">
          Skills
        </caption>
        <thead>
          <tr className="bg-stone text-gold">
            <th scope="col" className="p-3.5 text-left">
              Skill
            </th>
            <th scope="col" className="p-3.5 text-right">
              Rank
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
            <SkillCard key={skill.id} {...skill} />
          ))}
        </tbody>
      </table>
      <table className="w-3xl m-auto border-collapse">
        <caption className="p-3.5 text-left font-display text-gold">
          Activities
        </caption>
        <thead>
          <tr className="bg-stone text-gold">
            <th scope="col" className="p-3.5 text-left">
              Activity
            </th>
            <th scope="col" className="p-3.5 text-right">
              Rank
            </th>
            <th scope="col" className="p-3.5 text-right">
              Score
            </th>
          </tr>
        </thead>
        <tbody>
          {rankedActivities.map((activity) => (
            <ActivityCard key={activity.id} {...activity} />
          ))}
        </tbody>
      </table>
    </div>
  );
};
