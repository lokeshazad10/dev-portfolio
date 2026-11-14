import { useState } from "react";
import { ArrowUpRight, Check, Mail, Send } from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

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
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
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
      Open to frontend and full-stack roles, freelance projects, and
      thoughtful collaborations.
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
  );
}
