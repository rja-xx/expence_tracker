import { format, parseISO, isWithinInterval, startOfMonth, endOfMonth, subMonths } from "date-fns";
import type { Expense } from "./types";

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatCurrency(amount: number): string {
  return currencyFormatter.format(amount);
}

export function formatDate(iso: string, pattern = "MMM d, yyyy"): string {
  try {
    return format(parseISO(iso), pattern);
  } catch {
    return iso;
  }
}

export function todayISO(): string {
  return format(new Date(), "yyyy-MM-dd");
}

export function generateId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function sumExpenses(expenses: Expense[]): number {
  return expenses.reduce((acc, e) => acc + e.amount, 0);
}

export function filterByDateRange(
  expenses: Expense[],
  start: Date,
  end: Date
): Expense[] {
  return expenses.filter((e) => {
    try {
      return isWithinInterval(parseISO(e.date), { start, end });
    } catch {
      return false;
    }
  });
}

export function currentMonthRange(): { start: Date; end: Date } {
  const now = new Date();
  return { start: startOfMonth(now), end: endOfMonth(now) };
}

export function previousMonthRange(): { start: Date; end: Date } {
  const lastMonth = subMonths(new Date(), 1);
  return { start: startOfMonth(lastMonth), end: endOfMonth(lastMonth) };
}

export function groupByCategory(expenses: Expense[]): Record<string, number> {
  return expenses.reduce<Record<string, number>>((acc, e) => {
    acc[e.category] = (acc[e.category] ?? 0) + e.amount;
    return acc;
  }, {});
}

export function lastNMonthsSpending(
  expenses: Expense[],
  months: number
): { label: string; total: number; key: string }[] {
  const now = new Date();
  const buckets: { label: string; total: number; key: string }[] = [];
  for (let i = months - 1; i >= 0; i--) {
    const monthDate = subMonths(now, i);
    const key = format(monthDate, "yyyy-MM");
    buckets.push({
      key,
      label: format(monthDate, "MMM"),
      total: 0,
    });
  }
  for (const e of expenses) {
    try {
      const k = format(parseISO(e.date), "yyyy-MM");
      const bucket = buckets.find((b) => b.key === k);
      if (bucket) bucket.total += e.amount;
    } catch {
      // ignore parse errors
    }
  }
  return buckets;
}

export function toCsv(expenses: Expense[]): string {
  const header = ["Date", "Category", "Description", "Amount"];
  const escape = (val: string) => {
    if (/[",\n]/.test(val)) {
      return `"${val.replace(/"/g, '""')}"`;
    }
    return val;
  };
  const rows = expenses.map((e) =>
    [e.date, e.category, escape(e.description), e.amount.toFixed(2)].join(",")
  );
  return [header.join(","), ...rows].join("\n");
}

export function downloadCsv(filename: string, csv: string): void {
  if (typeof window === "undefined") return;
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
