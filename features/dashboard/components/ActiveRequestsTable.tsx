import Link from "next/link";
import { StatusBadge } from "@/features/requests/components/StatusBadge";
import type { CompanyServiceRequest } from "@/features/requests/types";
import {
  getMechanicLabel,
  getServiceRequestHref,
} from "@/features/requests/utils/service-request-filters";
import { isOpenServiceRequest } from "@/features/requests/utils/service-request-status";
import { formatDate } from "@/lib/date-format";

interface ActiveRequestsTableProps {
  requests: CompanyServiceRequest[];
  isLoading?: boolean;
}

const MAX_ROWS = 6;

export function ActiveRequestsTable({ requests, isLoading = false }: ActiveRequestsTableProps) {
  const activeRequests = requests.filter((request) => isOpenServiceRequest(request.status)).slice(0, MAX_ROWS);

  return (
    <section className="dashboard-table-shell">
      <div className="flex flex-wrap items-center gap-4 px-6 pb-3 pt-6">
        <h3 className="mr-auto text-[19px] font-bold tracking-tight dark:text-white">Active Requests</h3>
        <Link
          href="/requests"
          className="flex h-9 items-center rounded-lg px-2 text-[13px] font-semibold text-[var(--text-muted)] underline-offset-4 transition hover:text-brand-red hover:underline dark:text-white/70"
        >
          See all
        </Link>
      </div>

      <div className="overflow-x-auto px-4 pb-4 sm:px-6">
        <table className="dashboard-data-table min-w-[700px]">
          <caption className="sr-only">Active Service Requests</caption>
          <thead>
            <tr>
              {["Customer", "Service", "Assigned Mechanic", "Date", "Status"].map((heading) => (
                <th key={heading} scope="col" className="px-5 py-5">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              Array.from({ length: 4 }).map((_, index) => (
                <tr key={index} className="border-t border-[var(--border-muted)] dark:border-white/10">
                  {Array.from({ length: 5 }).map((__, cellIndex) => (
                    <td key={cellIndex} className="px-5 py-4">
                      <div className="h-4 animate-pulse rounded bg-[var(--surface-subtle)] dark:bg-white/10" />
                    </td>
                  ))}
                </tr>
              ))
            ) : activeRequests.length ? (
              activeRequests.map((request) => (
                <tr key={request.id}>
                  <td className="px-5 py-4">
                    <Link
                      href={getServiceRequestHref(request)}
                      className="rounded font-extrabold underline-offset-4 hover:text-brand-red hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red dark:text-white"
                    >
                      {request.customerName ?? request.reference}
                    </Link>
                    <p className="text-xs text-[var(--text-muted)]">{request.location ?? request.reference}</p>
                  </td>
                  <td className="px-5 py-4">
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-extrabold text-[var(--text-muted)]">
                      {request.serviceName ?? "Not available"}
                    </span>
                  </td>
                  <td className="px-5 py-4 font-extrabold dark:text-white/80">{getMechanicLabel(request)}</td>
                  <td className="px-5 py-4 dark:text-white/70">{formatDate(request.date)}</td>
                  <td className="px-5 py-4">
                    <StatusBadge status={request.status} />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-5 py-10 text-center text-sm font-semibold text-[var(--text-muted)]">
                  No active requests found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
