import type { Category } from "./types";

export const CATEGORIES: Category[] = [
  "Food",
  "Transportation",
  "Entertainment",
  "Shopping",
  "Bills",
  "Other",
];

interface CategoryStyle {
  bg: string;
  text: string;
  ring: string;
  hex: string;
  emoji: string;
}

export const CATEGORY_STYLES: Record<Category, CategoryStyle> = {
  Food: {
    bg: "bg-emerald-50",
    text: "text-emerald-700",
    ring: "ring-emerald-200",
    hex: "#10b981",
    emoji: "🍔",
  },
  Transportation: {
    bg: "bg-sky-50",
    text: "text-sky-700",
    ring: "ring-sky-200",
    hex: "#0ea5e9",
    emoji: "🚗",
  },
  Entertainment: {
    bg: "bg-violet-50",
    text: "text-violet-700",
    ring: "ring-violet-200",
    hex: "#8b5cf6",
    emoji: "🎬",
  },
  Shopping: {
    bg: "bg-pink-50",
    text: "text-pink-700",
    ring: "ring-pink-200",
    hex: "#ec4899",
    emoji: "🛍️",
  },
  Bills: {
    bg: "bg-amber-50",
    text: "text-amber-700",
    ring: "ring-amber-200",
    hex: "#f59e0b",
    emoji: "🧾",
  },
  Other: {
    bg: "bg-slate-100",
    text: "text-slate-700",
    ring: "ring-slate-200",
    hex: "#64748b",
    emoji: "✨",
  },
};

export const STORAGE_KEY = "expense-tracker.expenses.v1";
