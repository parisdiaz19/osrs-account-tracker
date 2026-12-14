import { CombatAchievementsDisplay } from "@/components/CombatAchievements/CombatAchievements";
import { Suspense } from "react";

export default function CombatAchievementsPage() {
  return (
    <Suspense fallback={<p role="status">Loading combat achievements…</p>}>
      <CombatAchievementsDisplay />
    </Suspense>
  );
}
