"use client";
import { useAppContext } from "@/app/context";
import { SkillCard } from "../SkillCard";

export const SkillsDisplay = () => {
  const { skills } = useAppContext();

  return (
    <ul className="grid grid-cols-2 gap-2 md:grid-cols-3">
      {skills.map((skill) => (
        <SkillCard key={skill.id} {...skill} />
      ))}
    </ul>
  );
};
