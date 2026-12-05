import { ArrowUp } from "lucide-react";

export default function SiteFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="mx-auto flex max-w-6xl flex-col gap-4 border-t border-(--color-border) px-5 py-7 text-xs text-(--color-text-muted) sm:flex-row sm:items-center sm:justify-between sm:px-6">
      <p>
        © 2026 Lokesh Azad. Made with intention and a little bit of CSS.
      </p>
      <button
        type="button"
        onClick={scrollToTop}
        className="group inline-flex w-fit items-center gap-2 transition-colors duration-200 hover:text-(--color-accent)"
      >
        Back to the top{" "}
        <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
      </button>
    </footer>
  );
}
