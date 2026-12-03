import { AppProvider } from "@/app/context";
import { detectMode } from "@/lib";
import { after } from "next/server";
import { saveSnapshot } from "@/db/snapshot";
import { PlayerContainer } from "../PlayerContainer";
import { getPlayerAccount } from "@/lib/account";

type PlayerResultsProps = {
  player: string;
};

export const PlayerResults = async ({ player }: PlayerResultsProps) => {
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
    <AppProvider name={player} mode={mode} hiscores={hiscores}>
      <PlayerContainer account={account} />
    </AppProvider>
  );
};
