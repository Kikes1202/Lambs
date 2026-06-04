"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { Clock, MoreHorizontal } from "lucide-react";
import { SALES_CATEGORIES } from "@/lib/data/mock";

export function SalesByCategoryChart() {
  return (
    <div className="rounded-lg bg-[#1a1a1a] border border-[#2a2a2a] p-5 flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-md bg-[#252525] flex items-center justify-center">
            <Clock size={15} className="text-[#888]" />
          </div>
          <div>
            <p className="text-sm font-medium text-white">Sales by Category</p>
            <p className="text-xs text-green-400">+8.4% vs last month</p>
          </div>
        </div>
        <button className="text-[#555] hover:text-white transition-colors">
          <MoreHorizontal size={16} />
        </button>
      </div>

      {/* Donut + Legend */}
      <div className="flex items-center gap-4">
        <div className="relative w-28 h-28 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={SALES_CATEGORIES}
                dataKey="amount"
                cx="50%"
                cy="50%"
                innerRadius={38}
                outerRadius={54}
                paddingAngle={2}
                startAngle={90}
                endAngle={-270}
              >
                {SALES_CATEGORIES.map((cat) => (
                  <Cell key={cat.label} fill={cat.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: 8, fontSize: 12 }}
                formatter={(v: number) => [`$${(v / 1000).toFixed(0)}K`]}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <p className="text-sm font-semibold text-white">$250K</p>
            <p className="text-[10px] text-[#555]">Total</p>
          </div>
        </div>

        <ul className="flex-1 space-y-2">
          {SALES_CATEGORIES.map((cat) => (
            <li key={cat.label} className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 text-[#888]">
                <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: cat.color }} />
                {cat.label}
              </span>
              <span className="flex items-center gap-2">
                <span className="text-white font-medium">{cat.value}</span>
                <span className="text-[#555]">{cat.percentage}%</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
