import React from "react";

interface StatsCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  trend?: string;
  accent?: "mint" | "sky" | "violet" | "amber";
}

const ACCENT_MAP = {
  mint: {
    bar: "bg-emerald-500",
    iconBox: "bg-(--mint-bg) text-(--mint-text) border-(--mint-border)",
    trend: "text-(--mint-text)",
  },
  sky: {
    bar: "bg-sky-500",
    iconBox: "bg-(--sky-bg) text-(--sky-text) border-(--sky-border)",
    trend: "text-(--sky-text)",
  },
  violet: {
    bar: "bg-violet-500",
    iconBox: "bg-(--violet-bg) text-(--violet-text) border-(--violet-border)",
    trend: "text-(--violet-text)",
  },
  amber: {
    bar: "bg-amber-500",
    iconBox: "bg-(--amber-bg) text-(--amber-text) border-(--amber-border)",
    trend: "text-(--amber-text)",
  },
};

export function StatsCard({
  title,
  value,
  icon,
  trend,
  accent = "sky",
}: StatsCardProps) {
  const style = ACCENT_MAP[accent];

  return (
    <div
      style={{ boxShadow: "var(--shadow-card)" }}
      className="group relative overflow-hidden bg-(--bg-surface) p-6 rounded-2xl border border-(--border-color) hover:border-(--brand-blue) transition-all duration-300 hover:-translate-y-1"
    >
      <div className={`absolute top-0 inset-x-0 h-1 ${style.bar}`} />

      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-(--text-secondary)">{title}</span>
        <div
          className={`p-2.5 rounded-xl border transition-transform duration-300 group-hover:scale-110 ${style.iconBox}`}
        >
          {icon}
        </div>
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-2">
        <h3 className="text-3xl font-extrabold tracking-tight text-(--text-primary)">{value}</h3>
      </div>

      {trend && (
        <p className={`mt-2 text-xs font-semibold ${style.trend}`}>{trend}</p>
      )}
    </div>
  );
}
