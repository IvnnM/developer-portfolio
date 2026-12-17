import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { ExternalLink } from "lucide-react";

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/IvnnM" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/medrano-ivan/" },
] as const;

export default function SiteFooter() {
  return (
    <footer className="border-t border-line bg-background px-6">
      <div className="mx-auto max-w-content py-8 sm:py-10">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-sans text-sm font-medium tracking-tight text-foreground">
              Ivan Medrano
            </p>
            <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-muted">
              Turns manual work into software.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-[0.14em]">
            {SOCIALS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex min-h-11 items-center gap-2 text-muted transition-colors hover:text-foreground"
              >
                {label}
                <Icon icon={ExternalLink} size={14} className="text-muted" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-5 font-mono text-xs uppercase tracking-[0.14em] text-muted">
          <Link
            href="/resume"
            className="inline-flex min-h-11 items-center text-muted transition-colors hover:text-foreground"
          >
            Résumé
          </Link>
          <span aria-hidden="true" className="h-3 w-px bg-line" />
          <p>© 2026 Ivan Medrano</p>
          <span aria-hidden="true" className="hidden h-3 w-px bg-line sm:block" />
          <p className="text-foreground">Full-Stack Developer</p>
        </div>
      </div>
    </footer>
  );
}
