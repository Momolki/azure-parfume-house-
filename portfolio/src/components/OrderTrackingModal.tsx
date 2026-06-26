import { useEffect, useState } from "react";
import type { Order } from "../types";
import { useSite } from "../store/SiteContext";
import { useUI } from "../store/UIContext";
import {
  ORDER_STATUSES,
  CANCELLED_STATUS,
  statusIndex,
  statusColor,
  statusLabel,
  formatDate,
  PAYMENT_METHODS,
} from "../data/orderStatus";
import { CloseIcon, SearchIcon, TruckIcon, CopyIcon, CheckIcon } from "./icons";

export default function OrderTrackingModal() {
  const { findOrder, money } = useSite();
  const { trackingOpen, closeTracking, trackingCode, toast } = useUI();
  const [code, setCode] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const [searched, setSearched] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (trackingOpen) {
      setCode(trackingCode);
      setOrder(trackingCode ? findOrder(trackingCode) : null);
      setSearched(Boolean(trackingCode));
    } else {
      setOrder(null);
      setSearched(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trackingOpen, trackingCode]);

  if (!trackingOpen) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = findOrder(code);
    setOrder(found);
    setSearched(true);
    if (!found) toast("لم نعثر على طلب بهذا الرقم", "error");
  };

  const close = () => {
    setCode("");
    setOrder(null);
    setSearched(false);
    closeTracking();
  };

  const copyCode = () => {
    navigator.clipboard?.writeText(order?.id ?? "");
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const currentIdx = order ? statusIndex(order.status) : -1;
  const dateFor = (status: string) =>
    order?.history.filter((h) => h.status === status).pop()?.date;
  const paymentLabel =
    PAYMENT_METHODS.find((p) => p.key === order?.paymentMethod)?.label ??
    order?.paymentMethod;

  return (
    <div className="fixed inset-0 z-[85] flex items-start justify-center overflow-y-auto p-4 sm:items-center">
      <div
        className="animate-fade-in absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={close}
      />
      <div className="animate-scale-in relative my-auto w-full max-w-lg rounded-3xl border border-gold-400/20 bg-ink-900 shadow-2xl">
        {/* header */}
        <div className="flex items-center justify-between border-b border-gold-400/15 p-5">
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gold-400/15 text-gold-300">
              <TruckIcon className="h-5 w-5" />
            </span>
            <h2 className="font-display text-lg font-bold text-gold-100">
              تتبع طلبك
            </h2>
          </div>
          <button
            onClick={close}
            className="grid h-9 w-9 place-items-center rounded-full text-gold-200 transition hover:bg-gold-400/10"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="hide-scrollbar max-h-[75vh] overflow-y-auto p-5 sm:p-6">
          {/* search */}
          <form onSubmit={submit} className="relative">
            <SearchIcon className="pointer-events-none absolute right-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-gold-300/60" />
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="أدخل رقم التتبع (مثال: AZ-K7M3P9)"
              dir="ltr"
              className="w-full rounded-xl border border-gold-400/20 bg-ink-900/60 py-3.5 pr-11 pl-4 text-center text-sm tracking-wider text-gold-100 outline-none transition placeholder:text-gold-100/40 focus:border-gold-400/60"
            />
          </form>

          {/* not found */}
          {searched && !order && (
            <div className="mt-6 rounded-2xl border border-red-500/20 bg-red-500/5 p-6 text-center">
              <div className="mb-2 text-4xl">🔍</div>
              <p className="font-bold text-gold-100">لم نعثر على طلبك</p>
              <p className="mt-1 text-sm text-gold-100/55">
                تأكد من رقم التتبع وحاول مرة أخرى، أو تواصل معنا للمساعدة.
              </p>
            </div>
          )}

          {/* result */}
          {order && (
            <div className="mt-5 space-y-5">
              {/* status banner */}
              {order.status === "cancelled" ? (
                <div className="flex items-center gap-3 rounded-2xl border border-red-500/25 bg-red-500/10 p-4">
                  <span className="text-2xl">{CANCELLED_STATUS.icon}</span>
                  <div>
                    <div className="font-bold text-red-300">
                      {CANCELLED_STATUS.label}
                    </div>
                    <div className="text-xs text-gold-100/60">
                      {CANCELLED_STATUS.description}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-3 rounded-2xl border border-gold-400/20 bg-gradient-to-l from-gold-400/10 to-transparent p-4">
                  <span className="text-2xl">
                    {ORDER_STATUSES[currentIdx]?.icon}
                  </span>
                  <div className="flex-1">
                    <div className="font-display font-bold text-gold-100">
                      {ORDER_STATUSES[currentIdx]?.label}
                    </div>
                    <div className="text-xs text-gold-100/60">
                      {ORDER_STATUSES[currentIdx]?.description}
                    </div>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${statusColor(
                      order.status
                    )}`}
                  >
                    {statusLabel(order.status)}
                  </span>
                </div>
              )}

              {/* timeline */}
              {order.status !== "cancelled" && (
                <div className="rounded-2xl border border-gold-400/15 bg-ink-800/40 p-5">
                  <h3 className="mb-4 text-sm font-bold text-gold-100">
                    مراحل الطلب
                  </h3>
                  <div className="relative">
                    {ORDER_STATUSES.map((step, i) => {
                      const done = i <= currentIdx;
                      const active = i === currentIdx;
                      const date = dateFor(step.key);
                      return (
                        <div key={step.key} className="flex gap-3 pb-5 last:pb-0">
                          {/* line + dot */}
                          <div className="flex flex-col items-center">
                            <span
                              className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border text-sm transition ${
                                done
                                  ? "border-gold-400 bg-gold-400/20"
                                  : "border-gold-400/15 bg-ink-900"
                              } ${active ? "ring-4 ring-gold-400/20" : ""}`}
                            >
                              {active ? (
                                <span className="h-2.5 w-2.5 animate-ping rounded-full bg-gold-300" />
                              ) : done ? (
                                <CheckIcon className="h-4 w-4 text-gold-300" />
                              ) : (
                                <span className="text-base opacity-50">
                                  {step.icon}
                                </span>
                              )}
                            </span>
                            {i < ORDER_STATUSES.length - 1 && (
                              <span
                                className={`mt-1 h-full w-0.5 ${
                                  i < currentIdx ? "bg-gold-400/50" : "bg-gold-400/10"
                                }`}
                              />
                            )}
                          </div>
                          {/* content */}
                          <div className="-mt-0.5 flex-1 pb-1">
                            <div
                              className={`text-sm font-bold ${
                                done ? "text-gold-100" : "text-gold-100/45"
                              }`}
                            >
                              {step.label}
                            </div>
                            {date ? (
                              <div className="text-[11px] text-gold-300/70">
                                {formatDate(date)}
                              </div>
                            ) : (
                              <div className="text-[11px] text-gold-100/30">
                                {step.description}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* order meta */}
              <div className="rounded-2xl border border-gold-400/15 bg-ink-800/40 p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs text-gold-100/50">رقم التتبع</span>
                  <button
                    onClick={copyCode}
                    className="flex items-center gap-1.5 rounded-lg bg-gold-400/10 px-2.5 py-1 font-mono text-sm font-bold tracking-wider text-gold-200 transition hover:bg-gold-400/20"
                  >
                    {order.id}
                    {copied ? (
                      <CheckIcon className="h-3.5 w-3.5 text-green-400" />
                    ) : (
                      <CopyIcon className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-3 border-t border-gold-400/10 pt-3 text-xs">
                  <div>
                    <div className="text-gold-100/45">تاريخ الطلب</div>
                    <div className="font-medium text-gold-100">
                      {formatDate(order.createdAt)}
                    </div>
                  </div>
                  <div>
                    <div className="text-gold-100/45">طريقة الدفع</div>
                    <div className="font-medium text-gold-100">
                      {paymentLabel}
                    </div>
                  </div>
                  <div>
                    <div className="text-gold-100/45">العميل</div>
                    <div className="font-medium text-gold-100">
                      {order.customer.name}
                    </div>
                  </div>
                  <div>
                    <div className="text-gold-100/45">المدينة</div>
                    <div className="font-medium text-gold-100">
                      {order.customer.city}
                    </div>
                  </div>
                </div>

                {/* items */}
                <div className="mt-4 space-y-2 border-t border-gold-400/10 pt-3">
                  {order.items.map((it) => (
                    <div key={it.productId} className="flex items-center gap-2">
                      <img
                        src={it.image}
                        alt={it.name}
                        className="h-9 w-9 rounded-lg object-cover"
                      />
                      <span className="flex-1 truncate text-xs text-gold-100/75">
                        {it.name}
                      </span>
                      <span className="text-xs text-gold-100/45">
                        ×{it.quantity}
                      </span>
                      <span className="text-xs font-bold text-gold-300">
                        {money(it.price * it.quantity)}
                      </span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between border-t border-gold-400/10 pt-2.5">
                    <span className="text-sm font-bold text-gold-100">
                      الإجمالي
                    </span>
                    <span className="font-display text-lg font-bold text-gold-gradient">
                      {money(order.total)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* hint when idle */}
          {!searched && (
            <p className="mt-5 text-center text-xs text-gold-100/45">
              💡 رقم التتبع تجده في رسالة تأكيد الطلب بعد إتمام الشراء
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
