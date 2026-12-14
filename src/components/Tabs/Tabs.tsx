"use client";
import {
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";

export type Tab = {
  id: string;
  label: string;
  content: ReactNode;
};

type TabsProps = { label: string; type?: "button" | "dropdown"; tabs: Tab[] };

export const Tabs = ({ label, type = "button", tabs }: TabsProps) => {
  const baseId = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const [activeId, setActiveId] = useState(tabs[0]?.id);
  // Fall back to the first tab if the active one is no longer in the list
  const active = tabs.find((tab) => tab.id === activeId) ?? tabs[0];

  if (!active) return null;

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const last = tabs.length - 1;
    const targets: Partial<Record<string, number>> = {
      ArrowLeft: index === 0 ? last : index - 1,
      ArrowRight: index === last ? 0 : index + 1,
      Home: 0,
      End: last,
    };
    const target = targets[event.key];

    if (target === undefined) return;

    event.preventDefault();
    setActiveId(tabs[target].id);
    buttons.current[target]?.focus();
  };

  if (type === "dropdown") {
    return (
      <div className="flex min-w-0 flex-col gap-3 self-start">
        <select
          aria-label={label}
          value={active.id}
          onChange={(event) => setActiveId(event.target.value)}
          className="stone-frame w-full max-w-sm cursor-pointer bg-stone px-3 py-2 font-display text-white focus-visible:outline-2 focus-visible:outline-yellow"
        >
          {tabs.map((tab) => (
            <option key={tab.id} value={tab.id} className="bg-stone text-white">
              {tab.label}
            </option>
          ))}
        </select>

        <div>{active.content}</div>
      </div>
    );
  }

  return (
    <div className="flex min-w-0 flex-col gap-3 self-start">
      <div role="tablist" aria-label={label} className="flex gap-1 sm:gap-2">
        {tabs.map((tab, index) => {
          const isActive = tab.id === active.id;

          return (
            <button
              key={tab.id}
              ref={(element) => {
                buttons.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${tab.id}`}
              aria-selected={isActive}
              aria-controls={`${baseId}-panel`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveId(tab.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={`stone-frame flex-1 cursor-pointer px-3 py-2 font-display focus-visible:outline-2 focus-visible:outline-yellow sm:flex-none sm:px-6 ${
                isActive
                  ? "bg-stone-highlight text-white"
                  : "bg-stone text-chat-stone hover:text-yellow"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${active.id}`}
        tabIndex={0}
        className="focus-visible:outline-2 focus-visible:outline-yellow"
      >
        {active.content}
      </div>
    </div>
  );
};
