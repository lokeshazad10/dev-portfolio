import { GraduationCap, Layers3 } from "lucide-react";

export default function EducationSection() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-28">
      <div className="grid gap-12 md:grid-cols-[0.7fr_1.3fr] md:gap-20">
<div>
  <p className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-(--color-accent)">
    <span>03</span>
    <span className="h-px w-8 bg-(--color-border-strong)" />
    The foundations
  </p>
  <h2 className="font-display text-4xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">
    A curious mind,{" "}
    <span className="italic text-(--color-text-accent)">
      always learning.
    </span>
  </h2>
  <p className="mt-5 max-w-sm text-sm leading-6 text-(--color-text-secondary)">
    A strong grounding in the fundamentals keeps every creative idea
    built to last.
  </p>
</div>
<div className="space-y-4">
  <article className="rounded-2xl border border-(--color-border) bg-(--color-surface-card) p-6 sm:p-8">
    <div className="mb-6 flex items-start justify-between gap-5">
      <span className="grid h-11 w-11 place-items-center rounded-full bg-(--color-accent-soft) text-(--color-text-accent)">
        <GraduationCap className="h-5 w-5" />
      </span>
      <span className="rounded-full border border-(--color-accent-border) px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-(--color-text-accent)">
        Graduate
      </span>
    </div>
    <p className="font-mono text-[10px] uppercase tracking-[0.17em] text-(--color-text-muted)">
      Computer applications
    </p>
    <h3 className="mt-2 font-display text-xl font-semibold sm:text-2xl">
      Bachelor of Computer Applications
    </h3>
    <p className="mt-2 text-sm text-(--color-text-secondary)">
      Atal Bihari Vajpayee University / CMD PG College, Bilaspur
    </p>
    <div className="mt-6 flex flex-wrap gap-2">
      {["Data structures", "Databases", "OOP", "Web development"].map(
        (item) => (
          <span
            key={item}
            className="rounded-full bg-(--color-surface-tech) px-3 py-1.5 text-[10px] text-(--color-text-secondary)"
          >
            {item}
          </span>
        ),
      )}
    </div>
  </article>
  <article className="flex items-center gap-5 rounded-2xl border border-(--color-border) bg-(--color-surface-card) p-6 sm:p-7">
    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-(--color-border) text-(--color-text-muted)">
      <Layers3 className="h-5 w-5" />
    </span>
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.17em] text-(--color-text-muted)">
        Earlier studies
      </p>
      <h3 className="mt-1 font-display text-lg font-semibold">
        Higher Secondary · Mathematics & Science
      </h3>
      <p className="mt-1 text-xs text-(--color-text-secondary)">
        Analytical thinking, logic, and computer fundamentals
      </p>
    </div>
  </article>
</div>
      </div>
    </section>
  );
}
