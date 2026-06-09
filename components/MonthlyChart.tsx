"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { formatCurrency, lastNMonthsSpending } from "@/lib/utils";
import type { Expense } from "@/lib/types";

interface MonthlyChartProps {
  expenses: Expense[];
  months?: number;
}

export function MonthlyChart({ expenses, months = 6 }: MonthlyChartProps) {
  const data = lastNMonthsSpending(expenses, months);
  const hasAny = data.some((d) => d.total > 0);

  return (
    <div className="card p-5">
      <div className="mb-2 flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-slate-900">
            Monthly spending
          </h3>
          <p className="text-xs text-slate-500">
            Last {months} months
          </p>
        </div>
      </div>

      {hasAny ? (
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 10, right: 8, bottom: 0, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis
                dataKey="label"
                tickLine={false}
                axisLine={false}
                fontSize={12}
                stroke="#64748b"
              />
              <YAxis
                tickFormatter={(v) => (v >= 1000 ? `$${(v / 1000).toFixed(1)}k` : `$${v}`)}
                tickLine={false}
                axisLine={false}
                fontSize={12}
                stroke="#64748b"
                width={48}
              />
              <Tooltip
                formatter={(value: number) => [formatCurrency(value), "Total"]}
                contentStyle={{
                  borderRadius: 8,
                  border: "1px solid #e2e8f0",
                  fontSize: 12,
                }}
                cursor={{ fill: "rgba(58, 94, 246, 0.06)" }}
              />
              <Bar dataKey="total" fill="#3a5ef6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="flex h-64 items-center justify-center text-sm text-slate-500">
          Add an expense to see your trend.
        </div>
      )}
    </div>
  );
}
