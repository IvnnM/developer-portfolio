import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { ArrowRight } from "lucide-react";
import type { Project, ProjectPreviewImage } from "@/data/portfolio";
import ProjectDemoLink from "./ProjectDemoLink";

export default function ProjectCard({
  project,
  image,
  index = 0,
}: {
  project: Project;
  image?: ProjectPreviewImage;
  index?: number;
}) {
  const titleId = `project-${project.slug}-title`;
  const ordinal = String(index + 1).padStart(2, "0");

  return (
    <article
      aria-labelledby={titleId}
      className="relative overflow-hidden border border-line bg-background"
    >
      <div
        className={
          image
            ? "grid lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]"
            : ""
        }
      >
        {image ? (
          <figure className="flex items-center border-b border-line bg-surface p-6 sm:p-8 lg:border-b-0 lg:border-r">
            <div className="w-full">
              <div className="frame-mat p-3.5 pb-6 sm:p-4 sm:pb-7">
                <div className="aspect-[4/3] overflow-hidden border border-paper-ink bg-paper">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
              <figcaption className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-muted">
                Live dashboard, public demo
              </figcaption>
            </div>
          </figure>
        ) : null}

        <div className="flex min-w-0 flex-col p-6 sm:p-8 lg:p-10">
          <div className="flex items-baseline gap-4">
            <span
              aria-hidden="true"
              className="font-display text-[2.4rem] font-normal leading-[0.8] tracking-[-0.04em] text-brand"
            >
              {ordinal}
            </span>
            <div className="min-w-0">
              <h2
                id={titleId}
                className="break-words text-balance font-display text-[clamp(1.85rem,3vw,2.5rem)] font-medium leading-[1.05] tracking-[-0.03em] text-foreground"
              >
                {project.title}
              </h2>
              <p className="mt-2 break-words font-mono text-xs uppercase tracking-[0.14em] text-muted">
                {project.organization}
              </p>
            </div>
          </div>

          <p className="mt-5 max-w-[65ch] break-words text-pretty text-base leading-[1.7] text-muted sm:text-[1.05rem]">
            {project.summary}
          </p>

          <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ProjectDemoLink title={project.title} href={project.demoUrl} />
            <Link
              href={`/projects/${project.slug}`}
              className={`inline-flex min-h-11 w-full items-center justify-center gap-2 px-5 py-3 text-center font-mono text-xs uppercase tracking-[0.14em] transition-colors sm:w-auto ${
                project.demoUrl
                  ? "border border-control-line text-foreground hover:bg-surface"
                  : "border border-foreground bg-foreground text-background hover:border-brand hover:bg-brand hover:text-brand-ink"
              }`}
            >
              Read the case study{" "}
              <span className="sr-only">for {project.title}</span>
              <Icon
                icon={ArrowRight}
                size={14}
                className={
                  project.demoUrl ? "text-foreground" : "text-background"
                }
              />
            </Link>
          </div>

          <div className="mt-10 border-t border-line pt-5">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
              Technologies
            </h3>
            <ul
              aria-label={`Technologies used in ${project.title}`}
              role="list"
              className="mt-4 flex flex-wrap gap-2"
            >
              {project.technologies.map((technology) => (
                <li
                  key={technology}
                  className="max-w-full break-words border border-skill-border bg-surface px-2.5 py-1 font-mono text-xs uppercase leading-normal tracking-[0.06em] text-foreground"
                >
                  {technology}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
}
