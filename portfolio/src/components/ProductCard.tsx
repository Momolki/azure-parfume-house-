import { useState } from "react";
import type { Product } from "../types";
import { useSite } from "../store/SiteContext";
import { useUI } from "../store/UIContext";
import { useI18n } from "../i18n/I18nContext";
import { BagIcon, EyeIcon, HeartIcon, StarIcon } from "./icons";
import { genderIcon } from "../data/genderConfig";
import { GENDER_KEYS } from "../i18n/translations";
import { genderOfKey } from "../i18n/helpers";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart, money } = useSite();
  const { openQuickView, toast } = useUI();
  const { t, tc } = useI18n();
  const [fav, setFav] = useState(false);

  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  const handleAdd = () => {
    if (!product.inStock) {
      toast(t("toast.soldout"), "error");
      return;
    }
    addToCart(product);
    toast(t("toast.added", { name: tc(product.name) }));
  };

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-3xl border border-gold-400/15 bg-ink-800/50 transition duration-300 hover:-translate-y-1.5 hover:border-gold-400/40 hover:shadow-2xl hover:shadow-gold-500/10">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-ink-700">
        <img
          src={product.image}
          alt={tc(product.name)}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-transparent to-transparent" />

        {/* badges */}
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          {product.featured && (
            <span className="rounded-full bg-gold-400 px-2.5 py-1 text-[10px] font-bold text-ink-900">
              {t("prod.featured")}
            </span>
          )}
          {discount > 0 && (
            <span className="rounded-full bg-red-500/90 px-2.5 py-1 text-[10px] font-bold text-white">
              {t("prod.discount")} {discount}%
            </span>
          )}
          {!product.inStock && (
            <span className="rounded-full bg-ink-900/90 px-2.5 py-1 text-[10px] font-bold text-gold-200">
              {t("prod.soldout")}
            </span>
          )}
        </div>

        {/* favorite */}
        <button
          onClick={() => {
            setFav(!fav);
            toast(fav ? t("toast.favRemove") : t("toast.favAdd"), "info");
          }}
          aria-label={t("toast.favAdd")}
          className={`absolute left-3 top-3 grid h-9 w-9 place-items-center rounded-full backdrop-blur transition ${
            fav
              ? "bg-gold-400 text-ink-900"
              : "bg-ink-900/50 text-gold-200 hover:bg-gold-400 hover:text-ink-900"
          }`}
        >
          <HeartIcon className="h-4 w-4" fill={fav ? "currentColor" : "none"} />
        </button>

        {/* quick view */}
        <div className="absolute inset-x-3 bottom-3 flex translate-y-4 gap-2 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <button
            onClick={() => openQuickView(product)}
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-ink-900/80 px-3 py-2.5 text-xs font-semibold text-gold-100 backdrop-blur transition hover:bg-ink-900"
          >
            <EyeIcon className="h-4 w-4" />
            {t("prod.quickView")}
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium tracking-wide text-gold-400">
            {tc(product.category)}
          </span>
          <span className="flex items-center gap-0.5 text-gold-300">
            <StarIcon className="h-3.5 w-3.5" />
            <span className="text-xs font-semibold">{product.rating}.0</span>
          </span>
        </div>

        {product.gender && (
          <span className="mt-1.5 inline-flex w-fit items-center gap-1 rounded-full bg-gold-400/10 px-2 py-0.5 text-[10px] font-bold text-gold-300">
            {genderIcon(product.gender)} {t(GENDER_KEYS[genderOfKey(product.gender)])}
          </span>
        )}

        <h3 className="mt-1.5 font-display text-lg font-bold text-gold-100">
          {tc(product.name)}
        </h3>
        <p className="mt-1 line-clamp-2 flex-1 text-xs leading-relaxed text-gold-100/55">
          {tc(product.description)}
        </p>

        <div className="mt-3 flex items-end justify-between">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-xl font-bold text-gold-300">
                {money(product.price)}
              </span>
            </div>
            {product.oldPrice && (
              <span className="text-xs text-gold-100/40 line-through">
                {money(product.oldPrice)}
              </span>
            )}
          </div>
          <span className="text-[11px] text-gold-100/50">
            {tc(product.volume)}
          </span>
        </div>

        <button
          onClick={handleAdd}
          disabled={!product.inStock}
          className="mt-4 flex items-center justify-center gap-2 rounded-full bg-gradient-to-l from-gold-400 to-gold-500 py-3 text-sm font-bold text-ink-900 transition hover:shadow-lg hover:shadow-gold-500/30 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
        >
          <BagIcon className="h-4 w-4" />
          {product.inStock ? t("prod.addToCart") : t("prod.unavailable")}
        </button>
      </div>
    </article>
  );
}
