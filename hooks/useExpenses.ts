"use client";

import { useCallback, useEffect, useState } from "react";
import { loadExpenses, saveExpenses } from "@/lib/storage";
import { generateId } from "@/lib/utils";
import type { Expense, ExpenseInput } from "@/lib/types";

const STORAGE_EVENT = "expense-tracker:updated";

interface UseExpensesResult {
  expenses: Expense[];
  isLoaded: boolean;
  addExpense: (input: ExpenseInput) => Expense;
  updateExpense: (id: string, input: ExpenseInput) => void;
  deleteExpense: (id: string) => void;
  clearAll: () => void;
}

function broadcast() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(STORAGE_EVENT));
}

export function useExpenses(): UseExpensesResult {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const refresh = useCallback(() => {
    setExpenses(loadExpenses());
  }, []);

  useEffect(() => {
    refresh();
    setIsLoaded(true);

    const handler = () => refresh();
    window.addEventListener(STORAGE_EVENT, handler);
    window.addEventListener("storage", handler);
    return () => {
      window.removeEventListener(STORAGE_EVENT, handler);
      window.removeEventListener("storage", handler);
    };
  }, [refresh]);

  const addExpense = useCallback((input: ExpenseInput): Expense => {
    const newExpense: Expense = {
      ...input,
      id: generateId(),
      createdAt: new Date().toISOString(),
    };
    const next = [newExpense, ...loadExpenses()];
    saveExpenses(next);
    setExpenses(next);
    broadcast();
    return newExpense;
  }, []);

  const updateExpense = useCallback((id: string, input: ExpenseInput) => {
    const next = loadExpenses().map((e) =>
      e.id === id ? { ...e, ...input } : e
    );
    saveExpenses(next);
    setExpenses(next);
    broadcast();
  }, []);

  const deleteExpense = useCallback((id: string) => {
    const next = loadExpenses().filter((e) => e.id !== id);
    saveExpenses(next);
    setExpenses(next);
    broadcast();
  }, []);

  const clearAll = useCallback(() => {
    saveExpenses([]);
    setExpenses([]);
    broadcast();
  }, []);

  return { expenses, isLoaded, addExpense, updateExpense, deleteExpense, clearAll };
}
