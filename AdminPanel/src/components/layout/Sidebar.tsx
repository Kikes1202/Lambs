"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, ShoppingCart, RotateCcw, Package, Tags, Boxes,
  Truck, Users, MessageSquare, Globe, BarChart2, Wallet,
  PanelLeftClose, PanelLeft, ChevronDown, ChevronRight, Settings,
} from "lucide-react";
import { cn } from "@/lib/cn";

const NAV_SECTIONS = [
  {
    label: "Main",
    items: [
      { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
      { icon: ShoppingCart, label: "Orders", href: "/orders" },
      { icon: RotateCcw, label: "Returns", href: "/returns" },
    ],
  },
  {
    label: "Catalog",
    items: [
      {
        icon: Package,
        label: "Products",
        href: "/products",
        children: [
          { label: "All Products", href: "/products/all" },
          { label: "Categories", href: "/products/categories" },
          { label: "Inventory", href: "/products/inventory" },
        ],
      },
      { icon: Truck, label: "Shipping", href: "/shipping" },
    ],
  },
  {
    label: "Customers",
    items: [
      { icon: Users, label: "All Customers", href: "/customers" },
      { icon: MessageSquare, label: "Messages", href: "/messages" },
    ],
  },
  {
    label: "Analytics",
    items: [
      { icon: Globe, label: "Overview", href: "/overview" },
      { icon: BarChart2, label: "Reports", href: "/reports" },
      { icon: Wallet, label: "Finances", href: "/finances" },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [productsOpen, setProductsOpen] = useState(true);

  return (
    <aside
      className={cn(
        "fixed top-0 left-0 h-screen flex flex-col bg-[#0f0f0f] border-r border-[#1f1f1f] transition-all duration-200 z-40",
        collapsed ? "w-[60px]" : "w-[220px]"
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-3 border-b border-[#1f1f1f] min-h-[56px]">
        {!collapsed && (
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded bg-violet-600 flex items-center justify-center text-xs font-bold text-white shrink-0">
              A
            </div>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-white">Acme Store</p>
              <p className="text-[10px] text-[#555]">Ecommerce</p>
            </div>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="ml-auto text-[#555] hover:text-white transition-colors p-1 rounded"
        >
          {collapsed ? <PanelLeft size={16} /> : <PanelLeftClose size={16} />}
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3 space-y-4 px-2">
        {NAV_SECTIONS.map((section) => (
          <div key={section.label}>
            {!collapsed && (
              <p className="text-[10px] uppercase tracking-widest text-[#444] px-2 mb-1.5">
                {section.label}
              </p>
            )}
            <ul className="space-y-0.5">
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
                const hasChildren = "children" in item && item.children;

                return (
                  <li key={item.label}>
                    {hasChildren ? (
                      <>
                        <button
                          onClick={() => setProductsOpen(!productsOpen)}
                          className={cn(
                            "w-full flex items-center gap-2.5 px-2 py-1.5 rounded-md text-sm transition-colors",
                            isActive ? "bg-[#1f1f1f] text-white" : "text-[#888] hover:bg-[#1a1a1a] hover:text-white"
                          )}
                        >
                          <Icon size={15} className="shrink-0" />
                          {!collapsed && (
                            <>
                              <span className="flex-1 text-left">{item.label}</span>
                              {productsOpen ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                            </>
                          )}
                        </button>
                        {!collapsed && productsOpen && (
                          <ul className="mt-0.5 ml-4 pl-2 border-l border-[#2a2a2a] space-y-0.5">
                            {item.children!.map((child) => (
                              <li key={child.label}>
                                <Link
                                  href={child.href}
                                  className={cn(
                                    "block px-2 py-1.5 text-sm rounded-md transition-colors",
                                    pathname === child.href
                                      ? "text-white"
                                      : "text-[#666] hover:text-white"
                                  )}
                                >
                                  {child.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </>
                    ) : (
                      <Link
                        href={item.href}
                        className={cn(
                          "flex items-center gap-2.5 px-2 py-1.5 rounded-md text-sm transition-colors",
                          isActive
                            ? "bg-[#1f1f1f] text-white"
                            : "text-[#888] hover:bg-[#1a1a1a] hover:text-white"
                        )}
                      >
                        <Icon size={15} className="shrink-0" />
                        {!collapsed && <span>{item.label}</span>}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="border-t border-[#1f1f1f] p-3">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-full bg-[#2a2a2a] flex items-center justify-center text-xs font-semibold text-white shrink-0">
            J
          </div>
          {!collapsed && (
            <div className="flex-1 leading-tight min-w-0">
              <p className="text-xs font-medium text-white truncate">John Doe</p>
              <p className="text-[10px] text-[#555] truncate">john@acme.store</p>
            </div>
          )}
          {!collapsed && (
            <button className="text-[#555] hover:text-white transition-colors">
              <Settings size={14} />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
