import type { LucideIcon } from "lucide-react";
import { cn } from "@/utils/cn";

interface EmployeeStatCardProps {
  title: string;
  value: string | number;
  helper: string;
  trend: string;
  icon: LucideIcon;
  tone: "positive" | "info" | "muted" | "danger";
}

const toneClasses = {
  positive: {
    icon: "group-hover:border-[var(--border-muted)] group-hover:text-[var(--text-muted)]",
    trend: "bg-white text-[var(--text-muted)]",
  },
  info: {
    icon: "group-hover:border-brand-red/25 group-hover:text-brand-red",
    trend: "bg-white text-brand-red",
  },
  muted: {
    icon: "group-hover:border-[var(--border-muted)] group-hover:text-[var(--text-muted)]",
    trend: "bg-white text-[var(--text-muted)]",
  },
  danger: {
    icon: "group-hover:border-brand-red group-hover:text-brand-red",
    trend: "bg-white text-brand-red",
  },
};

export function EmployeeStatCard({
  title,
  value,
  helper,
  icon: Icon,
  tone,
}: EmployeeStatCardProps) {
  return (
    <section className="group rounded-xl border border-[var(--border-muted)] bg-white p-5 shadow-card transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(0,0,0,0.08)] dark:border-white/10 dark:bg-black">
      <div className="flex items-start justify-between gap-4">
        <p className="text-sm font-extrabold text-brand-dark dark:text-white">
          {title}
        </p>
        <span
          className={cn(
            "flex size-8 items-center justify-center rounded-lg border border-[var(--border-muted)] text-[var(--text-muted)] transition dark:border-white/10",
            toneClasses[tone].icon,
          )}
        >
          <Icon className="size-4" />
        </span>
      </div>
      <div className="mt-8 flex items-end justify-between gap-3">
        <p className="text-2xl font-bold leading-none tracking-tight text-brand-dark dark:text-white">
          {value}
        </p>
        <div className="text-right">
          <p className="mt-1 text-[10px] font-semibold text-[var(--text-muted)] dark:text-white/50">
            {helper}
          </p>
        </div>
      </div>
    </section>
  );
}
