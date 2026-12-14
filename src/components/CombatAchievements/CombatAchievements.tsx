"use client";
import { useAppContext } from "@/app/context";
import { CombatTask } from "@/lib/account";
import { use, useState } from "react";
import { Tabs } from "../Tabs";
import { COMBAT_ACHIEVEMENT_TABS } from "./constants";

// Pixel-art plus that becomes a minus when the row is open
const ExpandIcon = ({ isExpanded }: { isExpanded: boolean }) => (
  <span
    aria-hidden="true"
    className="stone-frame grid size-5 shrink-0 place-items-center bg-stone-shadow text-yellow"
  >
    <svg
      viewBox="0 0 10 10"
      shapeRendering="crispEdges"
      className="size-2.5 fill-current"
    >
      <path d="M0 4h10v2H0z" />
      {!isExpanded && <path d="M4 0h2v10H4z" />}
    </svg>
  </span>
);

export const CombatAchievementsList = ({
  achievements,
}: {
  achievements: CombatTask[];
}) => {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const handleRevealAchievement = (id: number) => {
    // Toggle off if already selected, otherwise set to the clicked ID
    setSelectedId((prevId) => (prevId === id ? null : id));
  };

  return (
    <ul className="stone-frame stone-scrollbox flex max-h-98 w-full flex-col gap-1.5 bg-stone p-2.5 overflow-y-scroll">
      {achievements.map((achievement) => {
        const isSelected = achievement.index === selectedId;

        return (
          <li
            key={achievement.index}
            className="border-2 border-t-stone-highlight border-r-stone-shadow border-b-stone-shadow border-l-stone-highlight"
          >
            <button
              type="button"
              aria-expanded={isSelected}
              onClick={() => handleRevealAchievement(achievement.index)}
              className={`${achievement.completed ? "text-green" : undefined} group relative flex w-full cursor-pointer items-center gap-2.5 p-2.5 text-left hover:bg-stone-highlight focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-yellow`}
            >
              <ExpandIcon isExpanded={isSelected} />
              {achievement.name}
              <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center bg-stone-shadow px-2 text-sm opacity-0 group-hover:opacity-100">
                {achievement.completed ? "Completed" : "Not Completed"}
              </span>
            </button>
            {isSelected && (
              <div className="border-t-2 border-stone-shadow p-2.5">
                <p>Monster/Activity Name: {achievement.monster}</p>
                <p>Description: {achievement.description}</p>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
};

export const CombatAchievementsDisplay = () => {
  const { combatAchievements } = useAppContext();
  const result = use(combatAchievements);

  if (result.status === "missing")
    return <p>This player isn&apos;t on RuneProfile.</p>;
  if (result.status === "unavailable")
    return <p>Combat achievements couldn&apos;t be loaded.</p>;

  const tasks = result.data.data;

  const tabs = COMBAT_ACHIEVEMENT_TABS.map(({ type, label }) => ({
    id: type,
    label,
    content: (
      <CombatAchievementsList
        key={type}
        achievements={
          type === "all"
            ? tasks
            : tasks.filter((task) => task.tierName === type)
        }
      />
    ),
  }));

  return <Tabs type="dropdown" label="Combat achievement tier" tabs={tabs} />;
};
