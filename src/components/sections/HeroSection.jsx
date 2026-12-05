import {
  ArrowDownRight,
  ArrowUpRight,
  Code2,
  Sparkles,
  Terminal,
} from "lucide-react";
import developerPhoto from "../../assets/Images/Developer_lokesh.jpg";
import MagneticButton from "../MagneticButton";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="mx-auto grid min-h-svh max-w-6xl items-center gap-14 px-5 pb-16 pt-28 sm:px-6 sm:pb-20 sm:pt-32 lg:min-h-212.5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:pt-36"
    >
      <div className="relative z-10">
        <div className="mb-7 inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-(--color-text-secondary)">
          <span className="h-px w-8 bg-(--color-accent)" />
          Independent developer{" "}
          <span className="text-(--color-text-muted)">/</span> India
        </div>

        <h1 className="max-w-3xl text-balance font-display text-5xl font-semibold leading-[0.99] tracking-[-0.06em] sm:text-6xl md:text-7xl xl:text-[5.5rem]">
          I make the internet feel{" "}
          <span className="font-medium italic text-(--color-accent)">
            more human.
          </span>
        </h1>

        <p className="mt-7 max-w-xl text-base leading-7 text-(--color-text-secondary) sm:text-lg sm:leading-8">
          I&apos;m Lokesh — a creative frontend and MERN developer turning
          thoughtful ideas into expressive, fast, and memorable digital
          experiences.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <MagneticButton
            href="/projects"
            className="group gap-3 rounded-full bg-(--color-accent-strong) px-6 py-3.5 text-sm font-semibold text-(--color-on-accent) shadow-(--shadow-accent) transition hover:bg-(--color-accent-hover)"
          >
            Explore my work
            <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-y-0.5 group-hover:translate-x-0.5" />
          </MagneticButton>
          <MagneticButton
            href="/contact"
            className="rounded-full border border-(--color-border-strong) px-6 py-3.5 text-sm font-semibold text-(--color-text-primary) transition hover:border-(--color-accent) hover:bg-(--color-surface-accent-soft)"
          >
            Let&apos;s talk
          </MagneticButton>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-(--color-border) pt-6 text-xs text-(--color-text-muted)">
          <span className="flex items-center gap-2">
            <Code2 className="h-4 w-4 text-(--color-accent)" />
            Frontend & full-stack
          </span>
          <span className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-(--color-accent)" />
            Design-minded engineering
          </span>
        </div>
      </div>

      <div className="hero-float relative mx-auto w-full max-w-125">
        <div className="hero-grid-lines absolute inset-0 rounded-4xl" />
        <div className="relative min-h-105 overflow-hidden rounded-4xl border border-(--color-border-strong) bg-(--color-hero-panel) sm:min-h-125">
          <div className="absolute -right-16 top-14 h-72 w-72 rounded-full border border-(--color-hero-grid)" />
          <div className="hero-orbit absolute -right-2 top-24 h-64 w-64 rounded-full border border-dashed border-(--color-hero-grid)" />
          <div className="absolute left-8 top-8 font-mono text-[10px] uppercase tracking-[0.22em] text-(--color-hero-panel-muted)">
            Creative developer <span className="mx-2 opacity-50">—</span> 2026
          </div>

          <div className="absolute inset-0 grid place-items-center">
            <div className="relative h-64 w-64 overflow-hidden rounded-full bg-(--color-accent) shadow-(--shadow-accent) sm:h-72 sm:w-72">
              <img
                src={developerPhoto}
                alt="Lokesh Azad"
                className="h-full w-full object-cover object-center"
              />
              <span className="absolute bottom-10 right-8 grid h-11 w-11 place-items-center rounded-full border border-white/30 bg-black/35 text-white backdrop-blur-md">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </div>
          </div>

          <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-(--color-hero-panel-border) bg-(--color-hero-panel-glass) p-4 text-(--color-hero-panel-text) backdrop-blur-xl sm:bottom-7 sm:left-7 sm:right-7 sm:p-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-(--color-hero-panel-muted)">
                <Terminal className="h-3.5 w-3.5" /> Currently building
              </span>
              <span className="flex gap-1">
                <i className="h-1.5 w-1.5 rounded-full bg-(--color-hero-panel-muted)" />
                <i className="h-1.5 w-1.5 rounded-full bg-(--color-hero-panel-muted)/60" />
                <i className="h-1.5 w-1.5 rounded-full bg-(--color-accent)" />
              </span>
            </div>
            <p className="wrap-break-word font-mono text-[11px] leading-6 sm:text-xs md:text-sm">
              <span className="text-(--color-accent)">const</span> idea ={" "}
              <span className="text-(--color-hero-panel-muted)">
                &quot;make it matter&quot;
              </span>
              <br />
              <span className="text-(--color-accent)">build</span>(idea)
              <span className="text-(--color-hero-panel-muted)">;</span>
            </p>
          </div>

          <span className="absolute right-7 top-1/2 font-mono text-[9px] uppercase tracking-[0.24em] text-(--color-hero-panel-muted) [writing-mode:vertical-rl]">
            Code with character
          </span>
        </div>
        <div className="absolute -bottom-4 -left-4 -z-10 h-full w-full rounded-4xl border border-(--color-border) sm:-bottom-5 sm:-left-5" />
      </div>
    </section>
  );
}
