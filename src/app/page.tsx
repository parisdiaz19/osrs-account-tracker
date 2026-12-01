import { Suspense } from "react";
import { NameInput, Resources, Spinner } from "@/components";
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
      <div className="relative flex flex-col items-center gap-3 pt-12 pb-2 text-center">
        <div
          aria-hidden
          className="pointer-events-none absolute top-6 h-32 w-72 rounded-full bg-amber-500/20 blur-3xl"
        />

        <h1 className="relative bg-linear-to-b from-amber-200 via-amber-400 to-amber-600 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl">
          OSRS Player Tracker
        </h1>

        <p className="relative max-w-md text-zinc-400">
          Enter a username to look up stats. Account type is detected
          automatically.
        </p>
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
          <PlayerResults player={player} />
        </Suspense>
      )}

      <Resources />
    </main>
  );
}
