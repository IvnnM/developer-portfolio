"use client";

import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import Link from "next/link";
import ThemeToggle from "@/components/theme/ThemeToggle";
import Icon from "@/components/ui/Icon";
import { Menu, X } from "lucide-react";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

function MobileNavigationLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <ul className="flex flex-col font-mono text-xs uppercase tracking-[0.14em]">
      {navigationLinks.map((link) => {
        const isCurrent = pathname === link.href;

        return (
          <li key={link.href} className="border-b border-line last:border-b-0">
            <Link
              href={link.href}
              onClick={onNavigate}
              aria-current={isCurrent ? "page" : undefined}
              className={`flex min-h-11 items-center py-2 transition-colors ${
                isCurrent
                  ? "text-foreground"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {link.label}
            </Link>
          </li>
        );
      })}

      <li className="border-b border-line last:border-b-0">
        <Link
          href="/resume"
          onClick={onNavigate}
          aria-current={pathname === "/resume" ? "page" : undefined}
          className={`flex min-h-11 items-center py-2 transition-colors ${
            pathname === "/resume"
              ? "text-foreground"
              : "text-muted hover:text-foreground"
          }`}
        >
          Résumé
        </Link>
      </li>
    </ul>
  );
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  function handleEscape(event: React.KeyboardEvent) {
    if (event.key === "Escape" && isMenuOpen) {
      closeMenu();
      menuButtonRef.current?.focus();
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-background px-6">
      <div className="mx-auto flex max-w-content flex-wrap items-center justify-between gap-x-8 gap-y-3 py-3.5">
        <Link
          href="/"
          className="group min-w-0 break-words py-1 leading-none text-foreground"
          aria-label="Ivan Medrano"
        >
          <span className="block font-sans text-xs font-semibold uppercase tracking-[0.22em] transition-colors group-hover:text-brand">
            Ivan Medrano
          </span>
          <span className="mt-1.5 block font-mono text-xs uppercase tracking-[0.15em] text-muted">
            Full-stack developer
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:block">
          <ul className="flex items-center gap-7 font-mono text-xs uppercase tracking-[0.16em]">
            {navigationLinks.map((link) => {
              const isCurrent = pathname === link.href;

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`inline-block border-b py-1 transition-colors ${
                      isCurrent
                        ? "border-brand text-foreground"
                        : "border-transparent text-muted hover:text-foreground"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex flex-wrap items-center justify-end gap-2 sm:gap-3 lg:ml-0">
          <Link
            href="/resume"
            aria-current={pathname === "/resume" ? "page" : undefined}
            className={`hidden min-h-11 items-center px-2 font-mono text-xs uppercase tracking-[0.16em] transition-colors hover:text-foreground lg:inline-flex ${
              pathname === "/resume" ? "text-foreground" : "text-muted"
            }`}
          >
            Résumé
          </Link>

          {/* Theme control */}
          <ThemeToggle />

          {/* Mobile toggle */}
          <button
            ref={menuButtonRef}
            type="button"
            data-js-only="mobile-menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-control-line text-foreground transition-colors hover:bg-surface lg:hidden"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((previous) => !previous)}
            onKeyDown={handleEscape}
          >
            <Icon
              icon={isMenuOpen ? X : Menu}
              size={18}
              className="text-foreground"
            />
            <span className="sr-only">
              {isMenuOpen ? "Close menu" : "Open menu"}
            </span>
          </button>
        </div>
      </div>

      {/*
       * JavaScript-enhanced mobile navigation. It stays mounted so the
       * toggle's aria-controls target always exists, and `hidden` keeps it
       * out of the accessibility tree while closed.
       */}
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!isMenuOpen}
        className="mx-auto mt-4 max-w-content border-t border-line pb-3 pt-2 lg:hidden"
        onKeyDown={handleEscape}
      >
        <MobileNavigationLinks onNavigate={closeMenu} />
      </nav>

      {/*
       * No-JavaScript fallback. With scripting enabled the browser exposes
       * this content only as text, so assistive technology never sees a
       * duplicate navigation. The style hides controls that require JS.
       */}
      <noscript>
        <style>{`[data-js-only]{display:none!important}`}</style>
        <nav
          aria-label="Primary navigation"
          className="mx-auto mt-4 max-w-content border-t border-line pb-3 pt-2 lg:hidden"
        >
          <MobileNavigationLinks />
        </nav>
      </noscript>
    </header>
  );
}
