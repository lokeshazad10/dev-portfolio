import { useEffect, useState } from "react";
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

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [isMenuOpen]);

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

        <div className="hidden items-center gap-5 text-sm text-(--color-text-secondary) md:flex lg:gap-8">
          {NAV_ITEMS.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `nav-underline transition-colors hover:text-(--color-text-primary) ${
                  isActive ? "text-(--color-text-accent) is-active" : ""
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-(--color-success-border) bg-(--color-success-surface) px-3 py-2 text-[11px] font-medium text-(--color-success) lg:flex">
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
            className="grid h-9 w-9 place-items-center rounded-full border border-(--color-border) bg-(--color-surface-control) text-(--color-text-primary) transition duration-200 hover:scale-105 hover:border-(--color-accent) hover:bg-(--color-surface-control-hover) active:scale-95 md:hidden"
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
            className="grid h-9 w-9 place-items-center rounded-full border border-(--color-border) bg-(--color-surface-control) text-(--color-warning) transition duration-200 hover:scale-105 hover:border-(--color-accent) hover:bg-(--color-surface-control-hover) active:scale-95"
          >
            {isDarkMode ? (
              <SunMedium className="h-4 w-4" />
            ) : (
              <MoonStar className="h-4 w-4" />
            )}
          </button>
        </div>
        <div
          data-open={isMenuOpen}
          className="nav-dropdown absolute inset-x-0 top-full mt-3 max-h-[calc(100svh-6rem)] overflow-y-auto rounded-2xl border border-(--color-border) bg-(--color-surface) p-2 shadow-(--shadow-floating) backdrop-blur-2xl md:hidden"
        >
          {NAV_ITEMS.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setIsMenuOpen(false)}
              className={({ isActive }) =>
                `nav-dropdown-item group flex items-center justify-between rounded-xl px-4 py-3 text-sm transition-all duration-200 hover:bg-(--color-surface-control) hover:pl-5 ${
                  isActive
                    ? "text-(--color-text-accent)"
                    : "text-(--color-text-secondary)"
                }`
              }
            >
              {label}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}
