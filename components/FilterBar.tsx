"use client";

import { Search, X } from "lucide-react";
import { CATEGORIES } from "@/lib/constants";
import type { Category, ExpenseFilters } from "@/lib/types";

interface FilterBarProps {
  filters: ExpenseFilters;
  onChange: (next: ExpenseFilters) => void;
  onReset: () => void;
}

export function FilterBar({ filters, onChange, onReset }: FilterBarProps) {
  const isDirty =
    filters.search !== "" ||
    filters.category !== "All" ||
    !!filters.startDate ||
    !!filters.endDate;

  return (
    <div className="card p-4">
      <div className="grid gap-3 md:grid-cols-12">
        <div className="md:col-span-5">
          <label htmlFor="search" className="sr-only">
            Search
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="search"
              type="text"
              value={filters.search}
              onChange={(e) => onChange({ ...filters, search: e.target.value })}
              placeholder="Search description…"
              className="input pl-9"
            />
          </div>
        </div>

        <div className="md:col-span-3">
          <label htmlFor="category" className="sr-only">
            Category
          </label>
          <select
            id="category"
            value={filters.category}
            onChange={(e) =>
              onChange({
                ...filters,
                category: e.target.value as Category | "All",
              })
            }
            className="input"
          >
            <option value="All">All categories</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <label htmlFor="start" className="sr-only">
            Start date
          </label>
          <input
            id="start"
            type="date"
            value={filters.startDate ?? ""}
            onChange={(e) =>
              onChange({ ...filters, startDate: e.target.value || null })
            }
            className="input"
            aria-label="Start date"
          />
        </div>

        <div className="md:col-span-2">
          <label htmlFor="end" className="sr-only">
            End date
          </label>
          <input
            id="end"
            type="date"
            value={filters.endDate ?? ""}
            onChange={(e) =>
              onChange({ ...filters, endDate: e.target.value || null })
            }
            className="input"
            aria-label="End date"
          />
        </div>
      </div>

      {isDirty && (
        <div className="mt-3 flex justify-end">
          <button onClick={onReset} className="btn-ghost text-xs">
            <X className="h-3.5 w-3.5" />
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
