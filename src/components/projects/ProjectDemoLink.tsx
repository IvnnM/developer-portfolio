import Icon from "@/components/ui/Icon";
import { ExternalLink } from "lucide-react";

const BASE_CLASSES =
  "inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg px-6 py-3 text-center text-sm font-medium sm:w-auto";

interface ProjectDemoLinkProps {
  title: string;
  href?: string;
}

export default function ProjectDemoLink({
  title,
  href,
}: ProjectDemoLinkProps) {
  if (!href) {
    return (
      <button
        type="button"
        disabled
        aria-label={`Live demo for ${title} coming soon`}
        className={`${BASE_CLASSES} cursor-not-allowed border border-line bg-surface text-muted`}
      >
        Live Demo
        <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.15em]">
          Coming Soon
        </span>
      </button>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={`Live demo for ${title}`}
      className={`${BASE_CLASSES} bg-brand text-brand-ink transition-colors hover:bg-brand/90`}
    >
      Live Demo
      <Icon icon={ExternalLink} size={16} className="text-brand-ink" />
    </a>
  );
}
