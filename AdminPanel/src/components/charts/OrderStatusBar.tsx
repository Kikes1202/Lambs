import { ShoppingCart } from "lucide-react";
import { ORDER_STATUS_SEGMENTS } from "@/lib/data/mock";

export function OrderStatusBar() {
  return (
    <div className="rounded-lg bg-[#1a1a1a] border border-[#2a2a2a] p-5 flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-md bg-[#252525] flex items-center justify-center">
          <ShoppingCart size={15} className="text-[#888]" />
        </div>
        <div>
          <p className="text-sm font-medium text-white">Order Status</p>
          <p className="text-xs text-[#555]">1,247 Orders This Month</p>
        </div>
      </div>

      {/* Segmented bar */}
      <div className="flex rounded-full overflow-hidden h-2.5 gap-0.5">
        {ORDER_STATUS_SEGMENTS.map((seg) => (
          <div
            key={seg.label}
            style={{ width: `${seg.percentage}%`, backgroundColor: seg.color }}
          />
        ))}
      </div>

      {/* Percentages row */}
      <div className="flex justify-between text-xs text-[#888]">
        {ORDER_STATUS_SEGMENTS.map((seg) => (
          <span key={seg.label}>{seg.percentage}%</span>
        ))}
      </div>

      {/* Legend */}
      <div className="flex gap-4">
        {ORDER_STATUS_SEGMENTS.map((seg) => (
          <span key={seg.label} className="flex items-center gap-1.5 text-xs text-[#888]">
            <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: seg.color }} />
            {seg.label}
          </span>
        ))}
      </div>
    </div>
  );
}
