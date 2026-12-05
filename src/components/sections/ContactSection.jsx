import { ArrowUpRight, Clock, Mail, MapPin } from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";

const SOCIALS = [
  ["GitHub", "https://github.com/lokeshazad10", FaGithub],
  ["LinkedIn", "https://www.linkedin.com/in/lokeshazad10/", FaLinkedin],
  ["Instagram", "https://instagram.com/developer_lokesh", FaInstagram],
];

const DETAILS = [
  {
    icon: Mail,
    label: "Email",
    value: "lokeshazad10@gmail.com",
    href: "mailto:lokeshazad10@gmail.com",
  },
  { icon: MapPin, label: "Based in", value: "Bilaspur, India" },
  { icon: Clock, label: "Response time", value: "Usually within a day" },
];

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-5 py-24 sm:px-6 sm:py-32"
    >
      <div className="relative overflow-hidden rounded-4xl border border-(--color-border) bg-linear-to-br from-(--color-contact-gradient-start) to-(--color-contact-gradient-end) p-5 sm:p-10 lg:p-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-(--color-glow-indigo) blur-[100px]"
        />
        <div className="relative grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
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
              Open to frontend and full-stack roles, freelance projects, and
              thoughtful collaborations.
            </p>

            <div className="mt-auto pt-10">
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-(--color-text-muted)">
                Find me online
              </p>
              <div className="flex items-center gap-2">
                {SOCIALS.map(([label, href, Icon]) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="group grid h-10 w-10 place-items-center rounded-full border border-(--color-border) text-(--color-text-secondary) transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 hover:border-(--color-accent) hover:text-(--color-accent) hover:shadow-(--shadow-card) active:scale-95"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="relative flex flex-col gap-8 rounded-3xl border border-(--color-border) bg-(--color-surface-raised) p-5 backdrop-blur-xl sm:p-8">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-(--color-success) opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-(--color-success)" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-(--color-text-secondary)">
                  Available for new work
                </span>
              </div>
              <p className="mt-5 text-sm leading-6 text-(--color-text-secondary)">
                The quickest way to reach me is a short email. Tell me what
                you&apos;re building and I&apos;ll get back to you personally.
              </p>
            </div>

            <div className="space-y-2.5">
              {DETAILS.map(({ icon: Icon, label, value, href }) => {
                const content = (
                  <>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-(--color-accent-soft) text-(--color-text-accent)">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-(--color-text-muted)">
                        {label}
                      </span>
                      <span className="mt-0.5 block break-all text-[13px] font-medium text-(--color-text-primary) sm:text-sm">
                        {value}
                      </span>
                    </span>
                    {href && (
                      <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-(--color-text-muted) transition group-hover:text-(--color-accent)" />
                    )}
                  </>
                );

                return href ? (
                  <a
                    key={label}
                    href={href}
                    className="group flex items-center gap-3 rounded-2xl px-2.5 py-2.5 transition hover:bg-(--color-surface-accent-soft) sm:gap-4 sm:px-3"
                  >
                    {content}
                  </a>
                ) : (
                  <div
                    key={label}
                    className="flex items-center gap-3 rounded-2xl px-2.5 py-2.5 sm:gap-4 sm:px-3"
                  >
                    {content}
                  </div>
                );
              })}
            </div>

            <a
              href="mailto:lokeshazad10@gmail.com"
              className="group mt-auto inline-flex items-center justify-between gap-3 rounded-full bg-(--color-accent-strong) px-5 py-3.5 text-sm font-semibold text-(--color-on-accent) shadow-(--shadow-accent) transition-all duration-200 hover:-translate-y-0.5 hover:bg-(--color-accent-hover) hover:shadow-(--shadow-card) active:translate-y-0 active:scale-[0.99]"
            >
              Say hello
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
