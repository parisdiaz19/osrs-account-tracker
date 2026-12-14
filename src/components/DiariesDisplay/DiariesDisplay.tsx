"use client";
import { useAppContext } from "@/app/context";
import { ActivityCard } from "../ActivityCard";
import { HiscoreTable } from "../HiscoreTable";

export const DiariesDisplay = () => {
  const { account } = useAppContext();

  if (account.status === "missing")
    return <p>This player isn&apos;t on RuneProfile.</p>;
  if (account.status === "unavailable")
    return <p>Achievement diaries couldn&apos;t be loaded.</p>;

  return (
    <HiscoreTable
      caption="Achievement Diaries"
      columns={["Diary Name", "Achievements Completed", "Total Achievements"]}
    >
      {account.data.achievementDiaries?.map((diary) => (
        <ActivityCard
          key={diary.areaId}
          id={diary.areaId}
          name={diary.area}
          rank={diary.completed}
          score={diary.total}
        />
      ))}
    </HiscoreTable>
  );
};
