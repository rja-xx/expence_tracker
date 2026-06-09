# Spendly — Expense Tracker

A modern, professional personal expense tracker built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Recharts**. Data is persisted in `localStorage` so the app runs entirely on the client — no backend required.

## Features

- **Add expenses** with date, amount, category, and description (form validation included).
- **View, edit, and delete** existing expenses inline.
- **Filter** by category, date range, and free-text search across descriptions.
- **Dashboard** with summary cards (total, this month, last month, top category), a 6-month bar chart, and a category-share pie chart.
- **CSV export** of the currently filtered list.
- Six default categories: **Food, Transportation, Entertainment, Shopping, Bills, Other**.
- **Currency formatting** via `Intl.NumberFormat`.
- **Responsive** mobile-first layout.
- **Loading skeletons** and toast feedback for user actions.

## Tech stack

| Concern         | Choice                          |
| --------------- | ------------------------------- |
| Framework       | Next.js 14 (App Router)         |
| Language        | TypeScript (strict)             |
| Styling         | Tailwind CSS 3                  |
| Charts          | Recharts                        |
| Icons           | lucide-react                    |
| Dates           | date-fns                        |
| State           | React hooks + `localStorage`    |

## Project structure

```
.
├── app/
│   ├── layout.tsx          # Root layout + nav
│   ├── page.tsx            # Dashboard
│   ├── globals.css
│   ├── add/page.tsx        # Add expense
│   └── expenses/page.tsx   # List + filters + CSV export
├── components/
│   ├── Navigation.tsx
│   ├── ExpenseForm.tsx     # Validated form (re-used for add & edit)
│   ├── ExpenseList.tsx
│   ├── ExpenseItem.tsx
│   ├── FilterBar.tsx
│   ├── SummaryCard.tsx
│   ├── CategoryChart.tsx   # Pie chart
│   ├── MonthlyChart.tsx    # 6-month bar chart
│   ├── EditExpenseModal.tsx
│   ├── ConfirmDialog.tsx
│   └── Toast.tsx
├── hooks/
│   └── useExpenses.ts      # CRUD + persistence + cross-page sync
├── lib/
│   ├── types.ts
│   ├── constants.ts        # Categories + palette
│   ├── storage.ts          # localStorage layer
│   └── utils.ts            # Currency, dates, CSV, aggregations
└── ...config files
```

## Running locally

Requires **Node.js 18+**.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open the app
open http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

## How to test all features

1. **Dashboard (`/`)** — Open the root URL. You'll see empty-state summary cards and chart placeholders.
2. **Add an expense** — Click **+ Add expense**, fill out the form, submit. Try submitting an empty or future-dated form to see the validation messages.
3. **Edit** — On the dashboard or `/expenses`, click the pencil icon next to any row. A modal opens with the form pre-filled.
4. **Delete** — Click the trash icon. A confirmation dialog appears; confirming removes the item.
5. **Filter & search (`/expenses`)** — Type in the search box, pick a category, set a start/end date. The header total updates live.
6. **Reset filters** — Use **Clear filters** in the filter bar.
7. **CSV export** — On `/expenses`, click **Export CSV**. A `expenses-YYYY-MM-DD.csv` file downloads containing the currently visible rows.
8. **Charts** — After adding expenses across multiple categories and months, the dashboard's category pie chart and 6-month bar chart populate.
9. **Persistence** — Refresh the page. All expenses survive reloads because they're saved to `localStorage` under `expense-tracker.expenses.v1`.
10. **Responsive** — Resize the browser or use device emulation. The grid collapses to a single column and navigation labels hide on small screens.

## Notes on architecture

- `useExpenses` is the single source of truth. Mutations write to `localStorage` **synchronously** before updating React state and then broadcast a `CustomEvent` so other mounted instances of the hook stay in sync within a single tab. The hook also listens to the native `storage` event for cross-tab updates.
- Forms validate inline and never submit with missing or invalid input. Future dates and non-positive amounts are rejected.
- Currency display uses `Intl.NumberFormat("en-US", { currency: "USD" })`; swap the locale in `lib/utils.ts` to localize.
- All data lives in the browser. There is no backend, no analytics, no telemetry beyond what Next.js itself collects (which you can disable).
