import { useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Code2,
  GraduationCap,
  Layers3,
  Menu,
  Mail,
  MoonStar,
  Send,
  Sparkles,
  SunMedium,
  Terminal,
  X,
} from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import CustomCursor from "../components/CustomCursor";
import DotGrid from "../components/Dotgrid";
import MagneticButton from "../components/MagneticButton";
import { SKILLS } from "../data/skills_data";
import { PROJECTS } from "../data/projects_data";
import { HIGHLIGHTS } from "../data/highlight_data";

function ProjectArtwork({ index, image }) {
  const artworkStyle = ["marvel", "pasta", "shop"][index];

  return (
    <div
      className={`project-art project-art-${artworkStyle} relative min-h-64 overflow-hidden rounded-2xl`}
      aria-hidden="true"
    >
      {image ? (
        <>
          <img
            src={image}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-b from-black/35 via-transparent to-black/45" />
        </>
      ) : (
        <div className="absolute inset-0 bg-linear-to-br from-(--color-art-overlay-start) to-(--color-art-overlay-end)" />
      )}
      <div className="absolute left-5 right-5 top-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-(--color-art-muted)">
        <span className="rounded-xl border border-(--color-art-line) bg-(--color-art-glass) px-1.5 py-1 backdrop-blur-md">
          Selected work
        </span>
        <span className="rounded-xl border border-(--color-art-line) bg-(--color-art-glass) px-1.5 py-1 backdrop-blur-md">
          0{index + 1} / 03
        </span>
      </div>

      {!image && index === 0 && (
        <>
          <div className="absolute -right-8 top-12 h-52 w-52 rounded-full border border-(--color-art-line)" />
          <div className="absolute -right-1 top-20 h-40 w-40 rounded-full border border-(--color-art-line-soft)" />
          <div className="absolute bottom-8 left-7 font-display text-5xl font-black leading-[0.88] tracking-tight text-(--color-art-foreground) sm:text-6xl">
            MARVEL
            <span className="mt-2 block font-mono text-[10px] font-medium tracking-[0.24em] text-(--color-art-muted)">
              A WORLD IN MOTION
            </span>
          </div>
          <div className="absolute right-8 top-24 flex h-24 w-24 rotate-12 items-center justify-center rounded-full border border-(--color-art-line) bg-(--color-art-glass) font-display text-[10px] font-bold uppercase tracking-[0.15em] text-(--color-art-foreground) backdrop-blur-md">
            In motion
          </div>
        </>
      )}

      {!image && index === 1 && (
        <>
          <div className="absolute right-9 top-16 h-40 w-40 rounded-full border-14p border-(--color-art-line) shadow-(--shadow-art-inset)" />
          <div className="absolute right-[4.3rem] top-[6.3rem] h-28 w-28 rounded-full border border-(--color-art-foreground)" />
          <div className="absolute bottom-8 left-7 font-display text-5xl font-black leading-[0.85] tracking-tight text-(--color-art-foreground) sm:text-6xl">
            PASTA
            <span className="mt-1 block text-3xl font-semibold italic sm:text-4xl">
              MANIAC
            </span>
          </div>
          <span className="absolute right-8 bottom-8 font-mono text-[10px] uppercase tracking-[0.2em] text-(--color-art-muted)">
            Freshly made / 01
          </span>
        </>
      )}

      {!image && index === 2 && (
        <div className="absolute inset-x-7 bottom-7 top-16 -rotate-3deg rounded-xl border border-(--color-art-foreground) bg-(--color-project-window) p-4 shadow-(--shadow-art)">
          <div className="mb-4 flex items-center justify-between border-b border-(--color-project-ink)/10 pb-3">
            <span className="font-display text-sm font-bold text-(--color-project-ink)">
              shop.co
            </span>
            <span className="rounded-full bg-(--color-project-ink) px-3 py-1 text-[9px] font-semibold text-(--color-project-window)">
              NEW DROP
            </span>
          </div>
          <div className="grid h-[calc(100%-2.5rem)] grid-cols-3 gap-2">
            <div className="rounded-lg bg-(--color-project-tile-one)" />
            <div className="rounded-lg bg-(--color-project-tile-two)" />
            <div className="rounded-lg bg-(--color-project-tile-three)" />
          </div>
        </div>
      )}

      <div className="absolute bottom-5 right-5 grid h-10 w-10 place-items-center rounded-full border border-(--color-art-line) bg-(--color-art-glass) text-(--color-art-foreground) backdrop-blur-md">
        <ArrowUpRight className="h-4 w-4" />
      </div>
    </div>
  );
}

