import { DetectedAccount } from "@/lib";
import { ReactNode } from "react";

export type AppContextValue = DetectedAccount & {
  username: string;
};

export type AppProviderProps = AppContextValue & {
  children: ReactNode;
};
