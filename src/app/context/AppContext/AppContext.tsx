"use client";
import { createContext, useContext, useMemo } from "react";
import { AppContextValue, AppProviderProps } from "./AppContext.types";

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider = ({
  username,
  mode,
  hiscores,
  children,
}: AppProviderProps) => {
  const value = useMemo(
    () => ({ username, mode, hiscores }),
    [username, mode, hiscores],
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
