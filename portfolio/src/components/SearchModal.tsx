import { useEffect, useMemo, useRef } from "react";
import { useSite } from "../store/SiteContext";
import { useUI } from "../store/UIContext";
import { useI18n } from "../i18n/I18nContext";
import { CloseIcon, SearchIcon } from "./icons";

export default function SearchModal() {
  const { content, money } = useSite();
  const { searchOpen, setSearchOpen, searchQuery, setSearchQuery, openQuickView } =
    useUI();
  const { t, tc } = useI18n();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) setTimeout(() => inputRef.current?.focus(), 50);
  }, [searchOpen]);

  const results = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return content.products.slice(0, 4);
    return content.products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.notes.join(" ").toLowerCase().includes(q)
    );
  }, [searchQuery, content.products]);

  if (!searchOpen) return null;

  const close = () => {
    setSearchOpen(false);
    setSearchQuery("");
  };

  return (
    <div className="fixed inset-0 z-[75]">
      <div
        className="animate-fade-in absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={close}
      />
      <div className="animate-scale-in relative mx-auto mt-20 max-w-2xl p-4">
        <div className="overflow-hidden rounded-2xl border border-gold-400/20 bg-ink-900 shadow-2xl">
          <div className="flex items-center gap-3 border-b border-gold-400/15 p-4">
            <SearchIcon className="h-5 w-5 text-gold-400" />
            <input
              ref={inputRef}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن عطر، نفحة، أو فئة..."
              className="flex-1 bg-transparent text-gold-100 outline-none placeholder:text-gold-100/40"
            />
            <button
              onClick={close}
              className="grid h-8 w-8 place-items-center rounded-full text-gold-200 transition hover:bg-gold-400/10"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>

          <div className="hide-scrollbar max-h-[50vh] overflow-y-auto p-2">
            {results.length === 0 ? (
              <div className="p-10 text-center text-sm text-gold-100/55">
                لا توجد نتائج مطابقة لبحثك
              </div>
            ) : (
              results.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    close();
                    openQuickView(p);
                  }}
                  className="flex w-full items-center gap-3 rounded-xl p-2.5 text-right transition hover:bg-gold-400/10"
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    className="h-14 w-14 rounded-lg object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-display font-bold text-gold-100">
                      {p.name}
                    </div>
                    <div className="truncate text-xs text-gold-100/50">
                      {p.category} • {p.notes.join("، ")}
                    </div>
                  </div>
                  <span className="font-display font-bold text-gold-300">
                    {money(p.price)}
                  </span>
                </button>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
