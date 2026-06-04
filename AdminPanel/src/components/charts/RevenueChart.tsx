"use client";

import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from "recharts";
import { MoreHorizontal } from "lucide-react";
import { REVENUE_DATA } from "@/lib/data/mock";

export function RevenueChart() {
  return (
    <div className="rounded-lg bg-[#1a1a1a] border border-[#2a2a2a] p-5 flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <p className="text-2xl font-semibold">$633,000.00</p>
          <p className="text-xs text-[#888] mt-0.5">Total Revenue (Last Year)</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 text-xs text-[#888]">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-white inline-block" />
              This Year
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#444] inline-block" />
              Prev Year
            </span>
          </div>
          <button className="text-[#555] hover:text-white transition-colors">
            <MoreHorizontal size={16} />
          </button>
        </div>
      </div>

      {/* Chart */}
      <div className="h-52">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={REVENUE_DATA} margin={{ top: 4, right: 0, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="thisYear" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ffffff" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#ffffff" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="prevYear" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#555555" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#555555" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 11, fill: "#555" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tickFormatter={(v) => `$${v / 1000}K`}
              tick={{ fontSize: 11, fill: "#555" }}
              axisLine={false}
              tickLine={false}
              domain={[0, 80000]}
              ticks={[0, 20000, 40000, 60000, 80000]}
            />
            <Tooltip
              contentStyle={{ background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: 8, fontSize: 12 }}
              labelStyle={{ color: "#888" }}
              formatter={(v: number) => [`$${v.toLocaleString()}`, ""]}
            />
            <Area
              type="monotone"
              dataKey="prevYear"
              stroke="#555"
              strokeWidth={1.5}
              fill="url(#prevYear)"
              dot={false}
            />
            <Area
              type="monotone"
              dataKey="thisYear"
              stroke="#ffffff"
              strokeWidth={1.5}
              fill="url(#thisYear)"
              dot={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
