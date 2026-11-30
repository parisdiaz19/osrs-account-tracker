export const BASE_URL = "https://secure.runescape.com";

export const MODES = [
  { value: "regular", label: "Regular", path: "hiscore_oldschool" },
  { value: "ironman", label: "Ironman", path: "hiscore_oldschool_ironman" },
  {
    value: "hardcore",
    label: "Hardcore Ironman",
    path: "hiscore_oldschool_hardcore_ironman",
  },
  {
    value: "ultimate",
    label: "Ultimate Ironman",
    path: "hiscore_oldschool_ultimate",
  },
] as const;

export type Mode = (typeof MODES)[number]["value"];

const MAX_LEVEL = 99;

const XP_TABLE = (() => {
  const table = [0, 0];
  let points = 0;

  for (let level = 1; level < MAX_LEVEL; level++) {
    points += Math.floor(level + 300 * 2 ** (level / 7));
    table.push(Math.floor(points / 4));
  }

  return table;
})();

export const formatStat = (value: number) =>
  value < 0 ? "—" : value.toLocaleString();

export const getXpToNextLevel = (xp: number, level: number): number | null => {
  if (xp < 0 || level >= MAX_LEVEL) return null;

  return XP_TABLE[level + 1] - xp;
};

export const getLevelProgress = (xp: number, level: number): number | null => {
  if (xp < 0 || level >= MAX_LEVEL) return null;

  const currentLevelXp = XP_TABLE[level];
  const nextLevelXp = XP_TABLE[level + 1];
  const progress =
    ((xp - currentLevelXp) / (nextLevelXp - currentLevelXp)) * 100;

  return Math.min(Math.max(progress, 0), 100);
};

// Must match toSlug in src/scripts/download-boss-icons.mjs
export const toSlug = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const isClue = (name: string) => name.startsWith("Clue Scrolls");

export const getBossIconSrc = (name: string) =>
  `/icons/bosses/${toSlug(name)}.png`;

export const getClueIconSrc = (name: string) => {
  if (name === "Clue Scrolls (all)") {
    return "/icons/clues/beginner.png";
  }

  const tier = name.match(/\((\w+)\)/)?.[1]?.toLowerCase();

  return tier ? `/icons/clues/${tier}.png` : null;
};
