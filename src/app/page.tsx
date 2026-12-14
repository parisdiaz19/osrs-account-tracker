import { Suspense } from "react";
import { redirect } from "next/navigation";
import { NameInput } from "@/components";

type HomeProps = {
  searchParams: Promise<{ player?: string }>;
};

// The search form submits to /?player=name, so send it on to the player's page
const PlayerSearch = async ({ searchParams }: HomeProps) => {
  const { player } = await searchParams;
  const name = player?.trim();

  if (name) redirect(`/players/${encodeURIComponent(name)}`);

  return <NameInput />;
};

export default function Home({ searchParams }: HomeProps) {
  return (
    <main className="flex flex-col gap-8 p-4">
      <div className="flex flex-col gap-2 text-center">
        <picture className="self-center">
          <source
            srcSet="/gnome-rainbow.png"
            media="(prefers-reduced-motion: reduce)"
          />
          <img
            src="/gnome-rainbow.gif"
            alt=""
            width={368}
            height={224}
            className="h-auto max-w-full [image-rendering:pixelated]"
          />
        </picture>
        <h1 className="font-display text-2xl text-gold">
          Welcome to GnomeTracker, adventurer!
        </h1>
        <p className="text-chat-stone">
          Enter your username below to track your Old School RuneScape account.
        </p>
      </div>
      <Suspense fallback={<NameInput />}>
        <PlayerSearch searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
