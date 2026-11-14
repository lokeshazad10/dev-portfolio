import { useState } from "react";
import { ArrowUpRight, Menu, MoonStar, SunMedium, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

const NAV_ITEMS = [
  { label: "About", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Education", to: "/education" },
  { label: "Contact", to: "/contact" },
];

export default function SiteHeader({ isDarkMode, onToggleTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6">
      <nav className="relative mx-auto flex max-w-6xl items-center justify-between rounded-full border border-(--color-border) bg-(--color-surface) px-4 py-3 shadow-(--shadow-floating) backdrop-blur-2xl sm:px-5">
        <Link
          to="/"
          className="flex items-center gap-3"
          aria-label="Lokesh Azad, home"
        >
          <span className="grid h-9 w-9 place-items-center rounded-full bg-(--color-accent) font-display text-sm font-bold text-(--color-page)">
            LA
          </span>
          <span className="hidden text-sm font-semibold tracking-tight sm:block">
            Lokesh Azad
            <span className="ml-2 font-normal text-(--color-text-muted)">
              / Developer
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 text-sm text-(--color-text-secondary) md:flex">
          {NAV_ITEMS.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `transition-colors hover:text-(--color-text-primary) ${
                  isActive ? "text-(--color-text-accent)" : ""
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-(--color-success-border) bg-(--color-success-surface) px-3 py-2 text-[11px] font-medium text-(--color-success) sm:flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-(--color-success) opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-(--color-success)" />
            </span>
            Available for work
          </div>
          <button
            type="button"
            onClick={() => setIsMenuOpen((previous) => !previous)}
            aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={isMenuOpen}
            className="grid h-9 w-9 place-items-center rounded-full border border-(--color-border) bg-(--color-surface-control) text-(--color-text-primary) transition hover:bg-(--color-surface-control-hover) md:hidden"
          >
            {isMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${isDarkMode ? "light" : "dark"} mode`}
            className="grid h-9 w-9 place-items-center rounded-full border border-(--color-border) bg-(--color-surface-control) text-(--color-warning) transition hover:bg-(--color-surface-control-hover)"
          >
            {isDarkMode ? (
              <SunMedium className="h-4 w-4" />
            ) : (
              <MoonStar className="h-4 w-4" />
            )}
          </button>
        </div>
        {isMenuOpen && (
          <div className="absolute inset-x-0 top-full mt-3 rounded-2xl border border-(--color-border) bg-(--color-surface) p-2 shadow-(--shadow-floating) backdrop-blur-2xl md:hidden">
            {NAV_ITEMS.map(({ label, to }) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl px-4 py-3 text-sm transition-colors hover:bg-(--color-surface-control) ${
                    isActive
                      ? "text-(--color-text-accent)"
                      : "text-(--color-text-secondary)"
                  }`
                }
              >
                {label}
                <ArrowUpRight className="h-4 w-4" />
              </NavLink>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
