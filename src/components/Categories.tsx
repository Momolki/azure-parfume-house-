import { useSite } from "../store/SiteContext";
import { useUI } from "../store/UIContext";
import { useI18n } from "../i18n/I18nContext";

export default function Categories() {
  const { content } = useSite();
  const { setSearchQuery } = useUI();
  const { t, tc } = useI18n();

  const pick = (name: string) => {
    setSearchQuery("");
    const el = document.querySelector("#products");
    el?.scrollIntoView({ behavior: "smooth" });
    // set filter after a tick
    setTimeout(() => {
      const custom = new CustomEvent("filter-category", { detail: name });
      window.dispatchEvent(custom);
    }, 350);
  };

  return (
    <section id="categories" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="text-sm font-semibold tracking-widest text-gold-400">
            {t("cat.badge")}
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold text-gold-gradient sm:text-5xl">
            {t("cat.title")}
          </h2>
          <p className="mt-4 text-gold-100/60">{t("cat.intro")}</p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {content.categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => pick(cat.name)}
              className="group relative overflow-hidden rounded-3xl border border-gold-400/15 bg-ink-800/60 p-6 text-center transition hover:-translate-y-2 hover:border-gold-400/40 hover:shadow-2xl hover:shadow-gold-500/10"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-gold-500/10 to-transparent opacity-0 transition group-hover:opacity-100" />
              <div className="relative">
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-gold-400/20 to-gold-500/5 text-3xl transition group-hover:scale-110">
                  {cat.icon}
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-gold-100">
                  {tc(cat.name)}
                </h3>
                <p className="mt-1 text-xs text-gold-100/50">{tc(cat.description)}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
