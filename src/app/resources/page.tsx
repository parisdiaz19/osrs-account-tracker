import { RESOURCES } from "@/lib/resources";

export const ResourcesPage = () => {
  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-3 justify-center">
      <h2 className="px-1 font-display text-gold">Ironman Resources</h2>

      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {RESOURCES.map(({ title, author, description, url }) => (
          <li key={url}>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="stone-frame group flex h-full items-center gap-4 bg-stone p-4 transition-colors hover:bg-panel focus-visible:outline-2 focus-visible:outline-yellow"
            >
              <div className="flex min-w-0 flex-col gap-1">
                <span className="font-semibold text-white group-hover:text-yellow">
                  {title}
                </span>
                <span className="text-sm text-chat-stone">{description}</span>
                <span className="text-xs uppercase tracking-wide text-chat-stone">
                  Created by {author}
                </span>
              </div>

              <span
                aria-hidden
                className="ml-auto shrink-0 text-xl text-chat-stone transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-yellow"
              >
                ↗
              </span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default ResourcesPage;
