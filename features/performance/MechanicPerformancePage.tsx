"use client";

import { useMemo } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { EmptyState } from "@/features/dashboard/components/EmptyState";
import { fieldClassName, fieldLabelClassName } from "@/features/dashboard/components/form-styles";
import { PageHeader } from "@/features/dashboard/components/PageHeader";
import { QueryErrorState } from "@/features/dashboard/components/QueryErrorState";
import { DashboardShell } from "@/features/dashboard/layouts/DashboardShell";
import { MechanicPerformanceTable } from "@/features/performance/components/MechanicPerformanceTable";
import { PerformanceInsightsSection } from "@/features/performance/components/PerformanceInsightsSection";
import {
  PERFORMANCE_PERIODS,
  buildMechanicPerformance,
  buildPerformanceDrillDownHref,
  formatRate,
  getPeriodLabel,
  getPeriodRange,
  parsePerformancePeriod,
  type PerformanceScope,
} from "@/features/performance/utils/mechanic-performance";
import { useCompanyServiceRequests } from "@/features/requests/hooks/useCompanyServiceRequests";
import {
  getDistinctOptions,
  getMechanicKey,
  getMechanicLabel,
} from "@/features/requests/utils/service-request-filters";
import {
  CANCELLED_STATUS,
  COMPLETED_STATUS,
} from "@/features/requests/utils/service-request-status";

function SummaryTile({
  title,
  value,
  href,
  linkLabel,
}: {
  title: string;
  value: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <section className="rounded-xl border border-[var(--border-muted)] bg-white p-5 shadow-card dark:border-white/10 dark:bg-black">
      <h2 className="text-sm font-extrabold text-brand-dark dark:text-white">{title}</h2>
      <p className="mt-6 text-2xl font-bold tracking-tight text-brand-dark dark:text-white">{value}</p>
      {href ? (
        <Link
          href={href}
          className="mt-3 inline-block rounded text-xs font-extrabold text-brand-red underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
        >
          {linkLabel}
        </Link>
      ) : null}
    </section>
  );
}

export function MechanicPerformancePage() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const period = parsePerformancePeriod(searchParams.get("period"));
  const mechanic = searchParams.get("mechanic")?.trim() ?? "";
  const periodLabel = getPeriodLabel(period);
  const requestsQuery = useCompanyServiceRequests();
  const requests = requestsQuery.data;

  const scope = useMemo<PerformanceScope>(
    () => ({ ...getPeriodRange(period), mechanic }),
    [period, mechanic],
  );
  const summary = useMemo(
    () => (requests ? buildMechanicPerformance(requests, scope) : null),
    [requests, scope],
  );
  const mechanicOptions = useMemo(
    () =>
      requests
        ? getDistinctOptions(requests, getMechanicKey, getMechanicLabel)
        : [],
    [requests],
  );
  const selectedMechanicName = mechanicOptions.find((option) => option.value === mechanic)?.label;
  const scopeDescription = `${periodLabel} · ${selectedMechanicName ?? "All mechanics"}`;

  function updateParams(next: { period?: string; mechanic?: string }) {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(next).forEach(([key, value]) => {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });

    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  return (
    <DashboardShell>
      <PageHeader
        title="Mechanic Performance"
        description="Service Request outcomes for mechanics assigned to your company."
      />

      <fieldset className="dashboard-filter-panel mb-8 grid gap-4 sm:grid-cols-2 lg:max-w-[680px]">
        <legend className="sr-only">Performance filters</legend>
        <div>
          <label htmlFor="performance-period" className={fieldLabelClassName}>
            Period
          </label>
          <select
            id="performance-period"
            value={period}
            onChange={(event) => updateParams({ period: event.target.value })}
            className={fieldClassName}
          >
            {PERFORMANCE_PERIODS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="performance-mechanic" className={fieldLabelClassName}>
            Mechanic
          </label>
          <select
            id="performance-mechanic"
            value={mechanic}
            onChange={(event) => updateParams({ mechanic: event.target.value })}
            className={fieldClassName}
          >
            <option value="">All mechanics</option>
            {mechanicOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </fieldset>

      {requestsQuery.isLoading ? (
        <div role="status" className="grid gap-4 md:grid-cols-3">
          <span className="sr-only">Loading mechanic performance…</span>
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} aria-hidden="true" className="h-36 animate-pulse rounded-xl bg-white dark:bg-white/10" />
          ))}
        </div>
      ) : requestsQuery.isError ? (
        <QueryErrorState
          error={requestsQuery.error}
          subject="mechanic performance"
          onRetry={() => void requestsQuery.refetch()}
        />
      ) : summary ? (
        <div className="space-y-8">
          <div className="grid gap-4 md:grid-cols-3" aria-label={`Totals, ${scopeDescription}`}>
            <SummaryTile
              title={`Completed Service Requests — ${periodLabel}`}
              value={summary.totals.completed.toLocaleString()}
              href={buildPerformanceDrillDownHref(scope, COMPLETED_STATUS)}
              linkLabel="View completed Service Requests"
            />
            <SummaryTile
              title={`Cancelled Service Requests — ${periodLabel}`}
              value={summary.totals.cancelled.toLocaleString()}
              href={buildPerformanceDrillDownHref(scope, CANCELLED_STATUS)}
              linkLabel="View cancelled Service Requests"
            />
            
          </div>

          <section
            aria-labelledby="mechanic-breakdown-heading"
            className="dashboard-table-shell"
          >
            <div className="border-b border-[var(--border-muted)] px-5 py-4 dark:border-white/10">
              <h2 id="mechanic-breakdown-heading" className="text-lg font-extrabold text-brand-dark dark:text-white">
                Service Request outcomes by mechanic
              </h2>
              <p className="text-xs font-semibold text-[var(--text-muted)]">{scopeDescription}</p>
            </div>
            {summary.rows.length ? (
              <MechanicPerformanceTable rows={summary.rows} scope={scope} periodLabel={periodLabel} />
            ) : (
              <div className="p-5">
                <EmptyState
                  title="No assigned Service Requests in this period"
                  description="Choose a longer period or a different mechanic to see performance."
                />
              </div>
            )}
            {summary.unassigned > 0 ? (
              <p className="border-t border-[var(--border-muted)] px-5 py-3 text-xs font-semibold text-[var(--text-muted)] dark:border-white/10">
                {summary.unassigned.toLocaleString()} Service Request{summary.unassigned === 1 ? "" : "s"} in this
                period {summary.unassigned === 1 ? "has" : "have"} no assigned mechanic and{" "}
                {summary.unassigned === 1 ? "is" : "are"} counted in the totals only.
              </p>
            ) : null}
          </section>

         
        </div>
      ) : null}

      {/* Independent of the Service Request query so one failing does not hide the other. */}
      <div className="mt-8">
        <PerformanceInsightsSection
          from={scope.from}
          to={scope.to}
          mechanicId={mechanic}
          periodLabel={periodLabel}
          scopeDescription={scopeDescription}
        />
      </div>
    </DashboardShell>
  );
}
