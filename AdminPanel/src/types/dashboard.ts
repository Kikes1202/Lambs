export type OrderStatus =
  | "pending"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "refunded";

export type ActivityEventType =
  | "payment_received"
  | "invoice_sent"
  | "subscription_upgraded"
  | "refund_issued"
  | "password_reset"
  | "new_comment";

export interface StatCardData {
  label: string;
  value: string;
  change: number;
  changeAbsolute: string;
  icon: string;
}

export interface RevenueDataPoint {
  month: string;
  thisYear: number;
  prevYear: number;
}

export interface Transaction {
  id: string;
  orderRef: string;
  buyer: string;
  total: string;
  status: OrderStatus;
}

export interface ActivityEvent {
  id: string;
  type: ActivityEventType;
  title: string;
  user: string;
  timestamp: string;
}

export interface SalesCategoryItem {
  label: string;
  value: string;
  amount: number;
  percentage: number;
  color: string;
}

export interface OrderStatusSegment {
  label: string;
  percentage: number;
  color: string;
}
