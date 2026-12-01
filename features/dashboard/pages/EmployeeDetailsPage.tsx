"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ConfirmEmployeeStatusModal } from "@/features/dashboard/components/ConfirmEmployeeStatusModal";
import { DEFAULT_EMPLOYEE_AVATAR } from "@/features/dashboard/constants/employee-options";
import { DashboardShell } from "@/features/dashboard/layouts/DashboardShell";
import { useEmployee } from "@/features/dashboard/hooks/useEmployee";
import { useEmployeeStatus } from "@/features/dashboard/hooks/useEmployeeStatus";
import {
  formatDate,
  formatEmployeeStatus,
  getEmployeeStatusClasses,
  getSpecialtyClasses,
} from "@/features/dashboard/utils/employee-formatters";

interface EmployeeDetailsPageProps {
  employeeId: string;
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
        {label}
      </p>
      <p className="mt-1 text-sm font-semibold text-[var(--text-muted)] dark:text-white">
        {value}
      </p>
    </div>
  );
}

export function EmployeeDetailsPage({ employeeId }: EmployeeDetailsPageProps) {
  const router = useRouter();
  const { employee, isLoading, isError, error } = useEmployee(employeeId);
  const { deactivateEmployee, reactivateEmployee, isUpdatingStatus } = useEmployeeStatus();
  const [confirmSuspend, setConfirmSuspend] = useState(false);

  return (
    <DashboardShell>
      <button
        type="button"
        onClick={() => router.push("/employee")}
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-muted)] transition hover:text-brand-red dark:text-white/65"
      >
        <ArrowLeft size={16} />
        Back to Employees
      </button>

      {isLoading ? (
        <div className="rounded-lg border border-[var(--border-muted)] bg-white p-8 shadow-card dark:border-white/10 dark:bg-black">
          <div className="h-6 w-48 animate-pulse rounded bg-[var(--surface-subtle)] dark:bg-white/10" />
          <div className="mt-4 h-4 w-72 animate-pulse rounded bg-[var(--surface-subtle)] dark:bg-white/10" />
        </div>
      ) : isError || !employee ? (
        <div className="rounded-lg border border-brand-red/25 bg-brand-red/10 p-6 text-sm text-brand-red">
          {error instanceof Error
            ? error.message
            : "Unable to load this employee. Please try again."}
        </div>
      ) : (
        <div className="space-y-6">
          <section className="rounded-lg border border-[var(--border-muted)] bg-white p-6 shadow-card dark:border-white/10 dark:bg-black">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <img
                  src={employee.profilePhotoUrl || DEFAULT_EMPLOYEE_AVATAR}
                  alt={employee.fullName}
                  className="size-16 rounded-full object-cover"
                />
                <div>
                  <h1 className="text-2xl font-extrabold text-brand-dark dark:text-white">
                    {employee.fullName}
                  </h1>
                  <p className="text-sm text-[var(--text-muted)] dark:text-white/55">
                    {employee.email || "No email on file"}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={`inline-block w-fit rounded-full px-3 py-1 text-xs font-semibold ${getEmployeeStatusClasses(
                    employee.status,
                  )}`}
                >
                  {formatEmployeeStatus(employee.status)}
                </span>
                {employee.status === "ACTIVE" ? (
                  <button
                    type="button"
                    onClick={() => setConfirmSuspend(true)}
                    disabled={isUpdatingStatus}
                    className="rounded-md border border-brand-red/25 px-4 py-1.5 text-sm font-bold text-brand-red hover:bg-brand-red/10 disabled:opacity-50 dark:border-brand-red/25 dark:text-brand-red dark:hover:bg-brand-red"
                  >
                    Suspend
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => void reactivateEmployee(employee.id).catch(() => undefined)}
                    disabled={isUpdatingStatus}
                    className="rounded-md bg-brand-dark px-4 py-1.5 text-sm font-bold text-white hover:bg-black disabled:opacity-50"
                  >
                    {isUpdatingStatus ? "Saving..." : "Reactivate"}
                  </button>
                )}
              </div>
            </div>
          </section>

          <section className="rounded-lg border border-[var(--border-muted)] bg-white p-6 shadow-card dark:border-white/10 dark:bg-black">
            <h2 className="text-lg font-extrabold text-brand-dark dark:text-white">
              Contact &amp; Profile
            </h2>
            <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <DetailItem label="Phone Number" value={employee.phoneNumber || "N/A"} />
              <DetailItem label="Date of Birth" value={formatDate(employee.dateOfBirth) ?? "N/A"} />
              <DetailItem label="Experience Level" value={employee.experienceLevel} />
              <DetailItem label="Service Requests Completed" value={String(employee.jobsCompleted)} />
              <DetailItem label="Onboarded" value={formatDate(employee.onboardedDate) ?? "N/A"} />
              <DetailItem
                label="Last Updated"
                value={
                  new Date(employee.updatedAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })
                }
              />
            </div>
          </section>

          <section className="rounded-lg border border-[var(--border-muted)] bg-white p-6 shadow-card dark:border-white/10 dark:bg-black">
            <h2 className="text-lg font-extrabold text-brand-dark dark:text-white">
              Service Specialties
            </h2>
            {employee.serviceSpecialties.length === 0 ? (
              <p className="mt-3 text-sm text-[var(--text-muted)] dark:text-white/55">
                No specialties assigned.
              </p>
            ) : (
              <div className="mt-4 flex flex-wrap gap-2">
                {employee.serviceSpecialties.map((specialty) => (
                  <span
                    key={specialty}
                    className={`inline-block rounded px-3 py-1 text-sm font-medium ${getSpecialtyClasses(
                      specialty,
                    )}`}
                  >
                    {specialty}
                  </span>
                ))}
              </div>
            )}
          </section>

          <section className="rounded-lg border border-[var(--border-muted)] bg-white p-6 shadow-card dark:border-white/10 dark:bg-black">
            <h2 className="text-lg font-extrabold text-brand-dark dark:text-white">
              Issues Handled
            </h2>
            {employee.issues.length === 0 ? (
              <p className="mt-3 text-sm text-[var(--text-muted)] dark:text-white/55">
                No issues assigned.
              </p>
            ) : (
              <ul className="mt-4 flex flex-wrap gap-2">
                {employee.issues.map((issue) => (
                  <li
                    key={issue.id}
                    className="rounded bg-white px-3 py-1 text-sm font-medium text-[var(--text-muted)] dark:bg-white/10 dark:text-white/80"
                  >
                    {issue.name}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      )}

      <ConfirmEmployeeStatusModal
        employee={confirmSuspend ? employee ?? null : null}
        action={confirmSuspend ? "suspend" : null}
        isLoading={isUpdatingStatus}
        onClose={() => setConfirmSuspend(false)}
        onConfirm={async () => {
          if (!employee) {
            return;
          }

          try {
            await deactivateEmployee(employee.id);
            setConfirmSuspend(false);
          } catch {
            // useEmployeeStatus shows the error toast and restores the cache.
          }
        }}
      />
    </DashboardShell>
  );
}

