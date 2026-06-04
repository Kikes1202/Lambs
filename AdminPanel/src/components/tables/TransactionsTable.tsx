"use client";

import { useState } from "react";
import { Filter, ChevronLeft, ChevronRight, ClipboardList } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { TRANSACTIONS } from "@/lib/data/mock";
import type { OrderStatus } from "@/types/dashboard";

const STATUS_LABEL: Record<OrderStatus, string> = {
  delivered: "Delivered",
  shipped: "Shipped",
  processing: "Processing",
  cancelled: "Cancelled",
  pending: "Pending",
  refunded: "Refunded",
};

export function TransactionsTable() {
  const [page] = useState(1);
  const total = 20;

  return (
    <div className="rounded-lg bg-[#1a1a1a] border border-[#2a2a2a] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-[#2a2a2a]">
        <div className="flex items-center gap-3">
          <ClipboardList size={16} className="text-[#888]" />
          <span className="text-sm font-medium text-white">Recent Transactions</span>
          <span className="text-xs text-[#555] bg-[#252525] border border-[#333] rounded px-1.5 py-0.5">
            {total}
          </span>
        </div>
        <button className="flex items-center gap-1.5 text-xs text-[#888] hover:text-white border border-[#2a2a2a] rounded-lg px-3 py-1.5 transition-colors">
          <Filter size={12} />
          Filter
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[#2a2a2a]">
              {["Order Ref", "Buyer", "Total", "Status"].map((h) => (
                <th key={h} className="text-left text-xs text-[#555] font-medium px-5 py-3">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {TRANSACTIONS.map((tx, i) => (
              <tr
                key={tx.id}
                className={`border-b border-[#222] hover:bg-[#1f1f1f] transition-colors ${
                  i === TRANSACTIONS.length - 1 ? "border-b-0" : ""
                }`}
              >
                <td className="px-5 py-3 text-[#888] font-mono text-xs">{tx.orderRef}</td>
                <td className="px-5 py-3 text-white">{tx.buyer}</td>
                <td className="px-5 py-3 text-white font-medium">{tx.total}</td>
                <td className="px-5 py-3">
                  <Badge variant={tx.status}>{STATUS_LABEL[tx.status]}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between px-5 py-3 border-t border-[#2a2a2a]">
        <span className="text-xs text-[#555]">
          {(page - 1) * 6 + 1}-{Math.min(page * 6, total)} of {total}
        </span>
        <div className="flex gap-1">
          <button className="w-6 h-6 flex items-center justify-center rounded border border-[#2a2a2a] text-[#555] hover:text-white transition-colors">
            <ChevronLeft size={13} />
          </button>
          <button className="w-6 h-6 flex items-center justify-center rounded border border-[#2a2a2a] text-[#555] hover:text-white transition-colors">
            <ChevronRight size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}
