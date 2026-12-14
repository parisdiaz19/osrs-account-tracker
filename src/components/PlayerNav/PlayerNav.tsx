"use client";
import Link from "next/link";
import { useSelectedLayoutSegments } from "next/navigation";

// Paths are relative to /players/[name] and match the folders in src/app
const LINKS = [
  { path: "", label: "Skills/XP" },
  { path: "clues", label: "Clues" },
  { path: "activities", label: "Activities/PVM" },
  { path: "diaries", label: "Diaries" },
  { path: "quests", label: "Quests" },
  { path: "combat-achievements", label: "Combat Achievements" },
];

export const PlayerNav = ({ username }: { username: string }) => {
  const activePath = useSelectedLayoutSegments().join("/");
  const baseUrl = `/players/${encodeURIComponent(username)}`;

  return (
    <nav aria-label="Player stats" className="flex flex-wrap gap-1 sm:gap-2">
      {LINKS.map(({ path, label }) => {
        const isActive = path === activePath;

        return (
          <Link
            key={path}
            href={path ? `${baseUrl}/${path}` : baseUrl}
            aria-current={isActive ? "page" : undefined}
            scroll={false}
            className={`stone-frame px-3 py-2 font-display focus-visible:outline-2 focus-visible:outline-yellow sm:px-6 ${
              isActive
                ? "bg-stone-highlight text-white"
                : "bg-stone text-chat-stone hover:text-yellow"
            }`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
};
