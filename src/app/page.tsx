import { Suspense } from "react";
import { NameInput, Resources, Spinner } from "@/components";
import { PlayerResults } from "@/containers";

type HomeProps = {
  searchParams: Promise<{ player?: string }>;
};

const PlayerSection = async ({ searchParams }: HomeProps) => {
  const { player } = await searchParams;

  return (
    <>
      <NameInput defaultValue={player} />

      {player && (
        <Suspense
          key={player}
          fallback={
            <div className="flex justify-center">
              <Spinner />
            </div>
          }
        >
          <PlayerResults player={player} />
        </Suspense>
      )}
    </>
  );
};

export default function Home({ searchParams }: HomeProps) {
  return (
    <main className="flex flex-col gap-8 p-4">
      {/* your hero/header block stays here, unchanged */}

      <Suspense fallback={<NameInput />}>
        <PlayerSection searchParams={searchParams} />
      </Suspense>

      <Resources />
    </main>
  );
}
