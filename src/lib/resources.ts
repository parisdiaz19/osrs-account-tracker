export type Resource = {
  title: string;
  author: string;
  description: string;
  url: string;
};

export const RESOURCES: Resource[] = [
  {
    title: "Interactive Ironman Progression Chart",
    author: "Ladlor",
    description:
      "A community-standard route through ironman gear and unlocks, from early game to endgame.",
    url: "https://www.ladlorchart.com/",
  },
  {
    title: "ZeroUltra's Interactive Ironman PvM Exploration Chart",
    author: "ZeroUltra/Ladlor",
    description:
      "A more casual-friendly alternative to the ironman progression route. Built off of Ladlor's chart",
    url: "https://zeroultraosrs.github.io/ExplorationGearProg/",
  },
];
