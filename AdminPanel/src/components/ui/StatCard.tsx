import { TrendingUp, TrendingDown, DollarSign, Package, Users, CreditCard } from "lucide-react";
import { cn } from "@/lib/cn";
import type { StatCardData } from "@/types/dashboard";

const ICONS: Record<string, React.ElementType> = {
  dollar: DollarSign,
  package: Package,
  users: Users,
  "credit-card": CreditCard,
};

export function StatCard({ label, value, change, changeAbsolute, icon }: StatCardData) {
  const positive = change >= 0;
  const Icon = ICONS[icon] ?? DollarSign;

  return (
    <div className="rounded-lg bg-[#1a1a1a] border border-[#2a2a2a] p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-[#888]">{label}</span>
        <div className="w-8 h-8 rounded-md bg-[#252525] flex items-center justify-center">
          <Icon size={16} className="text-[#888]" />
        </div>
      </div>
      <p className="text-2xl font-semibold tracking-tight">{value}</p>
      <div className={cn("flex items-center gap-1.5 text-xs", positive ? "text-green-400" : "text-red-400")}>
        {positive ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
        <span>
          {positive ? "+" : ""}{change}% ({changeAbsolute})
        </span>
        <span className="text-[#555]">vs Last Month</span>
      </div>
    </div>
  );
}
