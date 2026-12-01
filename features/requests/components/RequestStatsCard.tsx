import type { LucideIcon } from "lucide-react";

interface RequestStatsCardProps {
  title: string;
  value: string;
  helper: string;
  icon: LucideIcon;

}

export function RequestStatsCard({
  title,
  value,
  helper,
  icon: Icon,

}: RequestStatsCardProps) {
  return (
    <section className="group rounded-2xl border border-[var(--border-muted)] bg-white p-6 transition-colors hover:border-[var(--border-muted)] dark:border-white/10 dark:bg-black">
      <div className="flex items-start justify-between gap-4">
        <p className="text-sm font-semibold text-[var(--text-muted)] dark:text-white/65">
          {title}
        </p>
        <span className="flex size-9 items-center justify-center rounded-xl bg-white text-brand-red dark:bg-white/10">
          <Icon className="size-4" />
        </span>
      </div>
      <div className="mt-5 flex items-end justify-between gap-3">
        <p className="text-[30px] font-bold leading-none tracking-tight text-brand-dark dark:text-white">
          {value}
        </p>
        <div className="text-right">
          
          <p className="mt-2 text-[13px] font-medium text-[var(--text-muted)] dark:text-white/50">
            {helper}
          </p>
        </div>
      </div>
    </section>
  );
}
