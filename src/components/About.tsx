import { useSite } from "../store/SiteContext";
import { useI18n } from "../i18n/I18nContext";

export default function About() {
  const { content } = useSite();
  const { t, tc } = useI18n();
  const { about } = content;

  return (
    <section id="about" className="relative overflow-hidden py-24">
      <div className="pointer-events-none absolute -right-20 top-1/4 h-80 w-80 rounded-full bg-gold-500/10 blur-3xl" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* Image */}
        <div className="relative order-2 lg:order-1">
          <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-gold-400/30 to-transparent" />
          <div className="relative overflow-hidden rounded-[1.75rem] border border-gold-400/20">
            <img
              src={about.image}
              alt={about.title}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-900/60 to-transparent" />
          </div>
          {/* floating badge */}
          <div className="absolute -bottom-6 right-6 rounded-2xl border border-gold-400/20 bg-ink-800/90 px-6 py-4 text-center backdrop-blur">
            <div className="font-display text-3xl font-bold text-gold-gradient">20+</div>
            <div className="text-xs text-gold-100/60">{t("about.experience")}</div>
          </div>
        </div>

        {/* Text */}
        <div className="order-1 lg:order-2">
          <span className="text-sm font-semibold tracking-widest text-gold-400">
            {t("about.badge")}
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold leading-tight text-gold-gradient sm:text-5xl">
            {tc(about.title)}
          </h2>
          <p className="mt-5 text-base leading-loose text-gold-100/70">
            {tc(about.description)}
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {about.stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-gold-400/15 bg-ink-800/50 p-4 text-center"
              >
                <div className="font-display text-2xl font-bold text-gold-400">
                  {s.value}
                </div>
                <div className="mt-1 text-xs text-gold-100/55">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
