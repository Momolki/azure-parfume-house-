import { useSite } from "../../store/SiteContext";
import { useUI } from "../../store/UIContext";
import type { AdminTab } from "./AdminApp";
import { ArrowLeftIcon, BagIcon, SparkleIcon, StarIcon } from "../icons";

export default function AdminOverview({
  onNavigate,
}: {
  onNavigate: (t: AdminTab) => void;
}) {
  const { content, cart, money, orders } = useSite();
  const { setView } = useUI();

  const recentOrders = [...orders].slice(0, 4);
  const revenue = orders
    .filter((o) => o.status !== "cancelled")
    .reduce((s, o) => s + o.total, 0);

  const stats = [
    { label: "إجمالي العطور", value: content.products.length, icon: "🧴", tab: "products" as AdminTab },
    { label: "الطلبات", value: orders.length, icon: "📦", tab: "orders" as AdminTab },
    {
      label: "طلبات قيد المعالجة",
      value: orders.filter((o) =>
        ["pending", "confirmed", "processing", "shipped"].includes(o.status)
      ).length,
      icon: "🚚",
      tab: "orders" as AdminTab,
    },
    { label: "الفئات", value: content.categories.length, icon: "🗂️", tab: "categories" as AdminTab },
  ];

  const avgPrice = content.products.length
    ? Math.round(
        content.products.reduce((s, p) => s + p.price, 0) / content.products.length
      )
    : 0;

  const recent = [...content.products]
    .sort((a, b) => Number(b.featured) - Number(a.featured))
    .slice(0, 4);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-gold-100">
          نظرة عامة
        </h2>
        <p className="text-sm text-gold-100/55">
          مرحبًا بك في لوحة تحكم {content.brand.name} ✦
        </p>
      </div>

      {/* stat cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <button
            key={s.label}
            onClick={() => onNavigate(s.tab)}
            className="rounded-2xl border border-gold-400/15 bg-gradient-to-br from-ink-800/70 to-ink-900/40 p-5 text-right transition hover:-translate-y-1 hover:border-gold-400/40"
          >
            <div className="flex items-center justify-between">
              <span className="text-2xl">{s.icon}</span>
              <span className="font-display text-3xl font-bold text-gold-gradient">
                {s.value}
              </span>
            </div>
            <div className="mt-2 text-sm text-gold-100/60">{s.label}</div>
          </button>
        ))}
      </div>

      {/* highlights */}
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="rounded-2xl border border-gold-400/15 bg-ink-800/50 p-6 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-gold-100">
              العطور المميّزة
            </h3>
            <button
              onClick={() => onNavigate("products")}
              className="flex items-center gap-1 text-xs text-gold-300 hover:text-gold-200"
            >
              عرض الكل
              <ArrowLeftIcon className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {recent.map((p) => (
              <div key={p.id} className="text-center">
                <div className="aspect-square overflow-hidden rounded-xl border border-gold-400/15">
                  <img src={p.image} alt={p.name} className="h-full w-full object-cover" />
                </div>
                <div className="mt-2 truncate text-xs font-medium text-gold-100">
                  {p.name}
                </div>
                <div className="font-display text-sm font-bold text-gold-300">
                  {money(p.price)}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-gold-400/15 bg-ink-800/50 p-6">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold-400/15 text-gold-300">
                <SparkleIcon className="h-5 w-5" />
              </span>
              <div>
                <div className="text-xs text-gold-100/55">متوسط السعر</div>
                <div className="font-display text-2xl font-bold text-gold-100">
                  {money(avgPrice)}
                </div>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-gold-400/15 bg-ink-800/50 p-6">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-green-500/15 text-green-400">
                <SparkleIcon className="h-5 w-5" />
              </span>
              <div>
                <div className="text-xs text-gold-100/55">إجمالي المبيعات</div>
                <div className="font-display text-2xl font-bold text-gold-100">
                  {money(revenue)}
                </div>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-gold-400/15 bg-ink-800/50 p-6">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold-400/15 text-gold-300">
                <BagIcon className="h-5 w-5" />
              </span>
              <div>
                <div className="text-xs text-gold-100/55">السلة الحالية</div>
                <div className="font-display text-2xl font-bold text-gold-100">
                  {cart.length} منتج
                </div>
              </div>
            </div>
          </div>
          <button
            onClick={() => setView("site")}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-gold-400 to-gold-500 py-3.5 text-sm font-bold text-ink-900 transition hover:shadow-lg hover:shadow-gold-500/30"
          >
            <StarIcon className="h-4 w-4" />
            معاينة الموقع
          </button>
        </div>
      </div>

      {/* recent orders */}
      <div className="rounded-2xl border border-gold-400/15 bg-ink-800/50 p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-display text-lg font-bold text-gold-100">
            أحدث الطلبات
          </h3>
          <button
            onClick={() => onNavigate("orders")}
            className="flex items-center gap-1 text-xs text-gold-300 hover:text-gold-200"
          >
            عرض الكل
            <ArrowLeftIcon className="h-3.5 w-3.5" />
          </button>
        </div>
        {recentOrders.length === 0 ? (
          <p className="py-6 text-center text-sm text-gold-100/50">
            لا توجد طلبات بعد
          </p>
        ) : (
          <div className="space-y-2">
            {recentOrders.map((o) => (
              <button
                key={o.id}
                onClick={() => onNavigate("orders")}
                className="flex w-full items-center gap-3 rounded-xl border border-gold-400/10 p-3 text-right transition hover:bg-gold-400/5"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gold-400/10 text-lg">
                  📦
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold tracking-wider text-gold-200">
                      {o.id}
                    </span>
                  </div>
                  <div className="truncate text-xs text-gold-100/55">
                    {o.customer.name} • {o.customer.city}
                  </div>
                </div>
                <div className="text-left">
                  <div className="font-display text-sm font-bold text-gold-300">
                    {money(o.total)}
                  </div>
                  <div className="text-[11px] text-gold-100/40">
                    {o.items.length} منتج
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
