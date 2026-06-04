import type {
  StatCardData,
  RevenueDataPoint,
  Transaction,
  ActivityEvent,
  SalesCategoryItem,
  OrderStatusSegment,
} from "@/types/dashboard";

export const STAT_CARDS: StatCardData[] = [
  {
    label: "Monthly revenue",
    value: "$189,540.75",
    change: 27.9,
    changeAbsolute: "$41,310.75",
    icon: "dollar",
  },
  {
    label: "Orders fulfilled",
    value: "21,847",
    change: 18.4,
    changeAbsolute: "3,395",
    icon: "package",
  },
  {
    label: "New customers",
    value: "4,975",
    change: 20.8,
    changeAbsolute: "855",
    icon: "users",
  },
  {
    label: "Refunds issued",
    value: "$8,473.00",
    change: -13.7,
    changeAbsolute: "$1,348.00",
    icon: "credit-card",
  },
];

export const REVENUE_DATA: RevenueDataPoint[] = [
  { month: "Jan", thisYear: 42000, prevYear: 30000 },
  { month: "Feb", thisYear: 38000, prevYear: 28000 },
  { month: "Mar", thisYear: 45000, prevYear: 35000 },
  { month: "Apr", thisYear: 40000, prevYear: 32000 },
  { month: "May", thisYear: 48000, prevYear: 38000 },
  { month: "Jun", thisYear: 52000, prevYear: 40000 },
  { month: "Jul", thisYear: 55000, prevYear: 42000 },
  { month: "Aug", thisYear: 60000, prevYear: 45000 },
  { month: "Sep", thisYear: 58000, prevYear: 48000 },
  { month: "Oct", thisYear: 65000, prevYear: 50000 },
  { month: "Nov", thisYear: 70000, prevYear: 55000 },
  { month: "Dec", thisYear: 80000, prevYear: 60000 },
];

export const TRANSACTIONS: Transaction[] = [
  { id: "1", orderRef: "ORD-2024-001", buyer: "Sarah Johnson", total: "$2,499.00", status: "delivered" },
  { id: "2", orderRef: "ORD-2024-002", buyer: "Michael Chen", total: "$1,348.00", status: "shipped" },
  { id: "3", orderRef: "ORD-2024-003", buyer: "Emma Wilson", total: "$1,198.00", status: "processing" },
  { id: "4", orderRef: "ORD-2024-004", buyer: "James Rodriguez", total: "$799.00", status: "delivered" },
  { id: "5", orderRef: "ORD-2024-005", buyer: "Lisa Park", total: "$599.00", status: "cancelled" },
  { id: "6", orderRef: "ORD-2024-006", buyer: "David Kim", total: "$5,498.00", status: "shipped" },
];

export const ACTIVITY_EVENTS: ActivityEvent[] = [
  { id: "1", type: "payment_received", title: "Payment Received", user: "Alex Morgan", timestamp: "2 minutes ago" },
  { id: "2", type: "invoice_sent", title: "Invoice Sent", user: "Jamie Lee", timestamp: "6 minutes ago" },
  { id: "3", type: "subscription_upgraded", title: "Subscription Upgraded", user: "Noah Roberts", timestamp: "12 minutes ago" },
  { id: "4", type: "refund_issued", title: "Refund Issued", user: "Olivia White", timestamp: "18 minutes ago" },
  { id: "5", type: "password_reset", title: "Password Reset", user: "Ethan Parker", timestamp: "24 minutes ago" },
  { id: "6", type: "new_comment", title: "New Comment", user: "", timestamp: "32 minutes ago" },
];

export const SALES_CATEGORIES: SalesCategoryItem[] = [
  { label: "Electronics", value: "$145K", amount: 145000, percentage: 58, color: "#6366f1" },
  { label: "Accessories", value: "$62K", amount: 62000, percentage: 25, color: "#8b5cf6" },
  { label: "Software", value: "$33K", amount: 33000, percentage: 13, color: "#a78bfa" },
  { label: "Other", value: "$10K", amount: 10000, percentage: 4, color: "#374151" },
];

export const ORDER_STATUS_SEGMENTS: OrderStatusSegment[] = [
  { label: "Processing", percentage: 12.5, color: "#6366f1" },
  { label: "Shipped", percentage: 33.9, color: "#8b5cf6" },
  { label: "Delivered", percentage: 53.6, color: "#a78bfa" },
];
