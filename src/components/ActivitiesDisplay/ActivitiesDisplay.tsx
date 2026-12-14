"use client";
import { useAppContext } from "@/app/context";
import { ActivityCard } from "../ActivityCard";
import { HiscoreTable } from "../HiscoreTable";

export const ActivitiesDisplay = () => {
  const { activities } = useAppContext();

  if (activities.length === 0) return <p>No ranked activities yet.</p>;

  return (
    <HiscoreTable caption="Activities" columns={["Activity", "Rank", "Score"]}>
      {activities.map((activity) => (
        <ActivityCard key={activity.id} {...activity} />
      ))}
    </HiscoreTable>
  );
};
