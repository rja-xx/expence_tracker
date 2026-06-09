import type { LucideIcon } from "lucide-react";

interface SummaryCardProps {
  label: string;
  value: string;
  hint?: string;
  icon: LucideIcon;
  accent?: "brand" | "emerald" | "amber" | "rose" | "slate";
  trend?: { value: number; label: string } | null;
}

const accentClasses: Record<NonNullable<SummaryCardProps["accent"]>, string> = {
  brand: "bg-brand-50 text-brand-700",
  emerald: "bg-emerald-50 text-emerald-700",
  amber: "bg-amber-50 text-amber-700",
  rose: "bg-rose-50 text-rose-700",
  slate: "bg-slate-100 text-slate-700",
};

export function SummaryCard({
  label,
  value,
  hint,
  icon: Icon,
  accent = "brand",
  trend,
}: SummaryCardProps) {
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <span
          className={`flex h-9 w-9 items-center justify-center rounded-lg ${accentClasses[accent]}`}
        >
          <Icon className="h-5 w-5" />
        </span>
      </div>
      <p className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">
        {value}
      </p>
      {hint && (
        <p className="mt-1 text-xs text-slate-500">{hint}</p>
      )}
      {trend && (
        <p
          className={`mt-2 inline-flex items-center text-xs font-medium ${
            trend.value > 0
              ? "text-rose-600"
              : trend.value < 0
              ? "text-emerald-600"
              : "text-slate-500"
          }`}
        >
          {trend.value > 0 ? "▲" : trend.value < 0 ? "▼" : "•"}{" "}
          {Math.abs(trend.value).toFixed(1)}% {trend.label}
        </p>
      )}
    </div>
  );
}
