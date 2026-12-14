import type { CombatTask } from "@/lib/account";

export const COMBAT_ACHIEVEMENT_TABS: {
  type: "all" | CombatTask["tierName"];
  label: string;
}[] = [
  { type: "all", label: "All Achievements" },
  { type: "Easy", label: "Easy" },
  { type: "Medium", label: "Medium" },
  { type: "Hard", label: "Hard" },
  { type: "Elite", label: "Elite" },
  { type: "Master", label: "Master" },
  { type: "Grandmaster", label: "Grandmaster" },
];
