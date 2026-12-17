import type { Metadata } from "next";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Icon from "@/components/ui/Icon";
import { School } from "lucide-react";
import { aboutParagraphs, education, skillCategories } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "About | Personal Developer Portfolio",
  description:
    "Background, education, and technical skills of a Full-Stack Developer.",
};

export default function AboutPage() {
  return (
    <section
      aria-labelledby="about-heading"
      className="wall-surface flex flex-1 flex-col px-6 py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-content">
        <header className="motion-safe:animate-hero-reveal">
          <div className="flex flex-col gap-5 border-b border-line pb-7 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
            <h1
              id="about-heading"
              className="break-words text-balance font-display text-[clamp(2.75rem,6vw,4.25rem)] font-medium leading-[1.0] tracking-[-0.04em] text-foreground"
            >
              About
            </h1>
            <p className="shrink-0 font-mono text-xs uppercase tracking-[0.16em] text-muted">
              Plate 02 — Background &amp; skills
            </p>
          </div>

          <div className="mt-7 max-w-[68ch] space-y-5 break-words text-pretty text-base leading-[1.75] text-muted sm:text-lg">
            {aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </header>

        <div className="mt-12 grid gap-12 border-t border-line pt-12 sm:mt-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16 lg:pt-14">
          <section aria-labelledby="education-heading">
            <ScrollReveal delay={100}>
              <div className="flex items-center gap-3 border-b border-line pb-3">
                <Icon icon={School} size={16} className="text-brand" />
                <h2
                  id="education-heading"
                  className="break-words font-display text-[1.65rem] font-medium leading-tight tracking-[-0.02em] text-foreground"
                >
                  Education
                </h2>
              </div>
            </ScrollReveal>

            <div className="mt-6 border-l border-line pl-5 sm:pl-6">
              <h3 className="break-words font-display text-[1.4rem] font-medium leading-snug tracking-[-0.01em] text-foreground">
                {education.degree}
              </h3>
              <p className="mt-2 text-base text-muted">{education.major}</p>
              <p className="mt-4 text-sm font-medium text-foreground">
                {education.institution}
              </p>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-muted">
                {education.period}
              </p>
            </div>
          </section>

          <section aria-labelledby="skills-heading">
            <ScrollReveal delay={200}>
              <div className="flex items-center gap-3 border-b border-line pb-3">
                <span aria-hidden="true" className="h-1.5 w-1.5 bg-brand" />
                <h2
                  id="skills-heading"
                  className="break-words font-display text-[1.65rem] font-medium leading-tight tracking-[-0.02em] text-foreground"
                >
                  Skills
                </h2>
                <span aria-hidden="true" className="ml-2 h-px flex-1 bg-line" />
              </div>
            </ScrollReveal>

            <div className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {skillCategories.map((category) => {
                const headingId = `${category.id}-heading`;

                return (
                  <div
                    key={category.id}
                    className="border-t border-line pt-4"
                  >
                    <h3
                      id={headingId}
                      className="break-words font-sans text-xs font-semibold uppercase tracking-[0.14em] text-foreground"
                    >
                      {category.title}
                    </h3>
                    <ul
                      role="list"
                      aria-labelledby={headingId}
                      className="mt-4 flex flex-wrap gap-2"
                    >
                      {category.skills.map((skill) => (
                        <li
                          key={skill}
                          className="max-w-full break-words border border-skill-border bg-surface px-2.5 py-1 text-[0.78rem] leading-normal text-foreground"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
