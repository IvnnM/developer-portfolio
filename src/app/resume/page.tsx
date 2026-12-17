import type { Metadata } from "next";
import type { ReactNode } from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Icon from "@/components/ui/Icon";
import { Download } from "lucide-react";
import {
  aboutParagraphs,
  education,
  experience,
  profile,
  skillCategories,
} from "@/data/portfolio";

const RESUME_PDF_FILENAME = "Ivan_Medrano_CV_Public.pdf";
const RESUME_PDF_PATH = `/${RESUME_PDF_FILENAME}`;

export const metadata: Metadata = {
  title: "Résumé | Personal Developer Portfolio",
  description: `Résumé of ${profile.name}, ${profile.title}: professional summary, experience, technical skills, and education.`,
};

function SectionHeading({
  id,
  folio,
  children,
}: {
  id: string;
  folio: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-baseline gap-4 border-b border-line pb-3">
      <span
        aria-hidden="true"
        className="shrink-0 font-mono text-xs uppercase tracking-[0.14em] text-brand"
      >
        {folio}
      </span>
      <h2
        id={id}
        className="break-words font-display text-[clamp(1.75rem,2.8vw,2.25rem)] font-medium leading-[1.1] tracking-[-0.025em] text-foreground"
      >
        {children}
      </h2>
    </div>
  );
}

export default function ResumePage() {
  return (
    <section
      aria-label="Résumé"
      className="wall-surface flex flex-1 flex-col px-6 py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-content">
        <header className="max-w-5xl border-b border-line pb-9 motion-safe:animate-hero-reveal sm:pb-11">
          <div className="flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
            <div className="min-w-0">
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-muted">
                Résumé — Curriculum vitae
              </p>
              <h1
                id="resume-heading"
                className="break-words text-balance font-display text-[clamp(2.75rem,6vw,4.35rem)] font-medium leading-[1.0] tracking-[-0.04em] text-foreground"
              >
                {profile.name}
              </h1>
              <p className="mt-3 break-words font-display text-[1.5rem] font-normal italic leading-tight text-brand sm:text-[1.75rem]">
                {profile.title}
              </p>
            </div>

            <a
              href={RESUME_PDF_PATH}
              download={RESUME_PDF_FILENAME}
              type="application/pdf"
              className="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 border border-foreground bg-foreground px-6 py-3 text-center font-mono text-xs uppercase tracking-[0.14em] text-background transition-colors hover:border-brand hover:bg-brand hover:text-brand-ink sm:w-auto"
            >
              Download Résumé
              <Icon icon={Download} size={15} className="text-current" />
              <span className="sr-only"> (PDF)</span>
            </a>
          </div>
        </header>

        <div className="mt-12 grid gap-12 sm:mt-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
          <div className="min-w-0 space-y-14">
            <section aria-labelledby="summary-heading">
              <ScrollReveal delay={100}>
                <SectionHeading id="summary-heading" folio="01">
                  Professional Summary
                </SectionHeading>
              </ScrollReveal>

              <div className="mt-6 max-w-3xl space-y-5 break-words text-pretty text-base leading-[1.75] text-muted sm:text-lg">
                {aboutParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>

            <section aria-labelledby="experience-heading">
              <ScrollReveal delay={150}>
                <SectionHeading id="experience-heading" folio="02">
                  Professional Experience
                </SectionHeading>
              </ScrollReveal>

              <ol
                role="list"
                aria-label="Professional experience"
                className="mt-7 list-none border-l border-line"
              >
                {experience.map((entry) => (
                  <li
                    key={`${entry.role}-${entry.company}`}
                    className="relative pb-11 pl-6 last:pb-0 sm:pl-8"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-2.5 h-2.5 w-2.5 -translate-x-1/2 rounded-full border-2 border-background bg-brand"
                    />

                    <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                      <div className="min-w-0">
                        <h3 className="break-words font-display text-[1.35rem] font-medium leading-snug tracking-[-0.015em] text-foreground sm:text-[1.45rem]">
                          {entry.role}
                        </h3>
                        <p className="mt-1 break-words text-sm text-muted">
                          {entry.company}
                        </p>
                      </div>

                      <p className="shrink-0 font-mono text-xs uppercase tracking-[0.1em] text-muted">
                        {entry.period}
                      </p>
                    </div>

                    <ul
                      role="list"
                      className="mt-5 list-none space-y-3 text-sm leading-[1.7] text-muted sm:text-base"
                    >
                      {entry.achievements.map((achievement) => (
                        <li
                          key={achievement}
                          className="relative break-words pl-5 before:absolute before:left-0 before:top-[0.85em] before:h-px before:w-2.5 before:bg-brand"
                        >
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          <div className="min-w-0 space-y-14">
            <section aria-labelledby="skills-heading">
              <ScrollReveal delay={200}>
                <SectionHeading id="skills-heading" folio="03">
                  Technical Skills
                </SectionHeading>
              </ScrollReveal>

              <div className="mt-6 grid gap-x-9 gap-y-8 sm:grid-cols-2">
                {skillCategories.map((category) => {
                  const headingId = `${category.id}-heading`;

                  return (
                    <div key={category.id} className="border-t border-line pt-4">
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

            <section aria-labelledby="education-heading">
              <ScrollReveal delay={250}>
                <SectionHeading id="education-heading" folio="04">
                  Education
                </SectionHeading>
              </ScrollReveal>

              <div className="mt-6 border-l border-line pl-5 sm:pl-6">
                <h3 className="break-words font-display text-[1.35rem] font-medium leading-snug tracking-[-0.015em] text-foreground">
                  {education.degree}
                </h3>
                <p className="mt-2 text-base text-muted">{education.major}</p>
                <p className="mt-4 text-sm font-medium text-foreground">
                  {education.institution}
                </p>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-muted">
                  {education.period}
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}
