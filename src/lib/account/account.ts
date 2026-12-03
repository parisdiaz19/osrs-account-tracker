import "server-only";
import { ACCOUNT_URL } from "./constants";

export type AccountResult =
  | { status: "found"; data: Account }
  | { status: "missing" }
  | { status: "unavailable" };

export interface Account {
  username: string;
  clan: {
    name: string;
    rank: number;
    title: string;
  } | null;
  quests: {
    completed: number;
    total: number;
    totalPoints: number;
    earnedPoints: number;
  };
}

export const getPlayerAccount = async (
  name: string,
): Promise<AccountResult> => {
  try {
    const res = await fetch(`${ACCOUNT_URL}/${encodeURIComponent(name)}`, {
      next: { revalidate: 600 },
      signal: AbortSignal.timeout(5000),
    });

    if (res.status === 404) return { status: "missing" };
    if (!res.ok) return { status: "unavailable" };

    const data = await res.json();

    return { status: "found", data };
  } catch (error) {
    if (error instanceof Error) {
      if (error.name === "TimeoutError") {
        console.error("Request timed out after 5 seconds");
      } else {
        console.error("Fetch failed:", error.message);
      }
    } else {
      console.error("An unexpected error occurred:", error);
    }

    return { status: "unavailable" };
  }
};
