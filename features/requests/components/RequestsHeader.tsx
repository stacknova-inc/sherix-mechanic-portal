"use client";

import { Search, X } from "lucide-react";
import { fieldClassName, fieldLabelClassName } from "@/features/dashboard/components/form-styles";
import type { ServiceRequestFilters } from "@/features/requests/types";
import type { FilterOption } from "@/features/requests/utils/service-request-filters";

interface RequestsHeaderProps {
  searchValue: string;
  filters: ServiceRequestFilters;
  statusOptions: FilterOption[];
  mechanicOptions: FilterOption[];
  paymentStatusOptions: FilterOption[];
  hasActiveFilters: boolean;
  onSearchChange: (value: string) => void;
  onFilterChange: (next: Partial<ServiceRequestFilters>) => void;
  onClearFilters: () => void;
}

function FilterSelect({
  id,
  label,
  value,
  options,
  allLabel,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  options: FilterOption[];
  allLabel: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label htmlFor={id} className={fieldLabelClassName}>
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={fieldClassName}
      >
        <option value="">{allLabel}</option>
        {/* Keep a URL-provided value selectable even when no loaded record carries it. */}
        {value && !options.some((option) => option.value === value) ? (
          <option value={value}>{value.replace(/^name:/, "")}</option>
        ) : null}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export function RequestsHeader({
  searchValue,
  filters,
  statusOptions,
  mechanicOptions,
  paymentStatusOptions,
  hasActiveFilters,
  onSearchChange,
  onFilterChange,
  onClearFilters,
}: RequestsHeaderProps) {
  return (
    <div className="mb-6 space-y-5">
      <div>
        <h1 className="text-[30px] font-bold tracking-tight text-brand-dark dark:text-white md:text-[36px]">
          Service Requests
        </h1>
        <p className="mt-2 text-[15px] text-[var(--text-muted)] dark:text-white/55">
          Search the full history of Service Requests assigned to your company.
        </p>
      </div>

      <fieldset className="dashboard-filter-panel grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <legend className="sr-only">Filter Service Requests</legend>
        <div className="xl:col-span-2">
          <label htmlFor="service-request-search" className={fieldLabelClassName}>
            Search
          </label>
          <div className="relative">
            <Search
              className="absolute left-3.5 top-1/2 size-[18px] -translate-y-1/2 text-[var(--text-muted)]"
              aria-hidden="true"
            />
            <input
              id="service-request-search"
              type="search"
              value={searchValue}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search by ID, customer, mechanic, or service"
              className={`${fieldClassName} pl-10`}
            />
          </div>
        </div>

        <FilterSelect
          id="service-request-status"
          label="Status"
          value={filters.status}
          options={statusOptions}
          allLabel="All statuses"
          onChange={(status) => onFilterChange({ status })}
        />
        <FilterSelect
          id="service-request-mechanic"
          label="Mechanic"
          value={filters.mechanic}
          options={mechanicOptions}
          allLabel="All mechanics"
          onChange={(mechanic) => onFilterChange({ mechanic })}
        />
        <FilterSelect
          id="service-request-payment"
          label="Payment status"
          value={filters.paymentStatus}
          options={paymentStatusOptions}
          allLabel="All payment statuses"
          onChange={(paymentStatus) => onFilterChange({ paymentStatus })}
        />
        <div>
          <label htmlFor="service-request-from" className={fieldLabelClassName}>
            From date
          </label>
          <input
            id="service-request-from"
            type="date"
            value={filters.from}
            max={filters.to || undefined}
            onChange={(event) => onFilterChange({ from: event.target.value })}
            className={fieldClassName}
          />
        </div>
        <div>
          <label htmlFor="service-request-to" className={fieldLabelClassName}>
            To date
          </label>
          <input
            id="service-request-to"
            type="date"
            value={filters.to}
            min={filters.from || undefined}
            onChange={(event) => onFilterChange({ to: event.target.value })}
            className={fieldClassName}
          />
        </div>
        <div>
          <label htmlFor="service-request-sort" className={fieldLabelClassName}>
            Sort
          </label>
          <select
            id="service-request-sort"
            value={filters.sort}
            onChange={(event) =>
              onFilterChange({ sort: event.target.value === "oldest" ? "oldest" : "newest" })
            }
            className={fieldClassName}
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </div>
      </fieldset>

      {hasActiveFilters ? (
        <button
          type="button"
          onClick={onClearFilters}
          className="inline-flex h-9 items-center gap-2 rounded-lg border border-[var(--border-muted)] bg-white px-4 text-xs font-extrabold text-[var(--text-muted)] transition hover:border-brand-red hover:text-brand-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red dark:border-white/10 dark:bg-white/5 dark:text-white/80"
        >
          <X className="size-3.5" aria-hidden="true" />
          Clear search and filters
        </button>
      ) : null}
    </div>
  );
}
