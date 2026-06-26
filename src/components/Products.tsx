import { useEffect, useMemo, useState } from "react";
import type { ProductGender } from "../types";
import { useSite } from "../store/SiteContext";
import { useUI } from "../store/UIContext";
import { useI18n } from "../i18n/I18nContext";
import ProductCard from "./ProductCard";
import { ChevronDownIcon, SearchIcon } from "./icons";
import { GENDERS, genderOf } from "../data/genderConfig";
import { GENDER_KEYS } from "../i18n/translations";

type GenderFilter = "all" | ProductGender;

const SORTS = [
  { id: "featured", key: "prod.sort.featured" },
  { id: "price-asc", key: "prod.sort.priceAsc" },
  { id: "price-desc", key: "prod.sort.priceDesc" },
  { id: "rating", key: "prod.sort.rating" },
];

export default function Products() {
  const { content } = useSite();
  const { searchQuery, setSearchQuery, setSearchOpen } = useUI();
  const { t, tc } = useI18n();
  const [active, setActive] = useState("الكل");
  const [sort, setSort] = useState("featured");
  const [localSearch, setLocalSearch] = useState("");
  const [sortOpen, setSortOpen] = useState(false);
  const [gender, setGender] = useState<GenderFilter>("all");

  const cats = useMemo(
    () => ["الكل", ...content.categories.map((c) => c.name)],
    [content.categories]
  );

  // sync with category card clicks
  useEffect(() => {
    const handler = (e: Event) => {
      const name = (e as CustomEvent<string>).detail;
      if (name) setActive(name);
    };
    window.addEventListener("filter-category", handler);
    return () => window.removeEventListener("filter-category", handler);
  }, []);

  // sync with global search
  useEffect(() => {
    if (searchQuery) {
      setLocalSearch(searchQuery);
      setActive("الكل");
    }
  }, [searchQuery]);

  const filtered = useMemo(() => {
    const q = localSearch.trim().toLowerCase();
    let list = content.products.filter((p) => {
      const matchCat = active === "الكل" || p.category === active;
      const matchGender =
        gender === "all" || genderOf(p.gender) === gender;
      const matchQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.notes.join(" ").toLowerCase().includes(q);
      return matchCat && matchGender && matchQ;
    });

    switch (sort) {
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      default:
        list = [...list].sort(
          (a, b) => Number(b.featured) - Number(a.featured)
        );
    }
    return list;
  }, [content.products, active, gender, localSearch, sort]);

  return (
    <section id="products" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-sm font-semibold tracking-widest text-gold-400">
            {t("prod.badge")}
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold text-gold-gradient sm:text-5xl">
            {t("prod.title")}
          </h2>
          <p className="mt-4 text-gold-100/60">{t("prod.intro")}</p>
        </div>

        {/* Search + Sort bar */}
        <div className="mb-8 flex flex-col items-stretch justify-between gap-3 rounded-2xl border border-gold-400/15 bg-ink-800/40 p-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <SearchIcon className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gold-300/60" />
            <input
              value={localSearch}
              onChange={(e) => {
                setLocalSearch(e.target.value);
                setSearchQuery(e.target.value);
              }}
              onFocus={() => setSearchOpen(false)}
              placeholder={t("prod.search")}
              className="w-full rounded-xl border border-gold-400/15 bg-ink-900/60 py-3 pr-11 pl-4 text-sm text-gold-100 outline-none transition placeholder:text-gold-100/40 focus:border-gold-400/50"
            />
          </div>

          <div className="relative">
            <button
              onClick={() => setSortOpen(!sortOpen)}
              className="flex w-full items-center justify-between gap-3 rounded-xl border border-gold-400/15 bg-ink-900/60 px-4 py-3 text-sm font-medium text-gold-100 transition hover:border-gold-400/40 sm:w-auto"
            >
              {t(SORTS.find((s) => s.id === sort)?.key ?? "")}
              <ChevronDownIcon
                className={`h-4 w-4 text-gold-300 transition ${sortOpen ? "rotate-180" : ""}`}
              />
            </button>
            {sortOpen && (
              <div className="animate-fade-in absolute z-20 mt-2 w-full overflow-hidden rounded-xl border border-gold-400/20 bg-ink-800 p-1 shadow-2xl">
                {SORTS.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => {
                      setSort(s.id);
                      setSortOpen(false);
                    }}
                    className={`block w-full rounded-lg px-4 py-2 text-right text-sm transition ${
                      sort === s.id
                        ? "bg-gold-400/20 text-gold-200"
                        : "text-gold-100/70 hover:bg-gold-400/10"
                    }`}
                  >
                    {t(s.key)}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Gender tabs */}
        <div className="mb-6 flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-gold-400/20 bg-ink-800/40 p-1">
            <button
              onClick={() => setGender("all")}
              className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                gender === "all"
                  ? "bg-gradient-to-l from-gold-400 to-gold-500 text-ink-900"
                  : "text-gold-100/60 hover:bg-gold-400/10"
              }`}
            >
              {t("prod.all")}
            </button>
            {GENDERS.map((g) => (
              <button
                key={g.key}
                onClick={() => setGender(g.key)}
                className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold transition ${
                  gender === g.key
                    ? "bg-gradient-to-l from-gold-400 to-gold-500 text-ink-900"
                    : "text-gold-100/60 hover:bg-gold-400/10"
                }`}
              >
                <span>{g.icon}</span>
                {t(GENDER_KEYS[g.key])}
              </button>
            ))}
          </div>
        </div>

        {/* Category pills */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                active === c
                  ? "bg-gradient-to-l from-gold-400 to-gold-500 text-ink-900 shadow-lg shadow-gold-500/20"
                  : "border border-gold-400/20 text-gold-100/70 hover:bg-gold-400/10"
              }`}
            >
              {tc(c)}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-gold-400/15 bg-ink-800/40 py-20 text-center">
            <div className="mb-3 text-5xl">🔍</div>
            <p className="text-gold-100/70">{t("prod.noResults")}</p>
            <button
              onClick={() => {
                setLocalSearch("");
                setSearchQuery("");
                setActive("الكل");
                setGender("all");
              }}
              className="mt-4 rounded-full border border-gold-400/30 px-5 py-2 text-sm text-gold-200 hover:bg-gold-400/10"
            >
              {t("prod.reset")}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
