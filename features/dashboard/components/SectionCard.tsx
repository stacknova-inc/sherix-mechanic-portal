import { useId } from "react";
import { cn } from "@/utils/cn";

interface SectionCardProps {
  title: string;
  description?: string;
  /** Rendered next to the title, e.g. a SampleDataBadge. */
  badge?: React.ReactNode;
  actions?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  /** Removes body padding for edge-to-edge tables. */
  flush?: boolean;
}

export function SectionCard({
  title,
  description,
  badge,
  actions,
  children,
  className,
  flush = false,
}: SectionCardProps) {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className={cn(
        "rounded-2xl border border-[var(--border-muted)] bg-white dark:border-white/10 dark:bg-black",
        className,
      )}
    >
      <div className="flex flex-col gap-3 border-b border-[var(--border-muted)] px-6 py-5 dark:border-white/10 sm:flex-row sm:items-center">
        <div className="mr-auto min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 id={headingId} className="text-[17px] font-bold tracking-tight text-brand-dark dark:text-white">
              {title}
            </h2>
            {badge}
          </div>
          {description ? (
            <p className="mt-1 text-[13px] font-medium text-[var(--text-muted)]">{description}</p>
          ) : null}
        </div>
        {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
      </div>
      <div className={flush ? undefined : "p-6"}>{children}</div>
    </section>
  );
}
