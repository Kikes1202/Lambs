"use client";

import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, Search, Bell, ArrowLeft } from "lucide-react";

const PAGE_TITLES: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/orders": "Orders",
  "/returns": "Returns",
  "/products": "Products",
  "/shipping": "Shipping",
  "/customers": "Customers",
  "/messages": "Messages",
  "/overview": "Overview",
  "/reports": "Reports",
  "/finances": "Finances",
};

export function Topbar() {
  const pathname = usePathname();
  const router = useRouter();
  const title = PAGE_TITLES[pathname] ?? "Dashboard";

  return (
    <header className="h-14 flex items-center justify-between px-5 bg-[#0f0f0f] border-b border-[#1f1f1f]">
      <div className="flex items-center gap-2 text-white">
        <LayoutDashboard size={16} className="text-[#888]" />
        <span className="text-sm font-medium">{title}</span>
      </div>

      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="flex items-center gap-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-3 py-1.5 w-64">
          <Search size={13} className="text-[#555] shrink-0" />
          <input
            type="text"
            placeholder="Search orders, customers..."
            className="bg-transparent text-sm text-[#888] placeholder-[#444] outline-none flex-1 min-w-0"
          />
          <kbd className="text-[10px] text-[#444] bg-[#252525] border border-[#333] rounded px-1 py-0.5 font-mono">
            ⌘K
          </kbd>
        </div>

        {/* Back to landing */}
        <button
          onClick={() => router.push('/')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1a1a1a] border border-[#2a2a2a] text-[#888] hover:text-white hover:border-[#444] transition-colors text-xs font-medium"
        >
          <ArrowLeft size={13} />
          Site
        </button>

        {/* Bell */}
        <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#1a1a1a] border border-[#2a2a2a] text-[#888] hover:text-white transition-colors">
          <Bell size={15} />
        </button>

        {/* Avatar */}
        <button className="w-8 h-8 rounded-full bg-[#2a2a2a] flex items-center justify-center text-xs font-semibold text-white">
          J
        </button>
      </div>
    </header>
  );
}
