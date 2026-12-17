import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { ArrowLeft } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ProjectVisualPlaceholder from "@/components/projects/ProjectVisualPlaceholder";
import ProjectDemoLink from "@/components/projects/ProjectDemoLink";
import {
  inventoryProject,
  inventoryProjectTrackingCaseStudy,
} from "@/data/portfolio";

export const metadata: Metadata = {
  title:
    "Inventory & Project Tracking System | Personal Developer Portfolio",
  description: inventoryProject.summary,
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
    <div className="flex items-end justify-between gap-6 border-b border-line pb-4">
      <div className="flex min-w-0 items-baseline gap-4">
        <span
          aria-hidden="true"
          className="shrink-0 font-display text-[1.65rem] leading-none tracking-[-0.03em] text-brand"
        >
          {folio}
        </span>
        <h2
          id={id}
          className="break-words font-display text-[clamp(1.9rem,3.4vw,2.65rem)] font-medium leading-[1.08] tracking-[-0.03em] text-foreground"
        >
          {children}
        </h2>
      </div>
    </div>
  );
}

export default function InventoryProjectTrackingPage() {
  const { role, problem, solution, features, outcomes, previews } =
    inventoryProjectTrackingCaseStudy;

  return (
    <article
      aria-labelledby="case-study-heading"
      className="wall-surface flex flex-1 flex-col px-6 py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-content">
        <nav aria-label="Breadcrumb">
          <ol
            role="list"
            className="flex flex-wrap items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-muted"
          >
            <li>
              <Link
                href="/projects"
                className="underline-offset-4 transition-colors hover:text-foreground hover:underline"
              >
                Projects
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="break-words text-foreground">
              {inventoryProject.title}
            </li>
          </ol>
        </nav>

        <header className="mt-9 max-w-5xl border-b border-line pb-10 motion-safe:animate-hero-reveal sm:mt-11 sm:pb-12">
          <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
            <span
              aria-hidden="true"
              className="font-display text-[3.4rem] leading-[0.8] tracking-[-0.05em] text-brand sm:text-[4.25rem]"
            >
              01
            </span>
            <p className="break-words font-mono text-xs uppercase tracking-[0.16em] text-muted">
              Case study — Web application, 2026
            </p>
          </div>

          <h1
            id="case-study-heading"
            className="mt-6 break-words text-balance font-display text-[clamp(2.6rem,5.6vw,4.35rem)] font-medium leading-[1.02] tracking-[-0.04em] text-foreground"
          >
            {inventoryProject.title}
          </h1>

          <p className="mt-4 break-words font-sans text-sm font-medium tracking-[0.01em] text-foreground sm:text-base">
            {inventoryProject.organization}
          </p>

          <p className="mt-5 max-w-3xl break-words text-pretty text-base leading-[1.7] text-muted sm:text-lg">
            {inventoryProject.summary}
          </p>

          <ul
            aria-label="Technologies used"
            role="list"
            className="mt-7 flex flex-wrap gap-2"
          >
            {inventoryProject.technologies.map((technology) => (
              <li
                key={technology}
                className="max-w-full break-words border border-skill-border bg-surface px-2.5 py-1 font-mono text-xs uppercase leading-normal tracking-[0.06em] text-foreground"
              >
                {technology}
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <ProjectDemoLink
              title={inventoryProject.title}
              href={inventoryProject.demoUrl}
            />
          </div>
        </header>

        <section
          aria-labelledby="preview-heading"
          className="mt-12 border-b border-line pb-12 sm:mt-16 sm:pb-16"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
            <ScrollReveal delay={100}>
              <SectionHeading id="preview-heading" folio="i.">
                Project Preview
              </SectionHeading>
            </ScrollReveal>
            <p className="max-w-md break-words text-pretty text-sm leading-relaxed text-muted">
              Screenshots are from the public demo.
            </p>
          </div>

          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {previews.map((preview) => (
              <ProjectVisualPlaceholder key={preview.id} preview={preview} />
            ))}
          </div>
        </section>

        <div className="mt-12 max-w-4xl space-y-14 sm:mt-16 sm:space-y-16">
          <section aria-labelledby="role-heading">
            <ScrollReveal delay={100}>
              <SectionHeading id="role-heading" folio="ii.">
                My Role &amp; Contributions
              </SectionHeading>
            </ScrollReveal>

            <div className="mt-6 space-y-4 break-words text-pretty text-base leading-[1.75] text-muted sm:text-lg">
              {role.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p className="font-medium text-foreground">
                My contributions included:
              </p>
            </div>

            <ul
              aria-label="Key contributions"
              role="list"
              className="mt-5 list-none space-y-3 text-base leading-[1.7] text-muted"
            >
              {role.contributions.map((contribution) => (
                <li
                  key={contribution}
                  className="relative break-words border-l border-line pl-5 before:absolute before:left-0 before:top-[0.85em] before:h-px before:w-2.5 before:bg-brand"
                >
                  {contribution}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="problem-heading">
            <ScrollReveal delay={150}>
              <SectionHeading id="problem-heading" folio="iii.">
                The Problem
              </SectionHeading>
            </ScrollReveal>

            <div className="mt-6 space-y-4 break-words text-pretty text-base leading-[1.75] text-muted sm:text-lg">
              {problem.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <ul
              aria-label="Operational challenges"
              role="list"
              className="mt-6 list-none divide-y divide-line border-y border-line"
            >
              {problem.challenges.map((challenge) => (
                <li
                  key={challenge.title}
                  className="break-words py-4 text-base leading-[1.7] text-muted"
                >
                  <strong className="font-semibold text-foreground">
                    {challenge.title}:
                  </strong>{" "}
                  {challenge.description}
                </li>
              ))}
            </ul>

            <p className="mt-6 break-words text-pretty text-base leading-[1.75] text-muted sm:text-lg">
              {problem.closing}
            </p>
          </section>

          <section aria-labelledby="solution-heading">
            <ScrollReveal delay={200}>
              <SectionHeading id="solution-heading" folio="iv.">
                The Solution
              </SectionHeading>
            </ScrollReveal>

            <div className="mt-6 space-y-4 break-words text-pretty text-base leading-[1.75] text-muted sm:text-lg">
              {solution.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p className="text-foreground">{solution.qrIntro}</p>
            </div>

            <ul
              aria-label="QR code-based features"
              role="list"
              className="mt-6 list-none divide-y divide-line border-y border-line"
            >
              {solution.qrFeatures.map((feature) => (
                <li
                  key={feature.title}
                  className="break-words py-4 text-base leading-[1.7] text-muted"
                >
                  <strong className="font-semibold text-foreground">
                    {feature.title}:
                  </strong>{" "}
                  {feature.description}
                </li>
              ))}
            </ul>

            <p className="mt-6 break-words text-pretty text-base leading-[1.75] text-muted sm:text-lg">
              {solution.closing}
            </p>
          </section>

          <section aria-labelledby="features-heading">
            <ScrollReveal delay={250}>
              <SectionHeading id="features-heading" folio="v.">
                Highlighted Features
              </SectionHeading>
            </ScrollReveal>

            <ul
              aria-label="Highlighted features"
              role="list"
              className="mt-6 grid list-none gap-5 sm:grid-cols-2"
            >
              {features.map((feature, index) => (
                <li
                  key={feature.title}
                  className="flex min-w-0 flex-col border border-line bg-surface p-6 sm:p-7"
                >
                  <span
                    aria-hidden="true"
                    className="font-mono text-xs uppercase tracking-[0.16em] text-brand"
                  >
                    Feature 0{index + 1}
                  </span>
                  <h3 className="mt-3 break-words font-display text-[1.45rem] font-medium leading-snug tracking-[-0.015em] text-foreground">
                    {feature.title}
                  </h3>
                  <p className="mt-3 break-words text-base leading-[1.7] text-muted">
                    {feature.description}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="outcomes-heading">
            <ScrollReveal delay={300}>
              <SectionHeading id="outcomes-heading" folio="vi.">
                Project Outcomes
              </SectionHeading>
            </ScrollReveal>

            <p className="mt-6 break-words text-pretty text-base leading-[1.75] text-muted sm:text-lg">
              {outcomes.intro}
            </p>

            <ul
              aria-label="Operational improvements"
              role="list"
              className="mt-6 list-none divide-y divide-line border-y border-line"
            >
              {outcomes.improvements.map((improvement) => (
                <li
                  key={improvement.title}
                  className="break-words py-4 text-base leading-[1.7] text-muted"
                >
                  <strong className="font-semibold text-foreground">
                    {improvement.title}:
                  </strong>{" "}
                  {improvement.description}
                </li>
              ))}
            </ul>

            <p className="mt-6 break-words text-pretty text-base leading-[1.75] text-muted sm:text-lg">
              {outcomes.closing}
            </p>
          </section>
        </div>

        <footer className="mt-14 border-t border-line pt-8 sm:mt-16">
          <Link
            href="/projects"
            className="inline-flex min-h-11 items-center gap-2 border border-control-line px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-foreground transition-colors hover:bg-surface"
          >
            <Icon icon={ArrowLeft} size={15} className="text-foreground" />
            Back to projects
          </Link>
        </footer>
      </div>
    </article>
  );
}
