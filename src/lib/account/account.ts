import "server-only";
import { ACCOUNT_URL } from "./constants";

// General Shape for API results with T as generic
export type ApiResult<T> =
  | { status: "found"; data: T }
  | { status: "missing" }
  | { status: "unavailable" };

// Define the results through these types below
export type AccountResult = ApiResult<Account>;
export type QuestsResult = ApiResult<Quest[]>;
export type CombatAchievementsResult = ApiResult<CombatTasks>;

export interface CombatAchievement {
  completed: number;
  id: number;
  name: string;
  total: number;
}

export interface CombatTask {
  index: number;
  tierId: number;
  tierName: "Easy" | "Medium" | "Hard" | "Elite" | "Master" | "Grandmaster";
  name: string;
  description: string;
  type:
    | "Kill Count"
    | "Mechanical"
    | "Perfection"
    | "Restriction"
    | "Speed"
    | "Stamina";
  monster: string;
  completed: boolean;
  exempt: boolean;
}

export interface CombatTasks {
  totalPoints: number;
  tierReached: string | null;
  data: CombatTask[];
}

export interface Quest {
  id: number;
  name: string;
  points: number;
  type: "free" | "members" | "mini";
  state: "not_started" | "in_progress" | "finished";
}

export interface Account {
  username: string;
  clan: {
    name: string;
    rank: number;
    title: string;
  } | null;
  achievementDiaries:
    | {
        areaId: number;
        area: string;
        completed: number;
        total: number;
      }[]
    | null;
  collectionLog: {
    obtained: number;
    total: number;
  } | null;
  combatAchievements: CombatAchievement[];
  quests: Quest[];
}

const fetchAccount = async <T>(
  name: string,
  path = "",
): Promise<ApiResult<T>> => {
  try {
    const res = await fetch(
      `${ACCOUNT_URL}/${encodeURIComponent(name)}${path}`,
      {
        next: { revalidate: 600 },
        signal: AbortSignal.timeout(5000),
      },
    );

    if (res.status === 404) return { status: "missing" };
    if (!res.ok) return { status: "unavailable" };

    return { status: "found", data: await res.json() };
  } catch (error) {
    console.error(
      `RuneProfile API request failed at (${path || "summary"}):`,
      error,
    );
    return { status: "unavailable" };
  }
};

export const getPlayerAccount = (name: string) => fetchAccount<Account>(name);

export const getPlayerQuests = async (name: string): Promise<QuestsResult> => {
  const res = await fetchAccount<{ data: Quest[] }>(name, "/quests");

  return res.status === "found"
    ? { status: "found", data: res.data.data }
    : res;
};

export const getPlayerCombatAchievements = (name: string) =>
  fetchAccount<CombatTasks>(name, "/combat-achievements/tasks");
