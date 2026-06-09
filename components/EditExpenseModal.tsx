"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { ExpenseForm } from "./ExpenseForm";
import type { Expense, ExpenseInput } from "@/lib/types";

interface EditExpenseModalProps {
  expense: Expense | null;
  onSave: (id: string, input: ExpenseInput) => void;
  onClose: () => void;
}

export function EditExpenseModal({ expense, onSave, onClose }: EditExpenseModalProps) {
  useEffect(() => {
    if (!expense) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [expense, onClose]);

  if (!expense) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 px-4 py-6 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 id="edit-title" className="text-lg font-semibold text-slate-900">
            Edit expense
          </h3>
          <button
            onClick={onClose}
            className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <ExpenseForm
          initial={{
            amount: expense.amount,
            category: expense.category,
            description: expense.description,
            date: expense.date,
          }}
          submitLabel="Save changes"
          onSubmit={(input) => {
            onSave(expense.id, input);
            onClose();
          }}
          onCancel={onClose}
        />
      </div>
    </div>
  );
}
