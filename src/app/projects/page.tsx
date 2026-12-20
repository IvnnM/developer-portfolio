import type { Metadata } from "next";
import ProjectCard from "@/components/projects/ProjectCard";
import {
  capstoneCaseStudy,
  capstoneProject,
  inventoryProject,
  inventoryProjectTrackingCaseStudy,
  projects,
  type ProjectPreviewImage,
} from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Projects | Personal Developer Portfolio",
  description:
    "Selected full-stack projects, including a centralized inventory and project tracking system.",
};

const projectImages: Record<string, ProjectPreviewImage | undefined> = {
  [inventoryProject.slug]: inventoryProjectTrackingCaseStudy.previews[0].image,
  [capstoneProject.slug]: capstoneCaseStudy.previews[0].image,
};

export default function ProjectsPage() {
  return (
    <section
      aria-labelledby="projects-heading"
      className="wall-surface flex flex-1 flex-col px-6 py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-content">
        <header className="motion-safe:animate-hero-reveal">
          <div className="flex flex-col gap-5 border-b border-line pb-7 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
            <div className="min-w-0">
              <h1
                id="projects-heading"
                className="break-words text-balance font-display text-[clamp(2.75rem,6vw,4.25rem)] font-medium leading-[1.0] tracking-[-0.04em] text-foreground"
              >
                Projects
              </h1>
              <p className="mt-5 max-w-2xl break-words text-pretty text-lg leading-[1.65] text-muted">
                A closer look at the systems I have helped build, refine, and
                deploy for practical business workflows.
              </p>
            </div>
            <p className="shrink-0 font-mono text-xs uppercase tracking-[0.16em] text-muted">
              Selected work
            </p>
          </div>
        </header>

        <div className="mt-10 flex flex-col gap-6 sm:mt-12">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              image={projectImages[project.slug]}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
