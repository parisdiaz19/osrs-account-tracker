import { Suspense } from "react";
import { NameInput, Spinner } from "@/components";
import { PlayerResults } from "@/containers";

export default function PlayerLayout({
  children,
  params,
}: LayoutProps<"/players/[name]">) {
  // Names arrive URL-encoded, e.g. "iron%20man"
  const player = params.then(({ name }) => decodeURIComponent(name));

  return (
    <main className="flex flex-col gap-8 p-4">
      <Suspense fallback={<NameInput />}>
        {player.then((name) => (
          <NameInput defaultValue={name} />
        ))}
      </Suspense>

      <Suspense
        fallback={
          <div className="flex justify-center">
            <Spinner />
          </div>
        }
      >
        {player.then((name) => (
          <PlayerResults player={name}>{children}</PlayerResults>
        ))}
      </Suspense>
    </main>
  );
}
