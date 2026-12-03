"use client";
import { useAppContext } from "@/app/context/AppContext/AppContext";
import {
  CharacterFrame,
  ErrorBoundary,
  HiscoreTable,
  PlayerHeader,
  Tabs,
  type Tab,
} from "@/components";
import { ActivityCard } from "@/components/ActivityCard";
import { SkillCard } from "@/components/SkillCard";
import { AccountResult } from "@/lib/account";
import { isClue } from "@/lib/constants";
import dynamic from "next/dynamic";

export interface PlayerContainerProps {
  account: AccountResult;
}

const CharacterViewer = dynamic(
  () =>
    import("@/components/CharacterViewer/CharacterViewer").then(
      (mod) => mod.CharacterViewer,
    ),
  {
    ssr: false,
    loading: () => (
      <CharacterFrame>
        <p role="status">Loading character…</p>
      </CharacterFrame>
    ),
  },
);

export const PlayerContainer = ({ account }: PlayerContainerProps) => {
  const { hiscores, mode, name } = useAppContext();
  const modelUrl = `/api/players/${encodeURIComponent(name)}/model`;

  // "Overall" is already shown in the header
  const skills = hiscores.skills.filter((skill) => skill.name !== "Overall");
  const ranked = hiscores.activities.filter((activity) => activity.score > 0);
  const clues = ranked.filter((activity) => isClue(activity.name));
  const activities = ranked.filter((activity) => !isClue(activity.name));

  const tabs: Tab[] = [
    {
      id: "skills",
      label: "Skills",
      content: (
        <ul className="grid grid-cols-2 gap-2 md:grid-cols-3">
          {skills.map((skill) => (
            <SkillCard key={skill.id} {...skill} />
          ))}
        </ul>
      ),
    },
  ];

  if (clues.length > 0) {
    tabs.push({
      id: "clues",
      label: "Clues",
      content: (
        <HiscoreTable caption="Clues" columns={["Clue Tier", "Rank", "Score"]}>
          {clues.map((activity) => (
            <ActivityCard key={activity.id} {...activity} />
          ))}
        </HiscoreTable>
      ),
    });
  }

  if (activities.length > 0) {
    tabs.push({
      id: "activities",
      label: "Activities",
      content: (
        <HiscoreTable
          caption="Activities"
          columns={["Activity", "Rank", "Score"]}
        >
          {activities.map((activity) => (
            <ActivityCard key={activity.id} {...activity} />
          ))}
        </HiscoreTable>
      ),
    });
  }

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
      <PlayerHeader
        account={account}
        username={name}
        mode={mode}
        hiscores={hiscores}
      />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[20rem_minmax(0,1fr)]">
        <aside
          aria-label="Character"
          className="min-w-0 lg:sticky lg:top-4 lg:self-start"
        >
          <ErrorBoundary
            key={modelUrl}
            fallback={
              <CharacterFrame>
                <p className="px-4">No character model available</p>
              </CharacterFrame>
            }
          >
            <CharacterViewer modelUrl={modelUrl} username={name} />
          </ErrorBoundary>
        </aside>
        <Tabs label="Player stats" tabs={tabs} />
      </div>
    </div>
  );
};
