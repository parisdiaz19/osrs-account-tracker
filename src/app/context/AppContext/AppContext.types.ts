import { DetectedAccount, groupHiscores } from "@/lib";
import {
  AccountResult,
  CombatAchievementsResult,
  QuestsResult,
} from "@/lib/account";
import { ReactNode } from "react";

export type PlayerData = DetectedAccount & {
  account: AccountResult;
  quests: Promise<QuestsResult>;
  combatAchievements: Promise<CombatAchievementsResult>;
};

export type AppContextValue = PlayerData & ReturnType<typeof groupHiscores>;

export type AppProviderProps = { player: PlayerData; children: ReactNode };
