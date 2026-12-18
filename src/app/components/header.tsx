"use client";

import { useTheme } from "@/hooks/useTheme";
import { usePathname } from "next/navigation";

function NavLink({ href, text }: { href: string; text: string }) {
  const path = usePathname();
  const isExternal = href.startsWith("http");
  const selected =
    href === "/" ? path === "/" : !isExternal && path.startsWith(href);

  const linkSizeClass =
    "whitespace-nowrap text-sm sm:text-base md:text-lg lg:text-xl";

  if (selected) {
    return (
      <span
        className={`${linkSizeClass} text-slate-700 underline underline-offset-4 dark:text-slate-100`}
      >
        {text}
      </span>
    );
  }
  return (
    <a
      className={`${linkSizeClass} text-blue-500 hover:text-blue-700 hover:underline`}
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
    >
      {text}
    </a>
  );
}

export function Header() {
  const [, toggleTheme] = useTheme();
  return (
    <header className="flex w-full flex-col items-start justify-start gap-2 bg-white px-5 py-4 text-slate-800 sm:px-[2.5rem] dark:bg-stone-800 dark:text-stone-200">
      <div className="flex items-center gap-3 sm:gap-[1.25rem]">
        <h1 className="text-base font-bold sm:text-lg md:text-xl">
          YiMing Han
        </h1>
        <button
          onClick={() => {
            toggleTheme();
          }}
          id="theme-toggle"
          aria-label="Toggle theme"
          className="-m-1.5 rounded p-1.5"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-[1.25rem] w-[1.25rem]"
          >
            <path
              fillRule="evenodd"
              d="M12 2a1 1 0 011 1v2a1 1 0 11-2 0V3a1 1 0 011-1zm5.657 3.343a1 1 0 011.414 0l1.414 1.414a1 1 0 11-1.414 1.414l-1.414-1.414a1 1 0 010-1.414zM21 11a1 1 0 110 2h-2a1 1 0 110-2h2zm-3.343 5.657a1 1 0 010 1.414l-1.414 1.414a1 1 0 11-1.414-1.414l1.414-1.414a1 1 0 011.414 0zM13 21a1 1 0 11-2 0v-2a1 1 0 112 0v2zm-5.657-3.343a1 1 0 01-1.414 0l-1.414-1.414a1 1 0 111.414-1.414l1.414 1.414a1 1 0 010 1.414zM3 13a1 1 0 110-2h2a1 1 0 110 2H3zm3.343-7.657a1 1 0 010 1.414L4.93 8.171a1 1 0 11-1.414-1.414L4.93 5.343a1 1 0 011.414 0zM12 6a6 6 0 100 12 6 6 0 000-12z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>
      <nav className="flex w-full flex-wrap items-center gap-x-4 gap-y-1.5 font-normal sm:gap-x-[2ch]">
        <NavLink href="/" text="About" />
        <NavLink href="/consulting" text="Consulting" />
        {/* <NavLink href="/readings" text="Readings" /> */}
        {/* <NavLink href="/collections" text="Collections" /> */}
        <NavLink href="/blog" text="Blog" />
        <NavLink href="https://github.com/yiminghan" text="Github" />
        <NavLink href="https://x.com/yimingdothan" text="Twitter" />
      </nav>
    </header>
  );
}
