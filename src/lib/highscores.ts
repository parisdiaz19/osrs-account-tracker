import { BASE_URL, isClue, Mode, MODES } from "./constants";
import { Hiscores } from "./types/highscores.types";

export const isMode = (value: unknown): value is Mode =>
  MODES.some((mode) => mode.value === value);

export const fetchJson = async <Data>(
  url: string,
  options?: RequestInit,
): Promise<Data> => {
  const res = await fetch(url, options);

  if (!res.ok) {
    throw new Error(`Request to ${url} failed with status ${res.status}`);
  }

  return res.json() as Promise<Data>;
};

export const getHiscores = (
  username: string,
  mode: Mode = "regular",
): Promise<Hiscores> => {
  const { path } = MODES.find((m) => m.value === mode) ?? MODES[0];
  const url = `${BASE_URL}/m=${path}/index_lite.json?player=${encodeURIComponent(username)}`;

  // Cache for 5 minutes so page reloads don't hit Jagex every time.
  return fetchJson<Hiscores>(url, { next: { revalidate: 300 } });
};

export const groupHiscores = ({ skills, activities }: Hiscores) => {
  const ranked = activities.filter((activity) => activity.score > 0);

  return {
    skills: skills.filter((skill) => skill.name !== "Overall"),
    clues: ranked.filter((activity) => isClue(activity.name)),
    activities: ranked.filter((activity) => !isClue(activity.name)),
  };
};

// Most specific first. Use whatever your Mode values are actually called
const IRON_PRIORITY: Mode[] = ["hardcore", "ultimate", "ironman"];

// Adjust to match your Hiscores type
const getOverallXp = (hiscores: Hiscores) => hiscores.skills[0].xp;

export type DetectedAccount = { name: string; mode: Mode; hiscores: Hiscores };

export const detectMode = async (
  username: string,
): Promise<DetectedAccount | null> => {
  // 1. Regular board = the real, current XP. Not there means the player doesn't exist
  const regular = await getHiscores(username, "regular").catch(() => null);
  if (!regular) return null;

  // 2. Check all iron boards at once. A 404 becomes "rejected" instead of crashing
  const ironResults = await Promise.allSettled(
    IRON_PRIORITY.map((mode) => getHiscores(username, mode)),
  );

  // 3. First iron board whose XP matches regular is the current mode
  for (let i = 0; i < IRON_PRIORITY.length; i++) {
    const result = ironResults[i];

    if (
      result.status === "fulfilled" &&
      getOverallXp(result.value) === getOverallXp(regular)
    ) {
      return { name: username, mode: IRON_PRIORITY[i], hiscores: regular };
    }
  }

  // 4. No match → regular account (or a de-ironed one)
  return { name: username, mode: "regular", hiscores: regular };
};
