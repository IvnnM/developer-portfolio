import Icon from "@/components/ui/Icon";
import { ExternalLink } from "lucide-react";

const BASE_CLASSES =
  "inline-flex min-h-11 w-full items-center justify-center gap-2 px-5 py-3 text-center font-mono text-xs uppercase tracking-[0.14em] transition-colors sm:w-auto";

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
        <span className="border border-line px-2 py-0.5 font-mono text-xs uppercase tracking-[0.12em]">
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
      className={`${BASE_CLASSES} border border-foreground bg-foreground text-background hover:border-brand hover:bg-brand hover:text-brand-ink`}
    >
      Live Demo
      <Icon icon={ExternalLink} size={14} className="text-current" />
    </a>
  );
}
