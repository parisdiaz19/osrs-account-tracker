import { QuestDisplay } from "@/components/QuestDIsplay/QuestDisplay";
import { Suspense } from "react";

export default function QuestsPage() {
  return (
    <Suspense fallback={<p role="status">Loading quests…</p>}>
      <QuestDisplay />
    </Suspense>
  );
}
