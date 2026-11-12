const IRONMAN_URL =
  "https://secure.runescape.com/m=hiscore_oldschool_ironman/index_lite.json";

export type Skill = {
  id: number;
  name: string;
  rank: number;
  level: number;
  xp: number;
};

export type Activity = {
  id: number;
  name: string;
  rank: number;
  score: number;
};

export type Hiscores = {
  skills: Skill[];
  activities: Activity[];
};

const fetchJson = async <Data>(
  url: string,
  options?: RequestInit,
): Promise<Data> => {
  const res = await fetch(url, options);

  if (!res.ok) {
    throw new Error(`Request to ${url} failed with status ${res.status}`);
  }

  return res.json() as Promise<Data>;
};

export const getHiscores = (username: string): Promise<Hiscores> => {
  const url = `${IRONMAN_URL}?player=${encodeURIComponent(username)}`;

  // Cache for 5 minutes so page reloads don't hit Jagex every time.
  return fetchJson<Hiscores>(url, { next: { revalidate: 300 } });
};
