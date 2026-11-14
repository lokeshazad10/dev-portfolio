import { SKILLS } from "../../data/skills_data";

export default function SkillsMarquee() {
  return (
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
  );
}
