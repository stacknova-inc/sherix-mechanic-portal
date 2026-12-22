import type { LucideIcon } from "lucide-react";
import { cn } from "@/utils/cn";

interface StatCardProps {
  label: string;
  value: string | number;
  helper?: string;
  trend?: string;
  icon: LucideIcon;
  valueClassName?: string;
}

export function StatCard({
  label,
  value,
  helper,
  trend,
  icon: Icon,
  valueClassName = "text-brand-dark",
}: StatCardProps) {
  return (
    <section className="group rounded-2xl border border-[var(--border-muted)] bg-white p-6 transition duration-200 hover:border-[var(--border-muted)] dark:border-white/10 dark:bg-black">
      <div className="flex items-start justify-between gap-4">
        <p className="text-[14px] font-semibold text-[var(--text-muted)] dark:text-white/65">
          {label}
        </p>
        <span className="flex size-9 items-center justify-center rounded-xl bg-white text-brand-red dark:bg-white/10">
          <Icon className="size-4" />
        </span>
      </div>
      <div className="mt-5 flex items-end justify-between gap-3">
        <p
          className={cn(
            "text-[32px] font-bold leading-none tracking-tight dark:text-white",
            valueClassName,
          )}
        >
          {value}
        </p>
      </div>
      {helper || trend ? (
        <p className="mt-3 text-[13px] font-medium text-[var(--text-muted)] dark:text-white/50">
          {trend ? <span className="mr-1 font-semibold text-brand-red">{trend}</span> : null}{helper}
        </p>
      ) : null}
    </section>
  );
}
