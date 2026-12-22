import type { CompanyServiceRequest } from "@/features/requests/types";
import { COMPLETED_STATUS } from "@/features/requests/utils/service-request-status";

interface JobsCompletedChartProps {
  requests: CompanyServiceRequest[];
}

function localDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function JobsCompletedChart({ requests }: JobsCompletedChartProps) {
  const today = new Date();
  const buckets = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today);
    date.setHours(0, 0, 0, 0);
    date.setDate(today.getDate() - (6 - index));
    return {
      key: localDateKey(date),
      label: new Intl.DateTimeFormat("en", { weekday: "short" }).format(date),
      count: 0,
    };
  });
  const byDate = new Map(buckets.map((bucket) => [bucket.key, bucket]));

  requests.forEach((request) => {
    if (request.status !== COMPLETED_STATUS || !request.updatedAt) return;
    const updatedAt = new Date(request.updatedAt);
    if (Number.isNaN(updatedAt.getTime())) return;
    const bucket = byDate.get(localDateKey(updatedAt));
    if (bucket) bucket.count += 1;
  });

  const maxCount = Math.max(1, ...buckets.map((bucket) => bucket.count));
  const todayCount = buckets[buckets.length - 1]?.count ?? 0;

  return (
    <section
      aria-labelledby="jobs-completed-heading"
      className="mt-5 rounded-2xl border border-[var(--border-muted)] bg-white p-6 dark:border-white/10 dark:bg-black sm:p-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="jobs-completed-heading" className="text-[19px] font-bold tracking-tight text-brand-dark dark:text-white">
            Jobs completed, last 7 days
          </h2>
          <p className="mt-1 text-[13px] text-[var(--text-muted)] dark:text-white/50">
            Based on the last update recorded for each completed request.
          </p>
        </div>
        <p className="text-[13px] font-medium text-[var(--text-muted)] dark:text-white/50">
          Today so far: <span className="font-bold text-brand-dark dark:text-white">{todayCount}</span>
        </p>
      </div>

      <div
        role="img"
        aria-label={`Completed jobs over the last seven days: ${buckets.map((bucket) => `${bucket.label} ${bucket.count}`).join(", ")}`}
        className="mt-6 grid h-[190px] grid-cols-7 items-end gap-3 sm:gap-5"
      >
        {buckets.map((bucket, index) => {
          const height = bucket.count ? Math.max(12, (bucket.count / maxCount) * 148) : 8;
          const isToday = index === buckets.length - 1;

          return (
            <div key={bucket.key} className="flex h-full min-w-0 flex-col items-center justify-end gap-2">
              <div className="flex h-[154px] w-full items-end justify-center">
                <div
                  title={`${bucket.label}: ${bucket.count} completed`}
                  className={`w-full max-w-[96px] rounded-t-lg transition-[height] duration-300 ${
                    isToday ? "bg-brand-red" : "bg-white dark:bg-white/15"
                  }`}
                  style={{ height: `${height}px` }}
                />
              </div>
              <span className="text-xs font-medium text-[var(--text-muted)] dark:text-white/50">{bucket.label}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
