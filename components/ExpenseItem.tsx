"use client";

import { Pencil, Trash2 } from "lucide-react";
import { CATEGORY_STYLES } from "@/lib/constants";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Expense } from "@/lib/types";

interface ExpenseItemProps {
  expense: Expense;
  onEdit: (e: Expense) => void;
  onDelete: (e: Expense) => void;
}

export function ExpenseItem({ expense, onEdit, onDelete }: ExpenseItemProps) {
  const style = CATEGORY_STYLES[expense.category];

  return (
    <li className="flex items-center gap-4 px-5 py-3 transition hover:bg-slate-50">
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg ${style.bg}`}
        aria-hidden
      >
        {style.emoji}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-slate-900">
          {expense.description}
        </p>
        <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-500">
          <span className={`chip ${style.bg} ${style.text} ${style.ring}`}>
            {expense.category}
          </span>
          <span>•</span>
          <time dateTime={expense.date}>{formatDate(expense.date)}</time>
        </div>
      </div>
      <div className="text-right">
        <p className="text-sm font-semibold tabular-nums text-slate-900">
          {formatCurrency(expense.amount)}
        </p>
      </div>
      <div className="ml-2 flex items-center gap-1">
        <button
          type="button"
          onClick={() => onEdit(expense)}
          className="rounded-md p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-700"
          aria-label="Edit expense"
        >
          <Pencil className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => onDelete(expense)}
          className="rounded-md p-1.5 text-slate-500 transition hover:bg-rose-50 hover:text-rose-600"
          aria-label="Delete expense"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </li>
  );
}
