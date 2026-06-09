"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, CalendarDays, PiggyBank, TrendingUp, Wallet } from "lucide-react";
import { useExpenses } from "@/hooks/useExpenses";
import { SummaryCard } from "@/components/SummaryCard";
import { CategoryChart } from "@/components/CategoryChart";
import { MonthlyChart } from "@/components/MonthlyChart";
import { ExpenseList } from "@/components/ExpenseList";
import { EditExpenseModal } from "@/components/EditExpenseModal";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { Toast } from "@/components/Toast";
import {
  currentMonthRange,
  filterByDateRange,
  formatCurrency,
  groupByCategory,
  previousMonthRange,
  sumExpenses,
} from "@/lib/utils";
import type { Expense } from "@/lib/types";

export default function DashboardPage() {
  const { expenses, isLoaded, updateExpense, deleteExpense } = useExpenses();
  const [editing, setEditing] = useState<Expense | null>(null);
  const [deleting, setDeleting] = useState<Expense | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const stats = useMemo(() => {
    const totalAll = sumExpenses(expenses);
    const thisMonth = filterByDateRange(
      expenses,
      currentMonthRange().start,
      currentMonthRange().end
    );
    const lastMonth = filterByDateRange(
      expenses,
      previousMonthRange().start,
      previousMonthRange().end
    );
    const thisMonthTotal = sumExpenses(thisMonth);
    const lastMonthTotal = sumExpenses(lastMonth);

    const grouped = groupByCategory(expenses);
    const topCategory = Object.entries(grouped).sort((a, b) => b[1] - a[1])[0];

    const monthDelta =
      lastMonthTotal > 0
        ? ((thisMonthTotal - lastMonthTotal) / lastMonthTotal) * 100
        : null;

    return {
      totalAll,
      thisMonthTotal,
      lastMonthTotal,
      topCategory,
      count: expenses.length,
      monthDelta,
    };
  }, [expenses]);

  const recent = expenses.slice(0, 5);

  if (!isLoaded) {
    return <DashboardSkeleton />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            A quick view of where your money is going.
          </p>
        </div>
        <Link href="/add" className="btn-primary self-start sm:self-auto">
          + Add expense
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <SummaryCard
          label="Total spent"
          value={formatCurrency(stats.totalAll)}
          hint={`${stats.count} expense${stats.count === 1 ? "" : "s"} tracked`}
          icon={Wallet}
          accent="brand"
        />
        <SummaryCard
          label="This month"
          value={formatCurrency(stats.thisMonthTotal)}
          hint="Current calendar month"
          icon={CalendarDays}
          accent="emerald"
          trend={
            stats.monthDelta !== null
              ? { value: stats.monthDelta, label: "vs last month" }
              : null
          }
        />
        <SummaryCard
          label="Last month"
          value={formatCurrency(stats.lastMonthTotal)}
          hint="Previous calendar month"
          icon={TrendingUp}
          accent="amber"
        />
        <SummaryCard
          label="Top category"
          value={stats.topCategory ? stats.topCategory[0] : "—"}
          hint={
            stats.topCategory
              ? formatCurrency(stats.topCategory[1])
              : "No expenses yet"
          }
          icon={PiggyBank}
          accent="rose"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <MonthlyChart expenses={expenses} />
        </div>
        <div className="lg:col-span-2">
          <CategoryChart expenses={expenses} />
        </div>
      </div>

      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">Recent activity</h2>
          <Link
            href="/expenses"
            className="inline-flex items-center gap-1 text-sm font-medium text-brand-600 hover:underline"
          >
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <ExpenseList
          expenses={recent}
          onEdit={setEditing}
          onDelete={setDeleting}
          emptyMessage="No expenses yet."
        />
      </div>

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

function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <div className="h-9 w-48 animate-pulse rounded bg-slate-200" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="card h-32 animate-pulse" />
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-5">
        <div className="card h-72 animate-pulse lg:col-span-3" />
        <div className="card h-72 animate-pulse lg:col-span-2" />
      </div>
    </div>
  );
}
