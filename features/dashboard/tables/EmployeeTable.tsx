"use client";

import { useState } from "react";
import { Edit2, Eye, MoreVertical, Trash2, UserCheck, UserX } from "lucide-react";
import { EmptyState } from "@/features/dashboard/components/EmptyState";
import { DEFAULT_EMPLOYEE_AVATAR } from "@/features/dashboard/constants/employee-options";
import type { Employee } from "@/features/dashboard/types/employee";
import {
  formatDate,
  formatEmployeeStatus,
  getEmployeeStatusClasses,
  getSpecialtyClasses,
} from "@/features/dashboard/utils/employee-formatters";

interface EmployeeTableProps {
  employees: Employee[];
  isLoading?: boolean;
  onView: (employee: Employee) => void;
  onDelete: (employee: Employee) => void;
  onDeactivate: (employee: Employee) => void;
  onActivate: (employee: Employee) => void;
  onEdit: (employee: Employee) => void;
}

function EmployeeTableSkeleton() {
  return (
    <div className="dashboard-table-shell">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="grid grid-cols-[2fr_1fr_1fr_1fr] gap-4 border-b border-[var(--border-muted)] p-5 dark:border-white/10"
        >
          {Array.from({ length: 4 }).map((__, itemIndex) => (
            <div
              key={itemIndex}
              className="h-4 animate-pulse rounded bg-[var(--surface-subtle)] dark:bg-white/10"
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export function EmployeeTable({
  employees,
  isLoading = false,
  onView,
  onDelete,
  onDeactivate,
  onActivate,
  onEdit,
}: EmployeeTableProps) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  if (isLoading) {
    return <EmployeeTableSkeleton />;
  }

  if (employees.length === 0) {
    return (
      <EmptyState
        title="No employees found"
        description="Adjust your filters or add a new employee to get started."
      />
    );
  }

  return (
    <div className="dashboard-table-shell overflow-x-auto">
      <table className="dashboard-data-table min-w-[1080px]">
        <thead>
          <tr>
            {[
              "Name",
              "Date of Birth",
              "Contact",
              "Email",
              "Specialization",
              "Status",
              "Service Requests Completed",
              "Actions",
            ].map(
              (heading) => (
                <th
                  key={heading}
                  className="px-5 py-4 text-left"
                >
                  {heading}
                </th>
              ),
            )}
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => {
            const birthDate = formatDate(employee.dateOfBirth);

            return (
            <tr key={employee.id}>
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <img
                    src={employee.profilePhotoUrl || DEFAULT_EMPLOYEE_AVATAR}
                    alt={employee.fullName}
                    className="size-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-medium text-[var(--text-muted)] dark:text-white">
                      {employee.fullName}
                    </p>
                  </div>
                </div>
              </td>

              <td className="px-6 py-4">
                <p className="text-sm text-[var(--text-muted)] dark:text-white/75">
                  {birthDate ?? "N/A"}
                </p>
              </td>

              <td className="px-6 py-4">
                <p className="text-sm text-[var(--text-muted)] dark:text-white/75">{employee.phoneNumber}</p>
              </td>

              <td className="px-6 py-4">
                <p className="text-sm text-[var(--text-muted)] dark:text-white/75">{employee.email || "-"}</p>
              </td>

              <td className="px-6 py-4">
                <div className="flex flex-wrap gap-1">
                  {employee.serviceSpecialties.map((specialty) => (
                    <span
                      key={specialty}
                      className={`inline-block rounded px-2 py-1 text-xs font-medium ${getSpecialtyClasses(
                        specialty,
                      )}`}
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </td>

              <td className="px-6 py-4">
                <span
                  className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${getEmployeeStatusClasses(
                    employee.status,
                  )}`}
                >
                  {formatEmployeeStatus(employee.status)}
                </span>
              </td>

              <td className="px-6 py-4">
                <p className="text-sm font-medium text-[var(--text-muted)] dark:text-white">
                  {employee.jobsCompleted}
                </p>
              </td>

              <td className="relative px-6 py-4">
                <button
                  type="button"
                  onClick={() =>
                    setOpenMenu((currentMenu) =>
                      currentMenu === employee.id ? null : employee.id,
                    )
                  }
                  className="rounded p-1 hover:bg-[var(--surface-subtle)] dark:hover:bg-white/10"
                >
                  <MoreVertical size={18} className="text-[var(--text-muted)]" />
                </button>

                {openMenu === employee.id ? (
                  <div className="absolute right-6 z-10 mt-2 w-48 rounded-md border border-[var(--border-muted)] bg-white shadow-lg dark:border-white/10 dark:bg-black">
                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        onView(employee);
                      }}
                      className="flex w-full items-center gap-2 border-b border-[var(--border-muted)] px-4 py-2 text-sm text-[var(--text-muted)] hover:bg-[var(--surface-subtle)] dark:border-white/10 dark:text-white/70 dark:hover:bg-white/10"
                    >
                      <Eye size={16} />
                      View Employee
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        onEdit(employee);
                      }}
                      className="flex w-full items-center gap-2 border-b border-[var(--border-muted)] px-4 py-2 text-sm text-[var(--text-muted)] hover:bg-[var(--surface-subtle)] dark:border-white/10 dark:text-white/70 dark:hover:bg-white/10"
                    >
                      <Edit2 size={16} />
                      Edit Employee
                    </button>
                    {employee.status !== "ACTIVE" ? (
                      <button
                        type="button"
                        onClick={() => {
                          setOpenMenu(null);
                          onActivate(employee);
                        }}
                        className="flex w-full items-center gap-2 border-b border-[var(--border-muted)] px-4 py-2 text-sm text-brand-red hover:bg-brand-red/10 dark:border-white/10 dark:hover:bg-brand-red"
                      >
                        <UserCheck size={16} />
                        Activate Employee
                      </button>
                    ) : null}
                    {employee.status === "SUSPENDED" ? (
                      <button
                        type="button"
                        onClick={() => {
                          setOpenMenu(null);
                          onDelete(employee);
                        }}
                        className="flex w-full items-center gap-2 px-4 py-2 text-sm text-brand-red hover:bg-brand-red/10 dark:hover:bg-brand-red"
                      >
                        <Trash2 size={16} />
                        Delete
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setOpenMenu(null);
                          onDeactivate(employee);
                        }}
                        className="flex w-full items-center gap-2 px-4 py-2 text-sm text-brand-red hover:bg-brand-red/10"
                      >
                        <UserX size={16} />
                        Suspend
                      </button>
                    )}
                  </div>
                ) : null}
              </td>
            </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
