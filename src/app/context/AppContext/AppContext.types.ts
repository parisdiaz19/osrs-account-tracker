import { Hiscores } from "@/lib";
import { ReactNode } from "react";

export type AppContextValue = {
  username: string;
  hiscores: Hiscores;
};

export type AppProviderProps = AppContextValue & {
  children: ReactNode;
};
