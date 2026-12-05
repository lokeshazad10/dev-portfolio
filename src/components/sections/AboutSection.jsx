import { HIGHLIGHTS } from "../../data/highlight_data";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-5 py-24 sm:px-6 sm:py-32"
    >
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <p className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-(--color-accent)">
            <span>01</span>
            <span className="h-px w-8 bg-(--color-border-strong)" />
            The approach
          </p>
          <h2 className="max-w-lg font-display text-4xl font-semibold leading-[1.05] tracking-[-0.045em] sm:text-5xl">
            Good design is how it{" "}
            <span className="italic text-(--color-text-accent)">
              makes you feel.
            </span>
          </h2>
        </div>
        <div className="lg:pt-12">
          <p className="max-w-2xl text-lg leading-8 text-(--color-text-secondary)">
            I bring design thinking and engineering craft into the same room.
            The result: digital products that feel considered, move quickly, and
            make the complicated feel simple.
          </p>
        </div>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {HIGHLIGHTS.map(({ title, description, icon: Icon }, index) => (
          <article
            key={title}
            className="group flex h-full w-full flex-col rounded-2xl border border-(--color-border) bg-(--color-surface-card) p-5 transition duration-300 hover:-translate-y-1 hover:border-(--color-border-accent) hover:bg-(--color-surface-card-hover)"
          >
            <div className="mb-8 flex items-center justify-between">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-(--color-accent-soft) text-(--color-text-accent)">
                <Icon className="h-5 w-5" />
              </span>
              <span className="font-mono text-[10px] text-(--color-text-muted)">
                0{index + 1}
              </span>
            </div>
            <h3 className="font-display text-base font-semibold">{title}</h3>
            <p className="mt-2 text-xs leading-5 text-(--color-text-secondary)">
              {description}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-16 grid grid-cols-2 border-y border-(--color-border) sm:grid-cols-4">
        {[
          ["03+", "Years exploring"],
          ["12+", "Projects shipped"],
          ["100%", "Responsive by design"],
          ["∞", "Things left to learn"],
        ].map(([value, label], index) => (
          <div
            key={label}
            className={`px-4 py-5 sm:px-7 ${
              index < 2 ? "border-b border-(--color-border) sm:border-b-0" : ""
            } ${index % 2 === 0 ? "border-r" : "sm:border-r"} ${
              index === 3 ? "sm:border-r-0" : ""
            } border-(--color-border)`}
          >
            <p className="font-display text-3xl font-semibold tracking-tight text-(--color-accent) sm:text-4xl">
              {value}
            </p>
            <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-(--color-text-muted) sm:text-[10px]">
              {label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
