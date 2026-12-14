"use client";
import { useAppContext } from "@/app/context/AppContext/AppContext";
import {
  CharacterFrame,
  ErrorBoundary,
  PlayerHeader,
  PlayerNav,
} from "@/components";
import dynamic from "next/dynamic";
import type { ReactNode } from "react";

export interface PlayerContainerProps {
  children: ReactNode;
}

const CharacterViewer = dynamic(
  () =>
    import("@/components/CharacterViewer/CharacterViewer").then(
      (mod) => mod.CharacterViewer,
    ),
  {
    ssr: false,
    loading: () => (
      <CharacterFrame>
        <p role="status">Loading character…</p>
      </CharacterFrame>
    ),
  },
);

export const PlayerContainer = ({ children }: PlayerContainerProps) => {
  const { hiscores, mode, name, account } = useAppContext();
  const modelUrl = `/api/players/${encodeURIComponent(name)}/model`;

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
      <PlayerHeader
        account={account}
        username={name}
        mode={mode}
        hiscores={hiscores}
      />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[20rem_minmax(0,1fr)]">
        <aside
          aria-label="Character"
          className="min-w-0 lg:sticky lg:top-4 lg:self-start"
        >
          <ErrorBoundary
            key={modelUrl}
            fallback={
              <CharacterFrame>
                <p className="px-4">No character model available</p>
              </CharacterFrame>
            }
          >
            <CharacterViewer modelUrl={modelUrl} username={name} />
          </ErrorBoundary>
        </aside>
        <div className="flex min-w-0 flex-col gap-3 self-start">
          <PlayerNav username={name} />
          {children}
        </div>
      </div>
    </div>
  );
};
