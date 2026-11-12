import { SkillCard } from "@/components";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main>Test</main>
      <SkillCard name="Paris" xp={100} level={99} />
    </div>
  );
}
