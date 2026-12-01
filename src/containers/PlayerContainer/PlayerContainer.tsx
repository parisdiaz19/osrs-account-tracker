"use client";
import { useAppContext } from "@/app/context/AppContext/AppContext";
import { HiscoreTable, PlayerHeader } from "@/components";
import { ActivityCard } from "@/components/ActivityCard";
import { SkillCard } from "@/components/SkillCard";
import { isClue } from "@/lib/constants";

export const PlayerContainer = () => {
  const { hiscores, mode, username } = useAppContext();

  const rankedActivities = hiscores.activities.filter(
    (activity) => activity.score > 0 && !isClue(activity.name),
  );

  const clueActivities = hiscores.activities.filter(
    (activity) => activity.score > 0 && isClue(activity.name),
  );

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 sm:gap-8">
      <PlayerHeader username={username} mode={mode} hiscores={hiscores} />
      <HiscoreTable
        caption="Skills"
        columns={["Skill", "Rank", "Level", "XP", "Progress to Next Level"]}
      >
        {hiscores.skills.map((skill) => (
          <SkillCard key={skill.id} {...skill} />
        ))}
      </HiscoreTable>

      {clueActivities.length > 0 && (
        <HiscoreTable caption="Clues" columns={["Clue Tier", "Rank", "Score"]}>
          {clueActivities.map((activity) => (
            <ActivityCard key={activity.id} {...activity} />
          ))}
        </HiscoreTable>
      )}
      {rankedActivities.length > 0 && (
        <HiscoreTable
          caption="Activities"
          columns={["Activity", "Rank", "Score"]}
        >
          {rankedActivities.map((activity) => (
            <ActivityCard key={activity.id} {...activity} />
          ))}
        </HiscoreTable>
      )}
    </div>
  );
};
