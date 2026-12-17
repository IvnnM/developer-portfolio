import type { ReactNode } from "react";
import type { ProjectPreview, ProjectPreviewImage } from "@/data/portfolio";

const chartBars = [
  "h-2/5",
  "h-3/5",
  "h-1/3",
  "h-3/4",
  "h-1/2",
  "h-4/5",
  "h-2/3",
] as const;

function BrowserFrame({ children }: { children: ReactNode }) {
  return (
    <div className="frame-mat p-3.5 pb-6 sm:p-4 sm:pb-7">
      <div className="relative aspect-[16/10] overflow-hidden border border-paper-ink bg-surface p-4 sm:p-5">
        <div aria-hidden="true" className="flex items-center justify-between gap-3">
          <div className="flex gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-foreground/20" />
            <span className="h-1.5 w-1.5 rounded-full bg-foreground/15" />
            <span className="h-1.5 w-1.5 rounded-full bg-foreground/10" />
          </div>
          <span className="border border-line bg-background px-2 py-0.5 font-mono text-xs uppercase tracking-[0.18em] text-muted">
            Preview
          </span>
        </div>
        <div aria-hidden="true" className="mt-3 h-[calc(100%-2.25rem)]">
          {children}
        </div>
      </div>
    </div>
  );
}

function ScreenshotFrame({ image }: { image: ProjectPreviewImage }) {
  return (
    <div className="frame-mat p-3 pb-6 sm:p-3.5 sm:pb-7">
      <div className="overflow-hidden border border-paper-ink bg-paper">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading="lazy"
          decoding="async"
          className="h-auto w-full"
        />
      </div>
    </div>
  );
}

function DashboardMock() {
  return (
    <div className="grid h-full grid-cols-[0.34fr_1fr] gap-2 sm:gap-3">
      <div className="flex flex-col border border-line bg-background p-2.5">
        <div className="h-1.5 w-3/4 rounded-full bg-foreground/20" />
        <div className="mt-3 space-y-2">
          {["w-full", "w-2/3", "w-4/5", "w-1/2"].map((width, index) => (
            <div
              key={width}
              className={`h-1.5 rounded-full ${width} ${
                index === 0 ? "bg-accent/50" : "bg-foreground/10"
              }`}
            />
          ))}
        </div>
        <div className="mt-auto h-10 border border-line bg-surface" />
      </div>

      <div className="flex min-h-0 flex-col gap-2 sm:gap-3">
        <div className="grid grid-cols-3 gap-2">
          {[0, 1, 2].map((card) => (
            <div
              key={card}
              className="border border-line bg-background p-2"
            >
              <div className="h-1 w-2/3 rounded-full bg-foreground/15" />
              <div
                className={`mt-2 h-2.5 ${
                  card === 1 ? "w-1/2 bg-accent/45" : "w-2/3 bg-foreground/15"
                }`}
              />
            </div>
          ))}
        </div>

        <div className="flex min-h-0 flex-1 items-end gap-1.5 border border-line bg-background p-2.5">
          {chartBars.map((height, index) => (
            <div
              key={height}
              className={`flex-1 ${height} ${
                index === 5 ? "bg-accent/50" : "bg-foreground/15"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function PlaceholderFrame() {
  return (
    <BrowserFrame>
      <DashboardMock />
    </BrowserFrame>
  );
}

export default function ProjectVisualPlaceholder({
  preview,
}: {
  preview: ProjectPreview;
}) {
  const titleId = `preview-${preview.id}-title`;

  return (
    <figure aria-labelledby={titleId} className="flex min-w-0 flex-col">
      {preview.image ? (
        <ScreenshotFrame image={preview.image} />
      ) : (
        <PlaceholderFrame />
      )}

      <figcaption className="flex flex-1 flex-col px-0.5 pt-4">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-brand">
          {preview.image ? "Project screenshot" : "Preview placeholder"}
        </p>
        <p
          id={titleId}
          className="mt-2 break-words font-display text-[1.25rem] font-medium leading-snug tracking-[-0.01em] text-foreground"
        >
          {preview.title}
        </p>
        <p className="mt-2 max-w-[46ch] text-sm leading-relaxed text-muted">
          {preview.description}
        </p>
        <p className="mt-4 border-t border-line pt-3 text-xs leading-relaxed text-muted">
          {preview.image
            ? "Captured from the public demo."
            : "Illustrative layout only — not an actual application screenshot. Sanitized screenshots will replace this preview."}
        </p>
      </figcaption>
    </figure>
  );
}
