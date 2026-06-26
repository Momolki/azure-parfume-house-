import { useSite } from "../store/SiteContext";
import { useI18n } from "../i18n/I18nContext";

export default function Features() {
  const { content } = useSite();
  const { tc } = useI18n();

  return (
    <section className="relative py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {content.features.map((f) => (
            <div
              key={f.id}
              className="group rounded-3xl border border-gold-400/15 bg-gradient-to-b from-ink-800/60 to-ink-900/30 p-6 transition hover:-translate-y-1.5 hover:border-gold-400/40"
            >
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-gold-400/25 to-gold-500/5 text-2xl transition group-hover:scale-110">
                {f.icon}
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-gold-100">
                {tc(f.title)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gold-100/55">
                {tc(f.description)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
