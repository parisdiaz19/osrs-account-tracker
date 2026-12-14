"use client";
import { useAppContext } from "@/app/context";
import { ActivityCard } from "../ActivityCard";
import { HiscoreTable } from "../HiscoreTable";

export const CluesDisplay = () => {
  const { clues } = useAppContext();

  if (clues.length === 0) return <p>No ranked clues yet.</p>;

  return (
    <HiscoreTable caption="Clues" columns={["Clue Tier", "Rank", "Score"]}>
      {clues.map((clue) => (
        <ActivityCard key={clue.id} {...clue} />
      ))}
    </HiscoreTable>
  );
};
