import type { Metadata } from "next";
import { experience } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Experience | Personal Developer Portfolio",
  description:
    "Professional experience across full-stack development, systems coordination, and front-end engineering.",
};

export default function ExperiencePage() {
  return (
    <section
      aria-labelledby="experience-heading"
      className="wall-surface flex flex-1 flex-col px-6 py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-content">
        <header className="motion-safe:animate-hero-reveal">
          <div className="flex flex-col gap-5 border-b border-line pb-7 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
            <div className="min-w-0">
              <h1
                id="experience-heading"
                className="break-words text-balance font-display text-[clamp(2.75rem,6vw,4.25rem)] font-medium leading-[1.0] tracking-[-0.04em] text-foreground"
              >
                Experience
              </h1>
              <p className="mt-5 max-w-2xl break-words text-pretty text-lg leading-[1.65] text-muted">
                A timeline of roles across full-stack development, systems
                coordination, and front-end engineering.
              </p>
            </div>
            <p className="shrink-0 font-mono text-xs uppercase tracking-[0.16em] text-muted">
              Plate 03 — Career
            </p>
          </div>
        </header>

        <ol
          role="list"
          aria-label="Professional experience timeline"
          className="mt-10 max-w-4xl list-none border-l border-line sm:mt-12"
        >
          {experience.map((entry) => (
            <li
              key={entry.role}
              className="relative pb-12 pl-6 last:pb-0 sm:pl-8"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-2.5 h-2.5 w-2.5 -translate-x-1/2 rounded-full border-2 border-background bg-brand"
              />

              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <div className="min-w-0">
                  <h2 className="break-words font-display text-[1.65rem] font-medium leading-tight tracking-[-0.02em] text-foreground sm:text-[1.8rem]">
                    {entry.role}
                  </h2>
                  <p className="mt-1 break-words text-sm text-muted">
                    {entry.company}
                  </p>
                </div>

                <p className="shrink-0 font-mono text-xs uppercase tracking-[0.12em] text-muted">
                  {entry.period}
                </p>
              </div>

              <ul
                role="list"
                className="mt-4 max-w-[68ch] list-none space-y-3 text-base leading-[1.7] text-muted"
              >
                {entry.achievements.map((achievement) => (
                  <li
                    key={achievement}
                    className="relative pl-5 before:absolute before:left-0 before:top-[0.85em] before:h-px before:w-2.5 before:bg-brand"
                  >
                    {achievement}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
