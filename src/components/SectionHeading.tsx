import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  description,
  center = true,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <div
          className={
            center
              ? "inline-flex items-center justify-center gap-2.5"
              : "inline-flex items-center gap-2.5"
          }
        >
          <span className="h-0.5 w-6 bg-primary" aria-hidden="true" />
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">
            {eyebrow}
          </p>
        </div>
      )}
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-[2.75rem] leading-[1.1]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base text-muted-foreground sm:text-lg leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
