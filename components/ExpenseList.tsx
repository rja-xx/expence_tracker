"use client";

import Link from "next/link";
import { Inbox } from "lucide-react";
import { ExpenseItem } from "./ExpenseItem";
import type { Expense } from "@/lib/types";

interface ExpenseListProps {
  expenses: Expense[];
  onEdit: (e: Expense) => void;
  onDelete: (e: Expense) => void;
  emptyMessage?: string;
  showAddCta?: boolean;
}

export function ExpenseList({
  expenses,
  onEdit,
  onDelete,
  emptyMessage = "No expenses found.",
  showAddCta = true,
}: ExpenseListProps) {
  if (expenses.length === 0) {
    return (
      <div className="card flex flex-col items-center justify-center gap-3 py-12 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
          <Inbox className="h-6 w-6" />
        </span>
        <div>
          <p className="font-medium text-slate-700">{emptyMessage}</p>
          {showAddCta && (
            <p className="mt-1 text-sm text-slate-500">
              Try{" "}
              <Link href="/add" className="font-medium text-brand-600 hover:underline">
                adding your first expense
              </Link>
              .
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="card overflow-hidden">
      <ul className="divide-y divide-slate-100">
        {expenses.map((e) => (
          <ExpenseItem
            key={e.id}
            expense={e}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </ul>
    </div>
  );
}
