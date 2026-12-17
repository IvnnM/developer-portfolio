"use client";

import { useState } from "react";
import Icon from "@/components/ui/Icon";
import {
  CheckCircle2,
  CircleAlert,
  Copy,
  ExternalLink,
  Loader2,
} from "lucide-react";

const EMAIL = "ivan.medrano.dev@gmail.com";
const GITHUB_URL = "https://github.com/IvnnM";
const LINKEDIN_URL = "https://www.linkedin.com/in/medrano-ivan/";

type CopyStatus = {
  kind: "idle" | "success" | "error";
  message: string;
};

export default function ContactPage() {
  const [copyStatus, setCopyStatus] = useState<CopyStatus>({
    kind: "idle",
    message: "",
  });
  const [isCopying, setIsCopying] = useState(false);

  async function handleCopyEmail() {
    setCopyStatus({ kind: "idle", message: "" });
    setIsCopying(true);

    if (!navigator.clipboard) {
      setCopyStatus({
        kind: "error",
        message: "Clipboard access is not available in this browser.",
      });
      setIsCopying(false);
      return;
    }

    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopyStatus({ kind: "success", message: "Email address copied." });
    } catch {
      setCopyStatus({
        kind: "error",
        message: "Failed to copy email address. Please copy it manually.",
      });
    } finally {
      setIsCopying(false);
    }
  }

  return (
    <section
      aria-labelledby="contact-heading"
      className="wall-surface flex flex-1 flex-col px-6 py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-content">
        <header className="motion-safe:animate-hero-reveal">
          <div className="grid gap-6 border-b border-line pb-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-end lg:gap-16">
            <div className="min-w-0">
              <h1
                id="contact-heading"
                className="break-words text-balance font-display text-[clamp(2.75rem,6vw,4.25rem)] font-medium leading-[1.0] tracking-[-0.04em] text-foreground"
              >
                Contact
              </h1>
              <p className="mt-4 font-display text-[clamp(1.6rem,3vw,2.2rem)] font-normal italic leading-tight text-brand">
                Let&apos;s connect.
              </p>
              <p className="mt-4 font-mono text-xs uppercase tracking-[0.16em] text-muted">
                Plate 05 — Contact
              </p>
            </div>
            <p className="max-w-[58ch] break-words text-pretty text-base leading-[1.7] text-muted sm:text-lg">
              {
                "I'm open to discussing opportunities, projects, and collaborations. Reach out by email or connect with me through my professional profiles."
              }
            </p>
          </div>
        </header>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-16">
          <div className="min-w-0">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
              Email
            </p>
            <a
              href={`mailto:${EMAIL}`}
              className="mt-4 inline-block max-w-full break-words font-display text-[clamp(1.55rem,3.6vw,2.85rem)] font-medium leading-[1.12] tracking-[-0.03em] text-foreground underline decoration-line decoration-1 underline-offset-[0.18em] transition-colors hover:text-brand hover:decoration-brand"
            >
              {EMAIL}
            </a>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={handleCopyEmail}
                disabled={isCopying}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 border border-foreground bg-foreground px-5 py-3 text-center font-mono text-xs uppercase tracking-[0.14em] text-background transition-colors hover:border-brand hover:bg-brand hover:text-brand-ink disabled:cursor-not-allowed disabled:border-line disabled:bg-surface disabled:text-muted sm:w-auto"
              >
                {isCopying ? "Copying…" : "Copy Email"}
                <Icon
                  icon={isCopying ? Loader2 : Copy}
                  size={14}
                  className={`text-current ${isCopying ? "motion-safe:animate-spin" : ""}`}
                />
              </button>
            </div>

            <p
              role="status"
              aria-live="polite"
              className={`mt-4 flex min-h-5 items-center gap-1.5 text-sm ${
                copyStatus.kind === "success"
                  ? "text-signal-success"
                  : copyStatus.kind === "error"
                    ? "text-signal-error"
                    : "text-muted"
              }`}
            >
              {copyStatus.kind === "success" ? (
                <Icon
                  icon={CheckCircle2}
                  size={14}
                  className="text-signal-success"
                />
              ) : copyStatus.kind === "error" ? (
                <Icon
                  icon={CircleAlert}
                  size={14}
                  className="text-signal-error"
                />
              ) : null}
              {copyStatus.message}
            </p>
          </div>

          <div className="border-t border-line pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
              Professional profiles
            </p>
            <div className="mt-4 flex flex-col gap-3">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex min-h-11 items-center justify-between gap-3 border border-control-line px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-foreground transition-colors hover:bg-surface"
              >
                GitHub
                <Icon
                  icon={ExternalLink}
                  size={14}
                  className="text-foreground"
                />
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex min-h-11 items-center justify-between gap-3 border border-control-line px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-foreground transition-colors hover:bg-surface"
              >
                LinkedIn
                <Icon
                  icon={ExternalLink}
                  size={14}
                  className="text-foreground"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
