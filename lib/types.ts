export type Category =
  | "Food"
  | "Transportation"
  | "Entertainment"
  | "Shopping"
  | "Bills"
  | "Other";

export interface Expense {
  id: string;
  date: string; // ISO date string YYYY-MM-DD
  amount: number;
  category: Category;
  description: string;
  createdAt: string; // ISO timestamp
}

export interface ExpenseFilters {
  search: string;
  category: Category | "All";
  startDate: string | null;
  endDate: string | null;
}

export type ExpenseInput = Omit<Expense, "id" | "createdAt">;
