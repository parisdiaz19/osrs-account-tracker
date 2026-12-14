import Link from "next/link";

// Icons are shown at 2x their real size so the pixels stay sharp
const NAV_LINKS = [
  {
    href: "/",
    label: "Home",
    icon: "bg-[url(/icons/gnome-child.png)] bg-[length:36px_64px]",
  },
  {
    href: "/resources",
    label: "Resources",
    icon: "bg-[url(/icons/book.png)] bg-[length:60px_54px]",
  },
];

export const SideNav = () => (
  <aside className="sticky top-0 h-screen w-22 shrink-0 bg-stone-shadow p-2">
    <nav aria-label="Main" className="flex flex-col gap-2">
      {NAV_LINKS.map(({ href, label, icon }) => (
        <Link
          key={href}
          href={href}
          title={label}
          className={`stone-frame size-18 rounded-xl bg-stone bg-center bg-no-repeat transition-colors [image-rendering:pixelated] hover:bg-stone-highlight focus-visible:outline-2 focus-visible:outline-yellow active:translate-y-px ${icon}`}
        >
          <span className="sr-only">{label}</span>
        </Link>
      ))}
    </nav>
  </aside>
);
