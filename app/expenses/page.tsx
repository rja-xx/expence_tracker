"use client";

import { useMemo, useState } from "react";
import { Download } from "lucide-react";
import { useExpenses } from "@/hooks/useExpenses";
import { FilterBar } from "@/components/FilterBar";
import { ExpenseList } from "@/components/ExpenseList";
import { EditExpenseModal } from "@/components/EditExpenseModal";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { Toast } from "@/components/Toast";
import {
  downloadCsv,
  formatCurrency,
  sumExpenses,
  toCsv,
} from "@/lib/utils";
import type { Expense, ExpenseFilters } from "@/lib/types";
import { parseISO, isAfter, isBefore, startOfDay, endOfDay } from "date-fns";

const initialFilters: ExpenseFilters = {
  search: "",
  category: "All",
  startDate: null,
  endDate: null,
};

export default function ExpensesPage() {
  const { expenses, isLoaded, updateExpense, deleteExpense } = useExpenses();
  const [filters, setFilters] = useState<ExpenseFilters>(initialFilters);
  const [editing, setEditing] = useState<Expense | null>(null);
  const [deleting, setDeleting] = useState<Expense | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const term = filters.search.trim().toLowerCase();
    const start = filters.startDate ? startOfDay(parseISO(filters.startDate)) : null;
    const end = filters.endDate ? endOfDay(parseISO(filters.endDate)) : null;

    return expenses.filter((e) => {
      if (term && !e.description.toLowerCase().includes(term)) return false;
      if (filters.category !== "All" && e.category !== filters.category) return false;
      if (start || end) {
        const d = parseISO(e.date);
        if (start && isBefore(d, start)) return false;
        if (end && isAfter(d, end)) return false;
      }
      return true;
    });
  }, [expenses, filters]);

  const filteredTotal = sumExpenses(filtered);

  function handleExport() {
    if (filtered.length === 0) {
      setToast("Nothing to export");
      return;
    }
    const csv = toCsv(filtered);
    const stamp = new Date().toISOString().slice(0, 10);
    downloadCsv(`expenses-${stamp}.csv`, csv);
    setToast(`Exported ${filtered.length} expense${filtered.length === 1 ? "" : "s"}`);
  }

  if (!isLoaded) {
    return (
      <div className="space-y-4">
        <div className="h-9 w-48 animate-pulse rounded bg-slate-200" />
        <div className="card h-20 animate-pulse" />
        <div className="card h-96 animate-pulse" />
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Expenses
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {filtered.length} of {expenses.length} expense
            {expenses.length === 1 ? "" : "s"} •{" "}
            <span className="font-medium text-slate-700">
              {formatCurrency(filteredTotal)}
            </span>{" "}
            shown
          </p>
        </div>
        <button onClick={handleExport} className="btn-secondary self-start sm:self-auto">
          <Download className="h-4 w-4" />
          Export CSV
        </button>
      </div>

      <FilterBar
        filters={filters}
        onChange={setFilters}
        onReset={() => setFilters(initialFilters)}
      />

      <ExpenseList
        expenses={filtered}
        onEdit={setEditing}
        onDelete={setDeleting}
        emptyMessage={
          expenses.length === 0
            ? "You haven't added any expenses yet."
            : "No expenses match your filters."
        }
        showAddCta={expenses.length === 0}
      />

      <EditExpenseModal
        expense={editing}
        onClose={() => setEditing(null)}
        onSave={(id, input) => {
          updateExpense(id, input);
          setToast("Expense updated");
        }}
      />

      <ConfirmDialog
        open={!!deleting}
        title="Delete expense?"
        message={
          deleting
            ? `This will permanently remove “${deleting.description}”. This action cannot be undone.`
            : ""
        }
        confirmLabel="Delete"
        onCancel={() => setDeleting(null)}
        onConfirm={() => {
          if (deleting) {
            deleteExpense(deleting.id);
            setToast("Expense deleted");
          }
          setDeleting(null);
        }}
      />

      <Toast message={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
