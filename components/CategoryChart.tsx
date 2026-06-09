"use client";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";
import { CATEGORY_STYLES } from "@/lib/constants";
import { formatCurrency, groupByCategory } from "@/lib/utils";
import type { Category, Expense } from "@/lib/types";

interface CategoryChartProps {
  expenses: Expense[];
}

export function CategoryChart({ expenses }: CategoryChartProps) {
  const grouped = groupByCategory(expenses);
  const data = Object.entries(grouped)
    .map(([category, total]) => ({
      name: category as Category,
      value: Number(total.toFixed(2)),
    }))
    .filter((d) => d.value > 0)
    .sort((a, b) => b.value - a.value);

  if (data.length === 0) {
    return (
      <div className="card flex h-72 items-center justify-center p-6 text-sm text-slate-500">
        No spending yet — add an expense to see your category breakdown.
      </div>
    );
  }

  const total = data.reduce((acc, d) => acc + d.value, 0);

  return (
    <div className="card p-5">
      <div className="mb-2 flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-slate-900">By category</h3>
          <p className="text-xs text-slate-500">
            Share of total spending
          </p>
        </div>
        <p className="text-sm font-medium text-slate-600">
          {formatCurrency(total)}
        </p>
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={55}
              outerRadius={90}
              paddingAngle={2}
            >
              {data.map((entry) => (
                <Cell
                  key={entry.name}
                  fill={CATEGORY_STYLES[entry.name].hex}
                />
              ))}
            </Pie>
            <Tooltip
              formatter={(value: number) => formatCurrency(value)}
              contentStyle={{
                borderRadius: 8,
                border: "1px solid #e2e8f0",
                fontSize: 12,
              }}
            />
            <Legend
              verticalAlign="bottom"
              height={36}
              iconType="circle"
              wrapperStyle={{ fontSize: 12 }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
