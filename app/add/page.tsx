"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useExpenses } from "@/hooks/useExpenses";
import { ExpenseForm } from "@/components/ExpenseForm";

export default function AddExpensePage() {
  const router = useRouter();
  const { addExpense } = useExpenses();

  return (
    <div className="mx-auto max-w-xl space-y-5">
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-slate-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to dashboard
        </Link>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          Add expense
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Track a new purchase or bill. All data is saved locally in your browser.
        </p>
      </div>

      <div className="card p-6">
        <ExpenseForm
          onSubmit={(input) => {
            addExpense(input);
            router.push("/expenses");
          }}
          onCancel={() => router.push("/")}
          submitLabel="Add expense"
        />
      </div>
    </div>
  );
}
