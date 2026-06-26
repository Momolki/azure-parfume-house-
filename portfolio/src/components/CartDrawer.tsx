import { useState } from "react";
import type { Order } from "../types";
import { useSite } from "../store/SiteContext";
import { useUI } from "../store/UIContext";
import { useI18n } from "../i18n/I18nContext";
import {
  BagIcon,
  CloseIcon,
  MinusIcon,
  PlusIcon,
  TrashIcon,
  CheckIcon,
  TruckIcon,
  ArrowLeftIcon,
} from "./icons";

type Step = "cart" | "form" | "processing" | "done";

const inputCls =
  "w-full rounded-xl border border-gold-400/20 bg-ink-900/60 px-3.5 py-3 text-sm text-gold-100 outline-none transition placeholder:text-gold-100/40 focus:border-gold-400/60";

const PAY_KEYS: { key: string; tKey: string }[] = [
  { key: "cash_on_delivery", tKey: "pay.cod" },
  { key: "bank_transfer", tKey: "pay.transfer" },
];

const payLabel = (t: (k: string) => string, key: string) =>
  PAY_KEYS.find((p) => p.key === key)
    ? t(PAY_KEYS.find((p) => p.key === key)!.tKey)
    : key;

export default function CartDrawer() {
  const { cart, updateQuantity, removeFromCart, cartTotal, clearCart, money, placeOrder } =
    useSite();
  const { cartOpen, closeCart, openTracking, toast } = useUI();
  const { t, tc } = useI18n();
  const [step, setStep] = useState<Step>("cart");
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "",
    address: "",
    notes: "",
    payment: "cash_on_delivery",
  });

  if (!cartOpen) return null;

  const startCheckout = () => setStep("form");

  const submitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.city.trim() || !form.address.trim()) {
      toast(t("toast.fillFields"), "error");
      return;
    }
    setStep("processing");
    setTimeout(() => {
      const order = placeOrder(
        {
          name: form.name.trim(),
          phone: form.phone.trim(),
          city: form.city.trim(),
          address: form.address.trim(),
          notes: form.notes.trim() || undefined,
        },
        form.payment
      );
      setPlacedOrder(order);
      setStep("done");
      toast(t("toast.orderCreated"));
    }, 1500);
  };

  const close = () => {
    setStep("cart");
    setPlacedOrder(null);
    setForm({
      name: "",
      phone: "",
      city: "",
      address: "",
      notes: "",
      payment: "cash_on_delivery",
    });
    closeCart();
  };

  const trackOrder = () => {
    close();
    setTimeout(() => openTracking(placedOrder?.id), 150);
  };

  const headerTitle =
    step === "form"
      ? t("cart.checkoutTitle")
      : step === "done"
        ? t("cart.doneTitle")
        : t("cart.title");

  return (
    <div className="fixed inset-0 z-[70]">
      <div
        className="animate-fade-in absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={close}
      />
      <aside className="animate-slide-in absolute inset-y-0 left-0 flex w-full max-w-md flex-col border-l border-gold-400/20 bg-ink-900 shadow-2xl">
        {/* header */}
        <div className="flex items-center justify-between border-b border-gold-400/15 p-5">
          <div className="flex items-center gap-2">
            {step === "form" && (
              <button
                onClick={() => setStep("cart")}
                className="grid h-8 w-8 place-items-center rounded-full text-gold-200 transition hover:bg-gold-400/10"
              >
                <ArrowLeftIcon className="h-5 w-5 rotate-180" />
              </button>
            )}
            <BagIcon className="h-5 w-5 text-gold-400" />
            <h2 className="font-display text-lg font-bold text-gold-100">
              {headerTitle}
            </h2>
            {step === "cart" && (
              <span className="rounded-full bg-gold-400/20 px-2 py-0.5 text-xs font-bold text-gold-300">
                {cart.length}
              </span>
            )}
          </div>
          <button
            onClick={close}
            className="grid h-9 w-9 place-items-center rounded-full text-gold-200 transition hover:bg-gold-400/10"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        {/* DONE */}
        {step === "done" && placedOrder ? (
          <div className="hide-scrollbar flex flex-1 flex-col items-center gap-4 overflow-y-auto p-8 text-center">
            <div className="grid h-20 w-20 animate-scale-in place-items-center rounded-full bg-green-500/15 text-green-400">
              <CheckIcon className="h-10 w-10" />
            </div>
            <h3 className="font-display text-2xl font-bold text-gold-100">
              {t("cart.success")}
            </h3>
            <p className="text-sm text-gold-100/60">{t("cart.successDesc")}</p>

            {/* tracking number */}
            <div className="w-full rounded-2xl border border-gold-400/20 bg-ink-800/50 p-5">
              <div className="text-xs text-gold-100/50">{t("cart.trackingLabel")}</div>
              <div className="mt-1 font-mono text-2xl font-bold tracking-widest text-gold-gradient">
                {placedOrder.id}
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-gold-400/10 pt-3 text-sm">
                <span className="text-gold-100/55">{t("cart.total")}</span>
                <span className="font-display font-bold text-gold-300">
                  {money(placedOrder.total)}
                </span>
              </div>
              <div className="mt-1 text-xs text-gold-100/45">
                {t("cart.paymentMethod")}: {payLabel(t, placedOrder.paymentMethod)}
              </div>
            </div>

            <button
              onClick={trackOrder}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-l from-gold-400 to-gold-500 py-3.5 text-sm font-bold text-ink-900 transition hover:shadow-lg hover:shadow-gold-500/30"
            >
              <TruckIcon className="h-5 w-5" />
              {t("cart.trackNow")}
            </button>
            <button
              onClick={close}
              className="w-full rounded-full border border-gold-400/30 py-3 text-sm font-bold text-gold-200 hover:bg-gold-400/10"
            >
              {t("cart.continue")}
            </button>
          </div>
        ) : step === "processing" ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
            <span className="h-12 w-12 animate-spin rounded-full border-4 border-gold-400/20 border-t-gold-400" />
            <p className="text-sm font-medium text-gold-100/70">
              {t("cart.processing")}
            </p>
          </div>
        ) : step === "form" ? (
          /* CHECKOUT FORM */
          <form onSubmit={submitOrder} className="flex flex-1 flex-col">
            <div className="hide-scrollbar flex-1 space-y-3 overflow-y-auto p-5">
              <div className="grid grid-cols-2 gap-3">
                <input
                  className={inputCls}
                  placeholder={t("cart.namePh")}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                <input
                  className={inputCls}
                  placeholder={t("cart.phonePh")}
                  dir="ltr"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>
              <input
                className={inputCls}
                placeholder={t("cart.cityPh")}
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
              />
              <textarea
                className={`${inputCls} resize-none`}
                rows={2}
                placeholder={t("cart.address")}
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
              />
              <textarea
                className={`${inputCls} resize-none`}
                rows={2}
                placeholder={t("cart.notes")}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
              />

              <div>
                <span className="mb-1.5 block text-xs font-semibold text-gold-200/80">
                  {t("cart.payment")}
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {PAY_KEYS.map((p) => (
                    <button
                      key={p.key}
                      type="button"
                      onClick={() => setForm({ ...form, payment: p.key })}
                      className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                        form.payment === p.key
                          ? "border-gold-400 bg-gold-400/15 text-gold-100"
                          : "border-gold-400/20 text-gold-100/60 hover:bg-gold-400/5"
                      }`}
                    >
                      {t(p.tKey)}
                    </button>
                  ))}
                </div>
              </div>

              {/* order summary */}
              <div className="rounded-2xl border border-gold-400/15 bg-ink-800/40 p-4">
                <div className="mb-2 text-xs font-bold text-gold-100/60">
                  {t("cart.summary")}
                </div>
                {cart.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex items-center justify-between py-1 text-xs"
                  >
                    <span className="truncate text-gold-100/70">
                      {tc(item.product.name)} ×{item.quantity}
                    </span>
                    <span className="font-medium text-gold-200">
                      {money(item.product.price * item.quantity)}
                    </span>
                  </div>
                ))}
                <div className="mt-2 flex items-center justify-between border-t border-gold-400/10 pt-2">
                  <span className="text-sm font-bold text-gold-100">{t("cart.total")}</span>
                  <span className="font-display text-lg font-bold text-gold-gradient">
                    {money(cartTotal)}
                  </span>
                </div>
              </div>
            </div>

            <div className="border-t border-gold-400/15 p-5">
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-l from-gold-400 to-gold-500 py-4 text-sm font-bold text-ink-900 transition hover:shadow-lg hover:shadow-gold-500/30"
              >
                <CheckIcon className="h-5 w-5" />
                {t("cart.confirm")} • {money(cartTotal)}
              </button>
            </div>
          </form>
        ) : cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
            <div className="grid h-24 w-24 place-items-center rounded-full bg-gold-400/10 text-5xl">
              🛍️
            </div>
            <h3 className="font-display text-xl font-bold text-gold-100">
              {t("cart.empty")}
            </h3>
            <p className="text-sm text-gold-100/55">{t("cart.emptyDesc")}</p>
            <button
              onClick={close}
              className="rounded-full border border-gold-400/30 px-6 py-2.5 text-sm font-bold text-gold-200 hover:bg-gold-400/10"
            >
              {t("cart.browse")}
            </button>
          </div>
        ) : (
          <>
            {/* items */}
            <div className="hide-scrollbar flex-1 space-y-3 overflow-y-auto p-4">
              {cart.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-3 rounded-2xl border border-gold-400/10 bg-ink-800/50 p-3"
                >
                  <img
                    src={item.product.image}
                    alt={tc(item.product.name)}
                    className="h-20 w-20 shrink-0 rounded-xl object-cover"
                  />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="truncate font-display text-sm font-bold text-gold-100">
                        {tc(item.product.name)}
                      </h4>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-gold-100/40 transition hover:text-red-400"
                        aria-label="remove"
                      >
                        <TrashIcon className="h-4 w-4" />
                      </button>
                    </div>
                    <span className="text-xs text-gold-100/45">
                      {tc(item.product.volume)}
                    </span>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center gap-1 rounded-full border border-gold-400/20 p-0.5">
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity - 1)
                          }
                          className="grid h-7 w-7 place-items-center rounded-full text-gold-200 transition hover:bg-gold-400/10"
                        >
                          <MinusIcon className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center text-sm font-bold text-gold-100">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity + 1)
                          }
                          className="grid h-7 w-7 place-items-center rounded-full text-gold-200 transition hover:bg-gold-400/10"
                        >
                          <PlusIcon className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="font-display text-sm font-bold text-gold-300">
                        {money(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* footer */}
            <div className="border-t border-gold-400/15 p-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm text-gold-100/60">{t("cart.total")}</span>
                <span className="font-display text-2xl font-bold text-gold-gradient">
                  {money(cartTotal)}
                </span>
              </div>
              <p className="mb-3 text-center text-xs text-gold-100/45">
                {t("cart.freeShip")}
              </p>
              <button
                onClick={startCheckout}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-l from-gold-400 to-gold-500 py-4 text-sm font-bold text-ink-900 transition hover:shadow-lg hover:shadow-gold-500/30"
              >
                <TruckIcon className="h-5 w-5" />
                {t("cart.checkout")}
              </button>
              <button
                onClick={clearCart}
                className="mt-2 w-full rounded-full py-2.5 text-xs font-medium text-gold-100/50 transition hover:text-red-400"
              >
                {t("cart.clear")}
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
