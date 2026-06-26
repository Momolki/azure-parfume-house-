import { useMemo, useState } from "react";
import type { Order, OrderStatus } from "../../types";
import { useSite } from "../../store/SiteContext";
import { useUI } from "../../store/UIContext";
import {
  ORDER_STATUSES,
  statusColor,
  statusLabel,
  formatDate,
  PAYMENT_METHODS,
} from "../../data/orderStatus";
import { CloseIcon, TruckIcon, TrashIcon, PackageIcon } from "../icons";
import { Btn } from "./AdminUI";

const FILTERS: { key: OrderStatus | "all"; label: string }[] = [
  { key: "all", label: "الكل" },
  ...ORDER_STATUSES.map((s) => ({ key: s.key as OrderStatus, label: s.label })),
  { key: "cancelled", label: "ملغى" },
];

export default function AdminOrders() {
  const { orders, updateOrderStatus, deleteOrder, money } = useSite();
  const { toast } = useUI();
  const [filter, setFilter] = useState<OrderStatus | "all">("all");
  const [selected, setSelected] = useState<Order | null>(null);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders
      .filter((o) => filter === "all" || o.status === filter)
      .filter(
        (o) =>
          !q ||
          o.id.toLowerCase().includes(q) ||
          o.customer.name.toLowerCase().includes(q) ||
          o.customer.phone.includes(q)
      );
  }, [orders, filter, query]);

  const stats = useMemo(
    () => ({
      total: orders.length,
      pending: orders.filter((o) =>
        ["pending", "confirmed", "processing"].includes(o.status)
      ).length,
      shipped: orders.filter((o) => o.status === "shipped").length,
      delivered: orders.filter((o) => o.status === "delivered").length,
    }),
    [orders]
  );

  const changeStatus = (id: string, status: OrderStatus) => {
    updateOrderStatus(id, status);
    setSelected((s) => (s && s.id === id ? { ...s, status } : s));
    toast(`تم تحديث الحالة إلى: ${statusLabel(status)}`);
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-bold text-gold-100">
          إدارة الطلبات
        </h2>
        <p className="text-sm text-gold-100/55">
          تابع الطلبات وحدّث حالتها لتتحدّث فورًا لدى العميل في صفحة التتبع
        </p>
      </div>

      {/* stat row */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "إجمالي الطلبات", value: stats.total, icon: "📦" },
          { label: "قيد المعالجة", value: stats.pending, icon: "⏳" },
          { label: "تم الشحن", value: stats.shipped, icon: "🚚" },
          { label: "تم التوصيل", value: stats.delivered, icon: "✅" },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-gold-400/15 bg-ink-800/50 p-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-lg">{s.icon}</span>
              <span className="font-display text-2xl font-bold text-gold-gradient">
                {s.value}
              </span>
            </div>
            <div className="mt-1 text-xs text-gold-100/55">{s.label}</div>
          </div>
        ))}
      </div>

      {/* search + filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="بحث برقم الطلب أو الاسم أو الهاتف..."
          className="flex-1 rounded-xl border border-gold-400/20 bg-ink-900/60 px-4 py-2.5 text-sm text-gold-100 outline-none transition placeholder:text-gold-100/40 focus:border-gold-400/60"
        />
      </div>
      <div className="hide-scrollbar flex gap-2 overflow-x-auto pb-1">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-medium transition ${
              filter === f.key
                ? "bg-gradient-to-l from-gold-400 to-gold-500 text-ink-900"
                : "border border-gold-400/20 text-gold-100/60 hover:bg-gold-400/10"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* orders list */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-gold-400/15 bg-ink-800/40 py-16 text-center">
          <PackageIcon className="mx-auto mb-3 h-10 w-10 text-gold-100/30" />
          <p className="text-gold-100/60">لا توجد طلبات مطابقة</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((o) => (
            <div
              key={o.id}
              className="rounded-2xl border border-gold-400/15 bg-ink-800/50 p-4"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-lg bg-gold-400/10 px-2.5 py-1 font-mono text-xs font-bold tracking-wider text-gold-200">
                  {o.id}
                </span>
                <span
                  className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${statusColor(
                    o.status
                  )}`}
                >
                  {statusLabel(o.status)}
                </span>
                <span className="text-xs text-gold-100/45">
                  {formatDate(o.createdAt)}
                </span>
                <span className="mr-auto font-display text-lg font-bold text-gold-300">
                  {money(o.total)}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <div className="text-sm">
                  <span className="font-medium text-gold-100">
                    {o.customer.name}
                  </span>
                  <span className="mx-2 text-gold-100/40">•</span>
                  <span className="text-gold-100/60">{o.customer.phone}</span>
                  <span className="mx-2 text-gold-100/40">•</span>
                  <span className="text-gold-100/60">{o.customer.city}</span>
                </div>
                <div className="flex gap-2">
                  <select
                    value={o.status}
                    onChange={(e) =>
                      changeStatus(o.id, e.target.value as OrderStatus)
                    }
                    className="rounded-xl border border-gold-400/20 bg-ink-900/60 px-3 py-2 text-xs font-medium text-gold-100 outline-none focus:border-gold-400/60"
                  >
                    {[...ORDER_STATUSES, { key: "cancelled", label: "ملغى" }].map(
                      (s) => (
                        <option key={s.key} value={s.key}>
                          {s.label}
                        </option>
                      )
                    )}
                  </select>
                  <button
                    onClick={() => setSelected(o)}
                    className="rounded-xl border border-gold-400/20 px-3 py-2 text-xs font-bold text-gold-200 transition hover:bg-gold-400/10"
                  >
                    التفاصيل
                  </button>
                  <button
                    onClick={() => {
                      if (confirm("حذف هذا الطلب نهائيًا؟")) {
                        deleteOrder(o.id);
                        toast("تم حذف الطلب", "info");
                      }
                    }}
                    className="grid h-9 w-9 place-items-center rounded-xl border border-red-500/20 text-red-400/70 transition hover:bg-red-500/10 hover:text-red-400"
                  >
                    <TrashIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* details modal */}
      {selected && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
          <div
            className="animate-fade-in absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          />
          <div className="animate-scale-in hide-scrollbar relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-gold-400/20 bg-ink-900 p-6">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <TruckIcon className="h-5 w-5 text-gold-400" />
                <h3 className="font-display text-lg font-bold text-gold-100">
                  تفاصيل الطلب
                </h3>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="grid h-9 w-9 place-items-center rounded-full text-gold-200 hover:bg-gold-400/10"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-gold-400/10 px-4 py-2.5">
              <span className="text-xs text-gold-100/55">رقم التتبع</span>
              <span className="font-mono font-bold tracking-wider text-gold-200">
                {selected.id}
              </span>
            </div>

            {/* customer */}
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <Info label="العميل" value={selected.customer.name} />
              <Info label="الهاتف" value={selected.customer.phone} />
              <Info label="المدينة" value={selected.customer.city} />
              <Info
                label="طريقة الدفع"
                value={
                  PAYMENT_METHODS.find((p) => p.key === selected.paymentMethod)
                    ?.label ?? selected.paymentMethod
                }
              />
            </div>
            {selected.customer.address && (
              <div className="mt-3 rounded-xl border border-gold-400/15 bg-ink-800/40 p-3 text-sm">
                <div className="text-xs text-gold-100/45">عنوان التوصيل</div>
                <div className="text-gold-100">{selected.customer.address}</div>
                {selected.customer.notes && (
                  <div className="mt-1 text-xs text-gold-200/70">
                    ملاحظة: {selected.customer.notes}
                  </div>
                )}
              </div>
            )}

            {/* items */}
            <div className="mt-4 space-y-2">
              <div className="text-xs font-bold text-gold-100/60">المنتجات</div>
              {selected.items.map((it) => (
                <div
                  key={it.productId}
                  className="flex items-center gap-3 rounded-xl border border-gold-400/15 bg-ink-800/40 p-2.5"
                >
                  <img
                    src={it.image}
                    alt={it.name}
                    className="h-12 w-12 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <div className="text-sm font-medium text-gold-100">
                      {it.name}
                    </div>
                    <div className="text-xs text-gold-100/45">
                      {it.volume} × {it.quantity}
                    </div>
                  </div>
                  <span className="text-sm font-bold text-gold-300">
                    {money(it.price * it.quantity)}
                  </span>
                </div>
              ))}
              <div className="flex items-center justify-between border-t border-gold-400/15 pt-3">
                <span className="font-bold text-gold-100">الإجمالي</span>
                <span className="font-display text-xl font-bold text-gold-gradient">
                  {money(selected.total)}
                </span>
              </div>
            </div>

            {/* status changer */}
            <div className="mt-4">
              <div className="mb-2 text-xs font-bold text-gold-100/60">
                تغيير الحالة
              </div>
              <div className="flex flex-wrap gap-2">
                {[...ORDER_STATUSES, { key: "cancelled", label: "ملغى" }].map(
                  (s) => (
                    <button
                      key={s.key}
                      onClick={() => changeStatus(selected.id, s.key as OrderStatus)}
                      className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                        selected.status === s.key
                          ? "bg-gradient-to-l from-gold-400 to-gold-500 text-ink-900"
                          : "border border-gold-400/20 text-gold-100/60 hover:bg-gold-400/10"
                      }`}
                    >
                      {s.label}
                    </button>
                  )
                )}
              </div>
            </div>

            <Btn className="mt-5 w-full" onClick={() => setSelected(null)}>
              إغلاق
            </Btn>
          </div>
        </div>
      )}
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-gold-400/15 bg-ink-800/40 p-3">
      <div className="text-xs text-gold-100/45">{label}</div>
      <div className="font-medium text-gold-100">{value}</div>
    </div>
  );
}
