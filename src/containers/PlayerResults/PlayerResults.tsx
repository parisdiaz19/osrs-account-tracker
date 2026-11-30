import { AppProvider } from "@/app/context";
import { getHiscores } from "@/lib";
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

  return (
    <AppProvider username={player} hiscores={hiscores}>
      <PlayerContainer />
    </AppProvider>
  );
};
