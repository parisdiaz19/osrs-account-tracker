import type { ReactNode } from "react";

type CharacterFrameProps = { children: ReactNode };

export const CharacterFrame = ({ children }: CharacterFrameProps) => (
  <div className="stone-frame grid h-72 w-full grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)] place-items-center bg-[radial-gradient(circle_at_50%_40%,var(--color-stone-highlight),var(--color-stone)_60%,var(--color-stone-shadow))] text-center text-white sm:h-96 lg:h-[28rem]">
    {children}
  </div>
);
