import type { ReactNode } from "react";

interface SectionHeadingProps {
  title: string;
  eyebrow: string;
  description?: string;
  action?: ReactNode;
  headingId?: string;
  wordReveal?: boolean;
}

export function SectionHeading({
  title,
  eyebrow,
  description,
  action,
  headingId,
  wordReveal = false,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="grid max-w-2xl gap-3">
        <div className="flex items-center gap-2">
          <span
            className="size-1.5 rounded-full bg-kumo-brand"
            aria-hidden="true"
          />
          <span className="font-mono text-xs text-kumo-subtle">{eyebrow}</span>
        </div>
        <h2
          id={headingId}
          className="text-2xl font-semibold text-kumo-strong sm:text-3xl"
          data-word-reveal={wordReveal ? "true" : undefined}
        >
          {title}
        </h2>
        {description ? (
          <p
            className="text-base leading-6 text-kumo-subtle"
            data-word-reveal={wordReveal ? "true" : undefined}
          >
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
