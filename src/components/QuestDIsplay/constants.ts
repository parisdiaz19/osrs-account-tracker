import { Quest } from "@/lib/account";

export const QUEST_TABS: {
  type: "all" | "state" | Quest["type"];
  label: string;
}[] = [
  { type: "all", label: "All Quests" },
  { type: "free", label: "Free Quests" },
  { type: "members", label: "Members Quests" },
  { type: "mini", label: "Miniquests" },
];


export const STATE_STYLES: Record<Quest["state"], string> = {
  not_started: "text-red",
  in_progress: "text-yellow",
  finished: "text-green",
};
