import { AppProvider } from "@/app/context";
import { detectMode } from "@/lib";
import { after, connection } from "next/server";
import type { ReactNode } from "react";
import { saveSnapshot } from "@/db/snapshot";
import { PlayerContainer } from "../PlayerContainer";
import {
  getPlayerAccount,
  getPlayerCombatAchievements,
  getPlayerQuests,
} from "@/lib/account";

type PlayerResultsProps = {
  player: string;
  children: ReactNode;
};

export const PlayerResults = async ({
  player,
  children,
}: PlayerResultsProps) => {
  // Wait for a real visit, so prerendering never saves a snapshot
  await connection();

  const quests = getPlayerQuests(player);
  const combatAchievements = getPlayerCombatAchievements(player);

  const [result, account] = await Promise.all([
    detectMode(player),
    getPlayerAccount(player),
  ]);

  // Check if result is invalid or not existing
  if (!result) {
    return <p className="m-auto">No hiscores found for {player}.</p>;
  }

  // Destructure mode and hiscores from the result
  const { mode, hiscores } = result;

  after(() =>
    saveSnapshot(player, mode, hiscores).catch((error) =>
      console.error("Failed to save snapshot", error),
    ),
  );

  return (
    <AppProvider player={{ ...result, account, quests, combatAchievements }}>
      <PlayerContainer>{children}</PlayerContainer>
    </AppProvider>
  );
};
