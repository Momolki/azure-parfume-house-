import { useSite } from "../store/SiteContext";
import { useI18n } from "../i18n/I18nContext";
import { ArrowLeftIcon, SparkleIcon } from "./icons";

export default function Hero() {
  const { content } = useSite();
  const { tc, t } = useI18n();
  const { hero } = content;

  const scrollTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="home" className="relative min-h-screen overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={hero.image}
          alt="عطور فاخرة"
          className="h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-ink-900/95 via-ink-900/70 to-ink-900/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-transparent to-ink-900/60" />
      </div>

      {/* Floating accent */}
      <div className="pointer-events-none absolute left-10 top-1/3 hidden h-72 w-72 rounded-full bg-gold-400/20 blur-3xl lg:block" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-4 pt-28 pb-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-400/10 px-4 py-1.5 text-xs font-medium tracking-wide text-gold-200">
            <SparkleIcon className="h-4 w-4 text-gold-400" />
            {tc(hero.badge)}
          </span>

          <h1 className="mt-6 font-display text-5xl font-bold leading-tight text-gold-gradient sm:text-6xl lg:text-7xl">
            {tc(hero.title)}
          </h1>

          <p className="mt-3 font-display text-2xl text-gold-100/90 sm:text-3xl">
            {tc(hero.subtitle)}
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-gold-100/70 sm:text-lg">
            {tc(hero.description)}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              onClick={() => scrollTo("#products")}
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-l from-gold-400 to-gold-500 px-8 py-4 text-sm font-bold text-ink-900 shadow-xl shadow-gold-500/20 transition hover:scale-105 hover:shadow-gold-500/40"
            >
              {tc(hero.ctaPrimary)}
              <ArrowLeftIcon className="h-5 w-5 transition group-hover:-translate-x-1" />
            </button>
            <button
              onClick={() => scrollTo("#about")}
              className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 px-8 py-4 text-sm font-bold text-gold-100 backdrop-blur transition hover:bg-gold-400/10"
            >
              {tc(hero.ctaSecondary)}
            </button>
          </div>

          {/* Mini stats */}
          <div className="mt-12 flex flex-wrap gap-8 border-t border-gold-400/15 pt-6">
            {content.about.stats.slice(0, 3).map((s) => (
              <div key={s.label}>
                <div className="font-display text-2xl font-bold text-gold-400 sm:text-3xl">
                  {s.value}
                </div>
                <div className="text-xs text-gold-100/60">{tc(s.label)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* scroll hint */}
      <button
        onClick={() => scrollTo("#categories")}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-gold-200/60 transition hover:text-gold-200 md:flex"
      >
        <span className="text-xs">{t("hero.scroll")}</span>
        <span className="flex h-9 w-5 justify-center rounded-full border border-gold-300/40 p-1">
          <span className="h-2 w-1 animate-bounce rounded-full bg-gold-300" />
        </span>
      </button>
    </section>
  );
}
