import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { ExternalLink } from "lucide-react";

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/IvnnM" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/medrano-ivan/" },
] as const;

export default function SiteFooter() {
  return (
    <footer className="border-t border-line px-6">
      <div className="mx-auto max-w-content py-8">
        <p className="text-sm text-muted">Ivan Medrano</p>

        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm sm:mt-6">
          {SOCIALS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 text-muted transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
            >
              {label}
              <Icon icon={ExternalLink} size={16} className="text-muted" />
            </a>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4 text-sm sm:mt-8">
          <Link
            href="/resume"
            className="text-muted underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
          >
            Résumé
          </Link>
          <span aria-hidden="true" className="h-4 w-px bg-line" />
          <p className="text-sm text-muted">© 2026 Ivan Medrano</p>
        </div>
      </div>
    </footer>
  );
}
