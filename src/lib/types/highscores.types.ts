import { Account, AccountResult } from "../account";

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
  account: Account;
};
