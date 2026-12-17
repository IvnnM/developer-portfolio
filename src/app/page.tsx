import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { ArrowRight } from "lucide-react";
import {
  inventoryProject,
  inventoryProjectTrackingCaseStudy,
} from "@/data/portfolio";

const exhibitNotes = [
  {
    label: "The brief",
    text: inventoryProjectTrackingCaseStudy.problem.intro[0],
  },
  {
    label: "The intervention",
    text: inventoryProjectTrackingCaseStudy.solution.intro[1],
  },
  {
    label: "The result",
    text: inventoryProjectTrackingCaseStudy.outcomes.closing,
  },
] as const;

const indexEntries = [
  {
    folio: "02",
    title: "About",
    href: "/about",
    note: "Background, education, and the full skill index.",
  },
  {
    folio: "03",
    title: "Experience",
    href: "/experience",
    note: "Three roles across full-stack delivery, systems, and front-end work.",
  },
  {
    folio: "04",
    title: "Projects",
    href: "/projects",
    note: "The selected work, with the live inventory system as plate 01.",
  },
  {
    folio: "05",
    title: "Contact",
    href: "/contact",
    note: "Email, GitHub, and LinkedIn — one copy away.",
  },
] as const;

export default function Home() {
  const caseStudyHref = `/projects/${inventoryProject.slug}`;

  return (
    <>
      <section
        aria-labelledby="home-heading"
        className="wall-surface relative flex flex-1 flex-col px-6 lg:min-h-[calc(100svh-4.5rem)]"
      >
        <div className="mx-auto flex w-full max-w-content flex-1 flex-col">
          <div className="grid flex-1 content-start gap-x-12 gap-y-12 pb-12 pt-8 sm:pt-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-x-14 lg:pb-10 lg:pt-8">
            <div className="min-w-0 lg:pt-1">
              <div className="flex items-end gap-4 border-b border-line pb-3.5 motion-safe:animate-hero-reveal">
                <span
                  aria-hidden="true"
                  className="font-display text-[4rem] font-normal leading-[0.78] tracking-[-0.06em] text-brand sm:text-[4.875rem]"
                >
                  01
                </span>
                <span className="pb-1 font-mono text-xs uppercase leading-[1.5] tracking-[0.16em] text-muted">
                  Selected work
                  <span className="block text-foreground">
                    Inventory &amp; project tracking
                  </span>
                </span>
              </div>

              <h1
                id="home-heading"
                className="mt-6 max-w-[34rem] break-words text-balance font-display text-[clamp(2.75rem,5.2vw,3.75rem)] font-medium leading-[1.02] tracking-[-0.045em] text-foreground motion-safe:animate-hero-reveal [animation-delay:80ms]"
              >
                Shipping software that{" "}
                <em className="font-normal italic text-brand">eliminates</em>{" "}
                manual work.
              </h1>

              <div className="motion-safe:animate-hero-reveal [animation-delay:170ms]">
                <p className="mt-5 max-w-[27rem] break-words text-pretty text-[1.02rem] leading-[1.65] text-muted sm:text-[1.08rem]">
                  {
                    "I build custom applications that automate manual workflows so teams ship faster."
                  }
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Link
                    href="/projects"
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2.5 border border-foreground bg-foreground px-5 py-3 text-center font-mono text-xs uppercase tracking-[0.14em] text-background transition-colors hover:border-brand hover:bg-brand hover:text-brand-ink sm:w-auto"
                  >
                    Explore Projects
                    <Icon
                      icon={ArrowRight}
                      size={14}
                      className="text-current"
                    />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex min-h-11 w-full items-center justify-center border border-control-line px-5 py-3 text-center font-mono text-xs uppercase tracking-[0.14em] text-foreground transition-colors hover:bg-surface sm:w-auto"
                  >
                    Get in Touch
                  </Link>
                </div>
              </div>

              <dl className="mt-8 grid grid-cols-2 gap-x-5 gap-y-3.5 border-t border-line pt-4 font-mono text-xs uppercase leading-[1.55] tracking-[0.1em] text-muted motion-safe:animate-hero-reveal [animation-delay:250ms] sm:gap-x-7">
                <div>
                  <dt className="tracking-[0.14em]">Artist</dt>
                  <dd className="mt-1 break-words text-xs font-medium tracking-[0.05em] text-foreground">
                    Ivan Medrano
                  </dd>
                </div>
                <div>
                  <dt className="tracking-[0.14em]">Discipline</dt>
                  <dd className="mt-1 break-words text-xs font-medium tracking-[0.05em] text-foreground">
                    Full-Stack Developer
                  </dd>
                </div>
                <div>
                  <dt className="tracking-[0.14em]">Work</dt>
                  <dd className="mt-1 break-words text-xs font-medium tracking-[0.05em] text-foreground">
                    {inventoryProject.title}
                  </dd>
                </div>
                <div>
                  <dt className="tracking-[0.14em]">Collection</dt>
                  <dd className="mt-1 break-words text-xs font-medium tracking-[0.05em] text-foreground">
                    {inventoryProject.organization}
                  </dd>
                </div>
                <div>
                  <dt className="tracking-[0.14em]">Media</dt>
                  <dd className="mt-1 break-words text-xs font-medium tracking-[0.05em] text-foreground">
                    PHP · MySQL · JavaScript · Bootstrap
                  </dd>
                </div>
                <div>
                  <dt className="tracking-[0.14em]">Status</dt>
                  <dd className="mt-1 break-words text-xs font-medium tracking-[0.05em] text-foreground">
                    In production, 2026
                  </dd>
                </div>
              </dl>
            </div>

            <div className="relative min-w-0 lg:pl-8">
              <span
                aria-hidden="true"
                className="wall-line absolute bottom-0 left-0 top-0 hidden w-px origin-top motion-safe:animate-rule-draw [animation-delay:120ms] lg:block"
              />

              <div className="exhibit group motion-safe:animate-plate-settle [animation-delay:140ms]">
                <Link
                  href={caseStudyHref}
                  aria-label={`View the ${inventoryProject.title} case study`}
                  className="block"
                >
                  <figure className="frame-mat p-4 pb-7 sm:p-5 sm:pb-8">
                    <div className="aspect-[4/3] overflow-hidden border border-paper-ink bg-paper">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/images/projects/inventory-dashboard.png"
                        alt="Inventory & Project Tracking System dashboard showing portfolio totals, status breakdown, recent deliveries, and a school map."
                        width={1920}
                        height={2628}
                        loading="eager"
                        fetchPriority="high"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  </figure>
                </Link>

                <div className="mt-4 flex flex-wrap items-start justify-between gap-x-6 gap-y-3 px-0.5 motion-safe:animate-hero-reveal [animation-delay:320ms]">
                  <div className="min-w-0 max-w-[16rem] font-mono text-xs uppercase leading-[1.6] tracking-[0.1em] text-muted">
                    <span className="block text-xs font-medium leading-[1.4] tracking-[0.05em] text-foreground">
                      {inventoryProject.title}
                    </span>
                    {inventoryProject.organization}
                    <br />
                    Web application, 2026
                  </div>

                  <span
                    aria-hidden="true"
                    className="hidden font-display text-2xl leading-none tracking-[-0.02em] text-brand sm:block"
                  >
                    01
                  </span>

                  <div className="ml-auto text-right font-mono text-xs uppercase leading-[1.6] tracking-[0.1em] text-muted">
                    <span className="block text-xs font-medium tracking-[0.05em] text-foreground">
                      In production
                    </span>
                    Authenticated system
                    <br />
                    <Link
                      href={caseStudyHref}
                      className="mt-1 inline-flex items-center gap-1.5 text-foreground underline-offset-4 transition-colors hover:text-brand hover:underline focus-visible:underline"
                    >
                      Read the case study
                      <span className="sr-only">
                        {" "}
                        for {inventoryProject.title}
                      </span>
                      <Icon
                        icon={ArrowRight}
                        size={12}
                        className="transition-transform duration-300 group-hover:translate-x-1 group-focus-within:translate-x-1"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 border-t border-line py-4 font-mono text-xs uppercase tracking-[0.14em] text-muted">
            <span>Exhibition 01 — Selected work</span>
            <span className="font-medium text-foreground">
              Turns manual work into software.
            </span>
            <span>02 — About / 03 — Experience / 04 — Projects / 05 — Contact</span>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="work-heading"
        className="border-y border-line bg-surface px-6 py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-content">
          <div className="flex flex-col gap-5 border-b border-line pb-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <h2
              id="work-heading"
              className="max-w-[13ch] break-words font-display text-[clamp(2.3rem,4.2vw,3.4rem)] font-medium leading-[1.05] tracking-[-0.035em] text-foreground"
            >
              One system,{" "}
              <em className="font-normal italic text-brand">hung in full.</em>
            </h2>
            <p className="shrink-0 font-mono text-xs uppercase tracking-[0.16em] text-muted">
              Plate 01 — Catalogue note
            </p>
          </div>

          <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
            <div>
              <p className="max-w-[46ch] break-words text-pretty font-display text-[1.4rem] leading-[1.4] tracking-[-0.01em] text-foreground sm:text-[1.55rem]">
                {inventoryProject.summary}
              </p>
              <div className="mt-7">
                <Link
                  href={caseStudyHref}
                  className="inline-flex min-h-11 items-center gap-2 border-b border-control-line font-mono text-xs uppercase tracking-[0.14em] text-foreground transition-colors hover:border-brand hover:text-brand"
                >
                  Read the full case study
                  <Icon icon={ArrowRight} size={14} />
                </Link>
              </div>
            </div>

            <dl className="border-t border-line">
              {exhibitNotes.map((note) => (
                <div
                  key={note.label}
                  className="grid gap-2 border-b border-line py-5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-6"
                >
                  <dt className="font-mono text-xs uppercase tracking-[0.14em] text-brand">
                    {note.label}
                  </dt>
                  <dd className="max-w-[65ch] break-words text-pretty text-[0.95rem] leading-[1.65] text-muted">
                    {note.text}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="index-heading"
        className="wall-surface px-6 py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-content">
          <div className="flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-end sm:justify-between">
            <h2
              id="index-heading"
              className="break-words font-display text-[clamp(2.3rem,4.2vw,3.4rem)] font-medium leading-[1.05] tracking-[-0.035em] text-foreground"
            >
              Plan your visit
            </h2>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
              Index 02 — 05
            </p>
          </div>

          <ul
            role="list"
            className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4"
          >
            {indexEntries.map((entry) => (
              <li key={entry.href} className="bg-background">
                <Link
                  href={entry.href}
                  className="group flex h-full min-h-[12.5rem] flex-col justify-between p-6 transition-colors hover:bg-surface sm:p-7"
                >
                  <div>
                    <span
                      aria-hidden="true"
                      className="font-display text-2xl leading-none tracking-[-0.02em] text-brand"
                    >
                      {entry.folio}
                    </span>
                    <h3 className="mt-4 break-words font-display text-[1.65rem] font-medium leading-tight tracking-[-0.02em] text-foreground">
                      {entry.title}
                    </h3>
                    <p className="mt-3 max-w-[28ch] text-pretty text-sm leading-relaxed text-muted">
                      {entry.note}
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-foreground">
                    Open
                    <Icon
                      icon={ArrowRight}
                      size={13}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="closing-heading"
        className="border-t border-line bg-surface px-6 py-16 sm:py-20"
      >
        <div className="mx-auto grid w-full max-w-content gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
          <div>
            <h2
              id="closing-heading"
              className="max-w-[15ch] break-words font-display text-[clamp(2.4rem,4.6vw,3.7rem)] font-medium leading-[1.03] tracking-[-0.04em] text-foreground"
            >
              Turns manual work into{" "}
              <em className="font-normal italic text-brand">software.</em>
            </h2>
            <p className="mt-5 max-w-[58ch] break-words text-pretty text-base leading-[1.7] text-muted sm:text-lg">
              Open to full-time roles, contract projects, and collaborations.
              The résumé and the full case study are ready when you are.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:justify-end">
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center justify-center border border-foreground bg-foreground px-5 py-3 text-center font-mono text-xs uppercase tracking-[0.14em] text-background transition-colors hover:border-brand hover:bg-brand hover:text-brand-ink"
            >
              Start a conversation
            </Link>
            <Link
              href="/resume"
              className="inline-flex min-h-11 items-center justify-center border border-control-line px-5 py-3 text-center font-mono text-xs uppercase tracking-[0.14em] text-foreground transition-colors hover:bg-background"
            >
              Read the résumé
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
