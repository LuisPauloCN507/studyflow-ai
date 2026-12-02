"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { DiaEstudo } from "@/store/useStudyStore";

interface StudyChartProps {
  data: DiaEstudo[];
}

export function StudyChart({ data }: StudyChartProps) {
  return (
    <div
      style={{ boxShadow: "var(--shadow-card)" }}
      className="relative overflow-hidden bg-[var(--bg-surface)] p-6 rounded-2xl border border-[var(--border-color)] hover:border-[var(--brand-blue)] transition-all duration-300 h-full flex flex-col justify-between"
    >
      <div className="brand-gradient-bg absolute top-0 inset-x-0 h-1" />

      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-[var(--text-primary)]">Horas de Estudo na Semana</h3>
          <p className="text-sm text-[var(--text-secondary)]">
            Evolução diária sincronizada com suas sessões de foco.
          </p>
        </div>
        <span className="text-xs font-bold px-3 py-1 rounded-full bg-[var(--violet-bg)] text-[var(--violet-text)] border border-[var(--violet-border)]">
          Tempo Real
        </span>
      </div>
      <div className="h-[260px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <defs>
              <linearGradient id="studyBarGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#5965B3" stopOpacity={1} />
                <stop offset="55%" stopColor="#7C89D9" stopOpacity={0.95} />
                <stop offset="100%" stopColor="#A6B2F5" stopOpacity={0.85} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(124, 137, 217, 0.22)" />
            <XAxis
              dataKey="dia"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#5965B3", fontSize: 12, fontWeight: 700 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#5965B3", fontSize: 12, fontWeight: 600 }}
              unit="h"
            />
            <Tooltip
              cursor={{ fill: "rgba(166, 178, 245, 0.18)" }}
              contentStyle={{
                backgroundColor: "#252B55",
                borderRadius: "12px",
                border: "1px solid #A6B2F5",
                color: "#F7F5F0",
                boxShadow: "0 10px 25px -5px rgba(37, 43, 85, 0.35)",
              }}
              itemStyle={{ color: "#A6B2F5", fontWeight: 700 }}
              labelStyle={{ color: "#F7F5F0", marginBottom: "4px" }}
            />
            <Bar
              dataKey="horas"
              fill="url(#studyBarGradient)"
              radius={[8, 8, 0, 0]}
              animationDuration={900}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
