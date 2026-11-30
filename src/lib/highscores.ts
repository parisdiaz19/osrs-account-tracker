import { BASE_URL, Mode, MODES } from "./constants";
import { Hiscores } from "./types/highscores.types";

export const isMode = (value: unknown): value is Mode =>
  MODES.some((mode) => mode.value === value);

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

export const getHiscores = (
  username: string,
  mode: Mode = "regular",
): Promise<Hiscores> => {
  const { path } = MODES.find((m) => m.value === mode) ?? MODES[0];
  const url = `${BASE_URL}/m=${path}/index_lite.json?player=${encodeURIComponent(username)}`;

  // Cache for 5 minutes so page reloads don't hit Jagex every time.
  return fetchJson<Hiscores>(url, { next: { revalidate: 300 } });
};
