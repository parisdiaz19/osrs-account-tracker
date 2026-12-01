import { RESOURCES } from "@/lib/resources";

export const Resources = () => (
  <section className="mx-auto flex w-full max-w-3xl flex-col gap-3">
    <h2 className="px-1 font-display text-gold">Ironman Resources</h2>

    <ul className="flex flex-col gap-3">
      {RESOURCES.map(({ title, author, description, url }) => (
        <li key={url}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-zinc-900/80 p-4 shadow-lg transition hover:border-amber-500/40 hover:bg-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/40 sm:p-5"
          >
            <div className="flex min-w-0 flex-col gap-1">
              <span className="font-semibold text-white group-hover:text-amber-300">
                {title}
              </span>
              <span className="text-sm text-zinc-400">{description}</span>
              <span className="text-xs uppercase tracking-wide text-zinc-500">
                Created by {author}
              </span>
            </div>

            <span
              aria-hidden
              className="ml-auto shrink-0 text-xl text-zinc-500 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-300"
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
