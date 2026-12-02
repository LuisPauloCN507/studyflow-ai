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
    iconBox: "bg-[var(--mint-bg)] text-[var(--mint-text)] border-[var(--mint-border)]",
    trend: "text-[var(--mint-text)]",
  },
  sky: {
    bar: "bg-sky-500",
    iconBox: "bg-[var(--sky-bg)] text-[var(--sky-text)] border-[var(--sky-border)]",
    trend: "text-[var(--sky-text)]",
  },
  violet: {
    bar: "bg-violet-500",
    iconBox: "bg-[var(--violet-bg)] text-[var(--violet-text)] border-[var(--violet-border)]",
    trend: "text-[var(--violet-text)]",
  },
  amber: {
    bar: "bg-amber-500",
    iconBox: "bg-[var(--amber-bg)] text-[var(--amber-text)] border-[var(--amber-border)]",
    trend: "text-[var(--amber-text)]",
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
      className="group relative overflow-hidden bg-[var(--bg-surface)] p-6 rounded-2xl border border-[var(--border-color)] hover:border-[var(--brand-blue)] transition-all duration-300 hover:-translate-y-1"
    >
      <div className={`absolute top-0 inset-x-0 h-1 ${style.bar}`} />

      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-[var(--text-secondary)]">{title}</span>
        <div
          className={`p-2.5 rounded-xl border transition-transform duration-300 group-hover:scale-110 ${style.iconBox}`}
        >
          {icon}
        </div>
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-2">
        <h3 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">{value}</h3>
      </div>

      {trend && (
        <p className={`mt-2 text-xs font-semibold ${style.trend}`}>{trend}</p>
      )}
    </div>
  );
}
