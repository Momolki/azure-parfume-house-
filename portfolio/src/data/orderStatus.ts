import type { OrderStatus } from "../types";

export interface StatusDef {
  key: OrderStatus;
  label: string;
  description: string;
  icon: string;
}

export const ORDER_STATUSES: StatusDef[] = [
  {
    key: "pending",
    label: "قيد المراجعة",
    description: "استلمنا طلبك وجارٍ مراجعته من فريقنا",
    icon: "📋",
  },
  {
    key: "confirmed",
    label: "تم التأكيد",
    description: "تم تأكيد طلبك بنجاح وتجهيزه للمعالجة",
    icon: "✅",
  },
  {
    key: "processing",
    label: "قيد التجهيز",
    description: "نقوم بتجهيز وتغليف طلبك بعناية فائقة",
    icon: "📦",
  },
  {
    key: "shipped",
    label: "تم الشحن",
    description: "سلّمنا طلبك إلى شركة الشحن وهو في الطريق",
    icon: "🚚",
  },
  {
    key: "delivered",
    label: "تم التوصيل",
    description: "وصل طلبك إليك. نتمنى لك تجربة عطرية رائعة!",
    icon: "🎉",
  },
];

export const CANCELLED_STATUS: StatusDef = {
  key: "cancelled",
  label: "ملغى",
  description: "تم إلغاء هذا الطلب",
  icon: "❌",
};

export const PAYMENT_METHODS: { key: string; label: string }[] = [
  { key: "cash_on_delivery", label: "الدفع عند الاستلام" },
  { key: "bank_transfer", label: "تحويل بنكي" },
];

export function statusLabel(key: OrderStatus): string {
  return key === "cancelled"
    ? CANCELLED_STATUS.label
    : ORDER_STATUSES.find((s) => s.key === key)?.label ?? key;
}

export function statusIndex(key: OrderStatus): number {
  return ORDER_STATUSES.findIndex((s) => s.key === key);
}

export function statusColor(key: OrderStatus): string {
  const map: Record<OrderStatus, string> = {
    pending: "bg-amber-500/15 text-amber-700",
    confirmed: "bg-blue-500/15 text-blue-700",
    processing: "bg-violet-500/15 text-violet-700",
    shipped: "bg-cyan-500/15 text-cyan-700",
    delivered: "bg-green-500/15 text-green-700",
    cancelled: "bg-red-500/15 text-red-600",
  };
  return map[key];
}

export function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("ar-MA", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

export function generateTrackingId(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "";
  for (let i = 0; i < 6; i++)
    s += chars[Math.floor(Math.random() * chars.length)];
  return `AZ-${s}`;
}
