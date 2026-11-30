import { Suspense } from "react";
import { NameInput, Spinner } from "@/components";
import { PlayerResults } from "@/containers";
import { isMode } from "@/lib";

type HomeProps = {
  searchParams: Promise<{ player?: string; mode?: string }>;
};

export default async function Home({ searchParams }: HomeProps) {
  const { player, mode: modeParam } = await searchParams;
  const mode = isMode(modeParam) ? modeParam : "regular";

  return (
    <main className="flex flex-col gap-6 p-4">
      <div className="flex flex-col justify-center items-center">
        <h1>Welcome to the OSRS Player Tracker</h1>
        <p>Enter your username below to get started!</p>
      </div>
      <NameInput defaultValue={player} defaultMode={mode} />

      {player && (
        <Suspense
          key={`${player}-${mode}`}
          fallback={
            <div className="flex justify-center">
              <Spinner />
            </div>
          }
        >
          <PlayerResults player={player} mode={mode} />
        </Suspense>
      )}
    </main>
  );
}