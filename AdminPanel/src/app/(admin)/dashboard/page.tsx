import { Download, Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { StatCard } from "@/components/ui/StatCard";
import { RevenueChart } from "@/components/charts/RevenueChart";
import { OrderStatusBar } from "@/components/charts/OrderStatusBar";
import { SalesByCategoryChart } from "@/components/charts/SalesByCategoryChart";
import { TransactionsTable } from "@/components/tables/TransactionsTable";
import { RecentActivityFeed } from "@/components/activity/RecentActivityFeed";
import { STAT_CARDS } from "@/lib/data/mock";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white">Welcome Back, John!</h1>
          <p className="text-sm text-[#888] mt-1">
            Today you have{" "}
            <span className="text-white font-medium">12 orders</span> to fulfill,{" "}
            <span className="text-white font-medium">3 returns</span> pending
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="md">
            <Download size={14} />
            Export
          </Button>
          <Button variant="primary" size="md">
            <Plus size={14} />
            Add Product
          </Button>
        </div>
      </div>

      {/* Row 1 — Stat cards */}
      <div className="grid grid-cols-4 gap-4">
        {STAT_CARDS.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </div>

      {/* Row 2 — Revenue + Order Status */}
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2">
          <RevenueChart />
        </div>
        <div className="col-span-1 flex flex-col gap-4">
          <OrderStatusBar />
          <SalesByCategoryChart />
        </div>
      </div>

      {/* Row 3 — Transactions + Activity */}
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2">
          <TransactionsTable />
        </div>
        <div className="col-span-1">
          <RecentActivityFeed />
        </div>
      </div>
    </div>
  );
}
