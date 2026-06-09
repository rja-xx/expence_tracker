"use client";

import { FormEvent, useState } from "react";
import { CATEGORIES, CATEGORY_STYLES } from "@/lib/constants";
import { todayISO } from "@/lib/utils";
import type { Category, ExpenseInput } from "@/lib/types";

interface ExpenseFormProps {
  initial?: ExpenseInput;
  submitLabel?: string;
  onSubmit: (input: ExpenseInput) => void;
  onCancel?: () => void;
}

interface FormErrors {
  amount?: string;
  description?: string;
  date?: string;
}

export function ExpenseForm({
  initial,
  submitLabel = "Save expense",
  onSubmit,
  onCancel,
}: ExpenseFormProps) {
  const [amount, setAmount] = useState<string>(
    initial ? String(initial.amount) : ""
  );
  const [category, setCategory] = useState<Category>(
    initial?.category ?? "Food"
  );
  const [description, setDescription] = useState<string>(
    initial?.description ?? ""
  );
  const [date, setDate] = useState<string>(initial?.date ?? todayISO());
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);

  function validate(): FormErrors {
    const next: FormErrors = {};
    const amt = parseFloat(amount);
    if (!amount.trim()) {
      next.amount = "Amount is required";
    } else if (Number.isNaN(amt)) {
      next.amount = "Amount must be a number";
    } else if (amt <= 0) {
      next.amount = "Amount must be greater than 0";
    } else if (amt > 1_000_000) {
      next.amount = "Amount seems unreasonably large";
    }

    if (!description.trim()) {
      next.description = "Description is required";
    } else if (description.trim().length > 120) {
      next.description = "Keep descriptions under 120 characters";
    }

    if (!date) {
      next.date = "Date is required";
    } else {
      const parsed = new Date(date);
      const today = new Date();
      today.setHours(23, 59, 59, 999);
      if (Number.isNaN(parsed.getTime())) {
        next.date = "Invalid date";
      } else if (parsed > today) {
        next.date = "Date cannot be in the future";
      }
    }

    return next;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    onSubmit({
      amount: parseFloat(parseFloat(amount).toFixed(2)),
      category,
      description: description.trim(),
      date,
    });
    setSubmitting(false);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="amount" className="label">
            Amount
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400">
              $
            </span>
            <input
              id="amount"
              type="number"
              inputMode="decimal"
              step="0.01"
              min="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="input pl-7"
              placeholder="0.00"
              aria-invalid={!!errors.amount}
              aria-describedby={errors.amount ? "amount-error" : undefined}
            />
          </div>
          {errors.amount && (
            <p id="amount-error" className="mt-1 text-xs text-rose-600">
              {errors.amount}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="date" className="label">
            Date
          </label>
          <input
            id="date"
            type="date"
            value={date}
            max={todayISO()}
            onChange={(e) => setDate(e.target.value)}
            className="input"
            aria-invalid={!!errors.date}
            aria-describedby={errors.date ? "date-error" : undefined}
          />
          {errors.date && (
            <p id="date-error" className="mt-1 text-xs text-rose-600">
              {errors.date}
            </p>
          )}
        </div>
      </div>

      <div>
        <span className="label">Category</span>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {CATEGORIES.map((c) => {
            const style = CATEGORY_STYLES[c];
            const isActive = category === c;
            return (
              <button
                type="button"
                key={c}
                onClick={() => setCategory(c)}
                className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? "border-brand-500 bg-brand-50 text-brand-700 ring-2 ring-brand-100"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                }`}
                aria-pressed={isActive}
              >
                <span aria-hidden>{style.emoji}</span>
                {c}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label htmlFor="description" className="label">
          Description
        </label>
        <input
          id="description"
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="input"
          maxLength={150}
          placeholder="e.g. Lunch with team"
          aria-invalid={!!errors.description}
          aria-describedby={errors.description ? "description-error" : undefined}
        />
        {errors.description && (
          <p id="description-error" className="mt-1 text-xs text-rose-600">
            {errors.description}
          </p>
        )}
      </div>

      <div className="flex items-center justify-end gap-2 pt-2">
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn-secondary">
            Cancel
          </button>
        )}
        <button type="submit" disabled={submitting} className="btn-primary">
          {submitting ? "Saving…" : submitLabel}
        </button>
      </div>
    </form>
  );
}
