"use client";
import { use } from "react";
import { useAppContext } from "@/app/context";
import { Tabs } from "@/components/Tabs/Tabs";
import type { Quest } from "@/lib/account";
import { STATE_STYLES, QUEST_TABS } from "./constants";

const QuestList = ({ quests }: { quests: Quest[] }) => {
  const completedQuests = quests.filter(
    (quest) => quest.state === "finished",
  ).length;
  const inProgressQuests = quests.filter(
    (quest) => quest.state === "in_progress",
  ).length;

  const questsNotStarted = quests.filter(
    (quest) => quest.state === "not_started",
  ).length;

  return (
    <div>
      <h4>
        Completed Quests: {completedQuests} / {quests.length}
      </h4>
      <p>
        Quests in Progress: {inProgressQuests} / {quests.length}
      </p>
      <p>
        Quests Not Started: {questsNotStarted} / {quests.length}
      </p>
      <ul className="stone-frame stone-scrollbox max-h-98 w-full max-w-sm bg-stone p-2.5 overflow-y-scroll">
        {quests.map((quest) => (
          <li
            key={quest.id}
            className={`group cursor-pointer relative hover:bg-stone-highlight ${STATE_STYLES[quest.state]}`}
          >
            {quest.name}
            <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center bg-stone-shadow px-2 text-sm opacity-0 group-hover:opacity-100">
              {quest.state === "finished"
                ? "Finished"
                : quest.state === "in_progress"
                  ? "In Progress"
                  : "Not Started"}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export const QuestDisplay = () => {
  const { quests } = useAppContext();
  const result = use(quests);

  if (result.status === "missing")
    return <p>This player isn&apos;t on RuneProfile.</p>;
  if (result.status === "unavailable")
    return <p>Quests couldn&apos;t be loaded.</p>;

  const tabs = QUEST_TABS.map(({ type, label }) => ({
    id: type,
    label,
    content: (
      <QuestList
        key={type}
        quests={
          type === "all"
            ? result.data
            : result.data.filter((quest) => quest.type === type)
        }
      />
    ),
  }));

  return <Tabs type="dropdown" label="Quest types" tabs={tabs} />;
};
