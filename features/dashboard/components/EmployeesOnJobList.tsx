import { DEFAULT_EMPLOYEE_AVATAR } from "@/features/dashboard/constants/employee-options";
import type { Employee } from "@/features/dashboard/types/employee";

interface EmployeesOnJobListProps {
  employees: Employee[];
  isLoading?: boolean;
}

export function EmployeesOnJobList({
  employees,
  isLoading = false,
}: EmployeesOnJobListProps) {
  const activeEmployees = employees
    .filter((employee) => employee.status === "ACTIVE")
    .slice(0, 5);

  return (
    <section className="rounded-2xl border border-[var(--border-muted)] bg-white p-6 dark:border-white/10 dark:bg-black">
      <h3 className="mb-3 text-[19px] font-bold tracking-tight dark:text-white">Active Employees</h3>
      <div className="divide-y divide-[var(--border-muted)] dark:divide-white/10">
        {isLoading ? (
          Array.from({ length: 4 }).map((_, index) => (
            <article
              key={index}
              className="flex items-center py-4 first:pt-2"
            >
              <div className="mr-4 size-11 animate-pulse rounded-full bg-[var(--surface-subtle)] dark:bg-white/10" />
              <div className="min-w-0 flex-1 space-y-2">
                <div className="h-4 animate-pulse rounded bg-[var(--surface-subtle)] dark:bg-white/10" />
                <div className="h-3 w-24 animate-pulse rounded bg-[var(--surface-subtle)] dark:bg-white/10" />
              </div>
            </article>
          ))
        ) : activeEmployees.length ? (
        activeEmployees.map((employee) => (
          <article
            key={employee.id}
            className="flex items-center py-4 first:pt-2"
          >
            <div className="relative mr-4">
              <img
                src={employee.profilePhotoUrl || DEFAULT_EMPLOYEE_AVATAR}
                alt={employee.fullName}
                className="size-11 rounded-full object-cover"
              />
              
            </div>
            <div className="min-w-0">
              <p className="truncate font-extrabold dark:text-white">{employee.fullName}</p>
              <p className="truncate text-xs text-[var(--text-muted)]">
                {employee.experienceLevel}
              </p>
            </div>
            <div className="ml-auto text-right">
              <p className="text-xs font-extrabold text-brand-red">Active</p>
              <div className="mt-1 flex justify-end">
                <span
                  className="rounded-full px-2.5 py-1 text-[10px] font-extrabold"
                >
                  {employee.serviceSpecialties[0]}
                </span>
              </div>
            </div>
          </article>
        ))
        ) : (
          <div className="py-8 text-center text-sm font-semibold text-[var(--text-muted)]">
            No active employees found.
          </div>
        )}
      </div>
    </section>
  );
}
