import { NameInput } from "@/components/NameInput";
import { PlayerContainer } from "@/containers";
import { AppProvider } from "./context/AppContext/AppContext";
import { getHiscores } from "@/lib";

type HomeProps = {
  searchParams: Promise<{ player?: string }>;
};

export default async function Home({ searchParams }: HomeProps) {
  const { player } = await searchParams;
  const hiscores = player ? await getHiscores(player).catch(() => null) : null;

  return (
    <main className="flex flex-col gap-6 p-4">
      <div className="flex flex-col justify-center items-center">
        <h1>Welcome to the OSRS Player Tracker</h1>
        <p>Enter your username below to get started!</p>
      </div>
      <NameInput defaultValue={player} />
      {player && !hiscores && (
        <p className="text-danger">No hiscores found for {player}.</p>
      )}

      {player && hiscores && (
        <AppProvider username={player} hiscores={hiscores}>
          <PlayerContainer />
        </AppProvider>
      )}
    </main>
  );
}