const NAV_ITEMS = [
  { label: "About", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Education", to: "/education" },
  { label: "Contact", to: "/contact" },
];

export default function Home({ page = "home", isDarkMode, onToggleTheme }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const handleSubmit = (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setIsSuccess(false), 4500);
    }, 1200);
  };

  return (
    <div
      data-theme={isDarkMode ? "dark" : "light"}
      className="relative isolate min-h-screen overflow-hidden bg-(--color-page) font-sans text-(--color-text-primary)"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-55"
      >
        <DotGrid
          baseColor={isDarkMode ? "#9ba88d" : "#a4b18e"}
          activeColor={isDarkMode ? "#d3f27d" : "#668b2b"}
          dotSize={3}
          gap={20}
          proximity={150}
          strength={0.8}
          tension={0.35}
          glow={0.35}
          fade={0}
          opacity={0.95}
          clickShock={false}
        />
      </div>
      <div className="relative z-10">
        <CustomCursor />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-64 top-40 h-152 w-152 rounded-full bg-(--color-glow-indigo) blur-[150px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-72 top-192 h-168 w-2xl rounded-full bg-(--color-glow-cyan) blur-[170px]"
        />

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

        <main>
          {page === "home" && (
            <section
              id="home"
              className="mx-auto grid min-h-190 max-w-6xl items-center gap-14 px-6 pb-20 pt-32 lg:min-h-212.5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:pt-36"
            >
              <div className="relative z-10">
                <div className="mb-7 inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-(--color-text-secondary)">
                  <span className="h-px w-8 bg-(--color-accent)" />
                  Independent developer{" "}
                  <span className="text-(--color-text-muted)">/</span> India
                </div>

                <h1 className="max-w-3xl font-display text-5xl font-semibold leading-[0.99] tracking-[-0.06em] sm:text-7xl xl:text-[5.5rem]">
                  I make the internet feel{" "}
                  <span className="font-medium italic text-(--color-accent)">
                    more human.
                  </span>
                </h1>

                <p className="mt-7 max-w-xl text-base leading-7 text-(--color-text-secondary) sm:text-lg sm:leading-8">
                  I&apos;m Lokesh — a creative frontend and MERN developer
                  turning thoughtful ideas into expressive, fast, and memorable
                  digital experiences.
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
                    Creative developer{" "}
                    <span className="mx-2 opacity-50">—</span> 2026
                  </div>

                  <div className="absolute inset-0 grid place-items-center">
                    <div className="relative grid h-64 w-64 place-items-center rounded-full bg-(--color-accent) text-(--color-page) shadow-(--shadow-accent) sm:h-72 sm:w-72">
                      <span className="font-display text-[8.5rem] font-semibold leading-none tracking-[-0.12em] sm:text-[10rem]">
                        LA
                      </span>
                      <span className="absolute bottom-10 right-8 grid h-11 w-11 place-items-center rounded-full border border-(--color-page)/25 bg-(--color-page)/10">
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
                    <p className="font-mono text-xs leading-6 sm:text-sm">
                      <span className="text-(--color-accent)">const</span> idea
                      ={" "}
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
          )}

          {page === "home" && (
            <div className="overflow-hidden border-y border-(--color-border) bg-(--color-surface-marquee) py-5">
              <div className="marquee-track flex w-max items-center gap-8 whitespace-nowrap">
                {[...SKILLS, ...SKILLS].map((skill, index) => (
                  <span
                    key={`${skill}-${index}`}
                    className="flex items-center gap-8 font-mono text-[11px] uppercase tracking-[0.18em] text-(--color-text-secondary)"
                    aria-hidden={index >= SKILLS.length}
                  >
                    {skill}
                    <span className="h-1.5 w-1.5 rounded-full bg-(--color-accent)" />
                  </span>
                ))}
              </div>
            </div>
          )}

          {(page === "home" || page === "about") && (
            <section
              id="about"
              className="mx-auto max-w-6xl px-6 py-24 sm:py-32"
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
                    I bring design thinking and engineering craft into the same
                    room. The result: digital products that feel considered,
                    move quickly, and make the complicated feel simple.
                  </p>
                  <div className="mt-10 grid gap-3 sm:grid-cols-3">
                    {HIGHLIGHTS.map(
                      ({ title, description, icon: Icon }, index) => (
                        <article
                          key={title}
                          className="group rounded-2xl border border-(--color-border) bg-(--color-surface-card) p-5 transition duration-300 hover:-translate-y-1 hover:border-(--color-border-accent) hover:bg-(--color-surface-card-hover)"
                        >
                          <div className="mb-8 flex items-center justify-between">
                            <span className="grid h-10 w-10 place-items-center rounded-xl bg-(--color-accent-soft) text-(--color-text-accent)">
                              <Icon className="h-5 w-5" />
                            </span>
                            <span className="font-mono text-[10px] text-(--color-text-muted)">
                              0{index + 1}
                            </span>
                          </div>
                          <h3 className="font-display text-base font-semibold">
                            {title}
                          </h3>
                          <p className="mt-2 text-xs leading-5 text-(--color-text-secondary)">
                            {description}
                          </p>
                        </article>
                      ),
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-16 grid grid-cols-2 border-y border-(--color-border) py-7 sm:grid-cols-4">
                {[
                  ["03+", "Years exploring"],
                  ["12+", "Projects shipped"],
                  ["100%", "Responsive by design"],
                  ["∞", "Things left to learn"],
                ].map(([value, label]) => (
                  <div
                    key={label}
                    className="border-r border-(--color-border) px-4 py-2 last:border-0 sm:px-7"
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
          )}

          {(page === "home" || page === "projects") && (
            <section
              id="projects"
              className="mx-auto max-w-6xl px-6 py-24 sm:py-32"
            >
              <div className="mb-12 flex flex-col justify-between gap-6 sm:mb-16 sm:flex-row sm:items-end">
                <div>
                  <p className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-(--color-accent)">
                    <span>02</span>
                    <span className="h-px w-8 bg-(--color-border-strong)" />A
                    few things I made
                  </p>
                  <h2 className="font-display text-4xl font-semibold tracking-[-0.045em] sm:text-6xl">
                    Selected work
                    <span className="text-(--color-accent)">.</span>
                  </h2>
                </div>
                <p className="max-w-sm text-sm leading-6 text-(--color-text-secondary)">
                  A collection of experiments and products built to make the web
                  more useful, more delightful, and a little less ordinary.
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {PROJECTS.map((project, index) => (
                  <article
                    key={project.title}
                    className={`group rounded-[1.65rem] border border-(--color-border) bg-(--color-surface-card) p-3 transition duration-500 hover:-translate-y-1 hover:border-(--color-border-accent) hover:shadow-(--shadow-card) ${
                      index === 0
                        ? "md:col-span-2 md:grid md:grid-cols-2 md:gap-5"
                        : ""
                    }`}
                  >
                    <ProjectArtwork index={index} image={project.coverImage} />
                    <div className="flex flex-col justify-between px-3 pb-3 pt-6 sm:px-5 sm:pb-5">
                      <div>
                        <div className="mb-3 flex items-center justify-between gap-4">
                          <span className="font-mono text-[10px] uppercase tracking-[0.17em] text-(--color-text-accent)">
                            {project.category}
                          </span>
                          <span className="font-mono text-[10px] text-(--color-text-muted)">
                            Case 0{index + 1}
                          </span>
                        </div>
                        <h3 className="font-display text-2xl font-semibold tracking-tight transition-colors group-hover:text-(--color-text-accent) sm:text-3xl">
                          {project.title}
                        </h3>
                        <p className="mt-3 text-sm leading-6 text-(--color-text-secondary)">
                          {project.description.trim()}
                        </p>
                      </div>
                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-(--color-border) pt-4">
                        <div className="flex flex-wrap gap-2">
                          {project.tech.map((technology) => (
                            <span
                              key={technology}
                              className="rounded-full border border-(--color-border) bg-(--color-surface-tech) px-2.5 py-1 font-mono text-[9px] text-(--color-text-secondary)"
                            >
                              {technology}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center gap-2">
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} source code`}
                            className="grid h-9 w-9 place-items-center rounded-full border border-(--color-border) text-(--color-text-secondary) transition hover:border-(--color-accent) hover:text-(--color-accent)"
                          >
                            <FaGithub className="h-4 w-4" />
                          </a>
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} live demo`}
                            className="grid h-9 w-9 place-items-center rounded-full bg-(--color-accent) text-(--color-page) transition hover:rotate-45"
                          >
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {(page === "home" || page === "education") && (
            <section
              id="experience"
              className="mx-auto max-w-6xl px-6 py-20 sm:py-28"
            >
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
                    A strong grounding in the fundamentals keeps every creative
                    idea built to last.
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
                      {[
                        "Data structures",
                        "Databases",
                        "OOP",
                        "Web development",
                      ].map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-(--color-surface-tech) px-3 py-1.5 text-[10px] text-(--color-text-secondary)"
                        >
                          {item}
                        </span>
                      ))}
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
          )}

          {(page === "home" || page === "contact") && (
            <section
              id="contact"
              className="mx-auto max-w-6xl px-6 py-24 sm:py-32"
            >
              <div className="relative overflow-hidden rounded-4xl border border-(--color-border) bg-linear-to-br from-(--color-contact-gradient-start) to-(--color-contact-gradient-end) p-6 sm:p-10 lg:p-14">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-(--color-glow-indigo) blur-[100px]"
                />
                <div className="relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
                  <div className="flex flex-col">
                    <p className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-(--color-accent)">
                      <span>04</span>
                      <span className="h-px w-8 bg-(--color-border-strong)" />
                      Your turn
                    </p>
                    <h2 className="max-w-md font-display text-4xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-5xl">
                      Have something good in mind?
                      <span className="mt-2 block italic text-(--color-text-accent)">
                        Let&apos;s make it real.
                      </span>
                    </h2>
                    <p className="mt-5 max-w-md text-sm leading-6 text-(--color-text-secondary)">
                      Open to frontend and full-stack roles, freelance projects,
                      and thoughtful collaborations.
                    </p>
                    <a
                      href="mailto:lokeshazad10@gmail.com"
                      className="mt-8 inline-flex w-fit items-center gap-3 text-sm font-medium transition-colors hover:text-(--color-accent)"
                    >
                      <Mail className="h-4 w-4 text-(--color-accent)" />
                      lokeshazad10@gmail.com
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <div className="mt-auto flex items-center gap-2 pt-10">
                      {[
                        ["GitHub", "https://github.com/lokeshazad10", FaGithub],
                        [
                          "LinkedIn",
                          "https://www.linkedin.com/in/lokeshazad10/",
                          FaLinkedin,
                        ],
                        [
                          "Instagram",
                          "https://instagram.com/developer_lokesh",
                          FaInstagram,
                        ],
                      ].map(([label, href, Icon]) => (
                        <a
                          key={label}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={label}
                          className="grid h-10 w-10 place-items-center rounded-full border border-(--color-border) text-(--color-text-secondary) transition hover:border-(--color-accent) hover:text-(--color-accent)"
                        >
                          <Icon className="h-4 w-4" />
                        </a>
                      ))}
                    </div>
                  </div>

                  <form
                    onSubmit={handleSubmit}
                    className="rounded-2xl border border-(--color-border) bg-(--color-page)/45 p-5 sm:p-7"
                  >
                    <div className="mb-6 flex items-center justify-between">
                      <div>
                        <p className="font-display text-lg font-semibold">
                          Send a note
                        </p>
                        <p className="mt-1 text-xs text-(--color-text-muted)">
                          I&apos;ll get back to you soon.
                        </p>
                      </div>
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-(--color-accent) text-(--color-page)">
                        <Send className="h-4 w-4" />
                      </span>
                    </div>

                    <div className="space-y-4">
                      <label className="block">
                        <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.14em] text-(--color-text-secondary)">
                          Your name
                        </span>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(event) =>
                            setFormData({
                              ...formData,
                              name: event.target.value,
                            })
                          }
                          placeholder="Jane Smith"
                          className="w-full rounded-xl border border-(--color-border) bg-(--color-surface-input) px-4 py-3 text-sm text-(--color-text-primary) outline-none transition placeholder:text-(--color-text-muted) focus:border-(--color-accent)"
                        />
                      </label>
                      <label className="block">
                        <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.14em] text-(--color-text-secondary)">
                          Email address
                        </span>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(event) =>
                            setFormData({
                              ...formData,
                              email: event.target.value,
                            })
                          }
                          placeholder="jane@example.com"
                          className="w-full rounded-xl border border-(--color-border) bg-(--color-surface-input) px-4 py-3 text-sm text-(--color-text-primary) outline-none transition placeholder:text-(--color-text-muted) focus:border-(--color-accent)"
                        />
                      </label>
                      <label className="block">
                        <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.14em] text-(--color-text-secondary)">
                          What are you thinking?
                        </span>
                        <textarea
                          rows="3"
                          required
                          value={formData.message}
                          onChange={(event) =>
                            setFormData({
                              ...formData,
                              message: event.target.value,
                            })
                          }
                          placeholder="Tell me a little about it..."
                          className="w-full resize-none rounded-xl border border-(--color-border) bg-(--color-surface-input) px-4 py-3 text-sm text-(--color-text-primary) outline-none transition placeholder:text-(--color-text-muted) focus:border-(--color-accent)"
                        />
                      </label>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-(--color-accent-strong) px-5 py-3.5 text-sm font-semibold text-(--color-on-accent) transition hover:bg-(--color-accent-hover) disabled:cursor-wait disabled:opacity-70"
                      >
                        {isSubmitting ? (
                          "Sending your note..."
                        ) : isSuccess ? (
                          <>
                            <Check className="h-4 w-4" /> Message sent
                          </>
                        ) : (
                          <>
                            Send message <ArrowUpRight className="h-4 w-4" />
                          </>
                        )}
                      </button>
                    </div>
                    <p className="sr-only" aria-live="polite">
                      {isSuccess ? "Your message has been sent." : ""}
                    </p>
                  </form>
                </div>
              </div>
            </section>
          )}
        </main>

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
      </div>
    </div>
  );
}
