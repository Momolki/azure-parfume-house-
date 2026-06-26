import { useState } from "react";
import { useSite } from "../store/SiteContext";
import { useUI } from "../store/UIContext";
import { useI18n } from "../i18n/I18nContext";
import { BagIcon, CloseIcon, MinusIcon, PlusIcon, StarIcon, HeartIcon } from "./icons";
import { genderIcon } from "../data/genderConfig";
import { GENDER_KEYS } from "../i18n/translations";
import { genderOfKey } from "../i18n/helpers";

export default function ProductModal() {
  const { addToCart, money } = useSite();
  const { quickView, closeQuickView, toast } = useUI();
  const { t, tc } = useI18n();
  const [qty, setQty] = useState(1);
  const [fav, setFav] = useState(false);

  if (!quickView) return null;
  const p = quickView;

  const add = () => {
    if (!p.inStock) {
      toast(t("toast.soldout"), "error");
      return;
    }
    addToCart(p, qty);
    toast(t("toast.addedQty", { qty, name: tc(p.name) }));
    closeQuickView();
  };

  const discount = p.oldPrice
    ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100)
    : 0;

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      <div
        className="animate-fade-in absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={closeQuickView}
      />
      <div className="animate-scale-in relative grid max-h-[90vh] w-full max-w-3xl grid-cols-1 overflow-hidden rounded-3xl border border-gold-400/20 bg-ink-900 md:grid-cols-2">
        <button
          onClick={closeQuickView}
          className="absolute left-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-ink-900/70 text-gold-200 backdrop-blur transition hover:bg-gold-400 hover:text-ink-900"
        >
          <CloseIcon className="h-5 w-5" />
        </button>

        {/* image */}
        <div className="relative aspect-square md:aspect-auto">
          <img src={p.image} alt={tc(p.name)} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-900/70 via-transparent to-transparent md:bg-gradient-to-l" />
          {discount > 0 && (
            <span className="absolute right-4 top-4 rounded-full bg-red-500/90 px-3 py-1 text-xs font-bold text-white">
              {t("prod.discount")} {discount}%
            </span>
          )}
        </div>

        {/* details */}
        <div className="hide-scrollbar max-h-[90vh] overflow-y-auto p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold tracking-wide text-gold-400">
              {p.brand} • {tc(p.category)}
            </span>
            {p.gender && (
              <span className="rounded-full bg-gold-400/15 px-2 py-0.5 text-[10px] font-bold text-gold-300">
                {genderIcon(p.gender)} {t(GENDER_KEYS[genderOfKey(p.gender)])}
              </span>
            )}
          </div>
          <h2 className="mt-1.5 font-display text-3xl font-bold text-gold-gradient">
            {tc(p.name)}
          </h2>

          <div className="mt-2 flex items-center gap-2">
            <div className="flex gap-0.5 text-gold-300">
              {Array.from({ length: p.rating }).map((_, i) => (
                <StarIcon key={i} className="h-4 w-4" />
              ))}
            </div>
            <span className="text-xs text-gold-100/50">
              {p.rating}.0 {t("modal.rating")}
            </span>
          </div>

          <p className="mt-4 text-sm leading-loose text-gold-100/70">
            {tc(p.description)}
          </p>

          {/* notes */}
          <div className="mt-5">
            <span className="text-xs text-gold-100/50">{t("modal.notes")}</span>
            <div className="mt-2 flex flex-wrap gap-2">
              {p.notes.map((n) => (
                <span
                  key={n}
                  className="rounded-full border border-gold-400/20 bg-gold-400/5 px-3 py-1 text-xs text-gold-200"
                >
                  {tc(n)}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="font-display text-3xl font-bold text-gold-300">
              {money(p.price)}
            </span>
            {p.oldPrice && (
              <span className="text-base text-gold-100/40 line-through">
                {money(p.oldPrice)}
              </span>
            )}
            <span className="mr-auto text-xs text-gold-100/50">{tc(p.volume)}</span>
          </div>

          {/* qty + actions */}
          <div className="mt-6 flex items-center gap-3">
            <div className="flex items-center gap-1 rounded-full border border-gold-400/20 p-1">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="grid h-8 w-8 place-items-center rounded-full text-gold-200 transition hover:bg-gold-400/10"
              >
                <MinusIcon className="h-4 w-4" />
              </button>
              <span className="w-8 text-center font-bold text-gold-100">{qty}</span>
              <button
                onClick={() => setQty(qty + 1)}
                className="grid h-8 w-8 place-items-center rounded-full text-gold-200 transition hover:bg-gold-400/10"
              >
                <PlusIcon className="h-4 w-4" />
              </button>
            </div>
            <button
              onClick={() => {
                setFav(!fav);
                toast(fav ? t("toast.favRemove") : t("toast.favAdd"), "info");
              }}
              className={`grid h-12 w-12 place-items-center rounded-full border transition ${
                fav
                  ? "border-gold-400 bg-gold-400 text-ink-900"
                  : "border-gold-400/25 text-gold-200 hover:bg-gold-400/10"
              }`}
            >
              <HeartIcon className="h-5 w-5" fill={fav ? "currentColor" : "none"} />
            </button>
            <button
              onClick={add}
              disabled={!p.inStock}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-l from-gold-400 to-gold-500 py-3.5 text-sm font-bold text-ink-900 transition hover:shadow-lg hover:shadow-gold-500/30 disabled:opacity-40"
            >
              <BagIcon className="h-5 w-5" />
              {p.inStock ? t("prod.addToCart") : t("prod.unavailable")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
