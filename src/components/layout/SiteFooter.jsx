import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function SiteFooter() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-col gap-4 border-t border-(--color-border) px-6 py-7 text-xs text-(--color-text-muted) sm:flex-row sm:items-center sm:justify-between">
      <p>
        © 2026 Lokesh Azad. Made with intention and a little bit of CSS.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 transition-colors hover:text-(--color-accent)"
      >
        Back to the top <ArrowUpRight className="h-3.5 w-3.5" />
      </Link>
    </footer>
  );
}
