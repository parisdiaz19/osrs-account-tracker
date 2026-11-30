import { AppProvider } from "@/app/context";
import { getHiscores } from "@/lib";
import { after } from "next/server";
import { getGains, saveSnapshot } from "@/db/snapshot";
import { PlayerContainer } from "../PlayerContainer";
import { Mode } from "@/lib/constants";

type PlayerResultsProps = {
  player: string;
  mode: Mode;
};

export const PlayerResults = async ({ player, mode }: PlayerResultsProps) => {
  const hiscores = await getHiscores(player, mode).catch(() => null);

  if (!hiscores) {
    return <p className="m-auto">No hiscores found for {player}.</p>;
  }

  after(() =>
    saveSnapshot(player, mode, hiscores).catch((error) =>
      console.error("Failed to save snapshot", error),
    ),
  );

  return (
    <AppProvider username={player} hiscores={hiscores}>
      <PlayerContainer />
    </AppProvider>
  );
};
