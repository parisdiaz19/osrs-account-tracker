"use client";
import { createContext, useContext, useMemo } from "react";
import { AppContextValue, AppProviderProps } from "./AppContext.types";

const AppContext = createContext<AppContextValue | null>(null);

import { groupHiscores } from "@/lib/highscores";

export const AppProvider = ({ player, children }: AppProviderProps) => {
  const value = useMemo(
    () => ({ ...player, ...groupHiscores(player.hiscores) }),
    [player],
  );

  return <AppContext value={value}>{children}</AppContext>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useAppContext must be used inside an AppProvider");
  }

  return context;
};
