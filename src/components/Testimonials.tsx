import { useSite } from "../store/SiteContext";
import { useI18n } from "../i18n/I18nContext";
import { StarIcon } from "./icons";

export default function Testimonials() {
  const { content } = useSite();
  const { t, tc } = useI18n();

  return (
    <section id="testimonials" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="text-sm font-semibold tracking-widest text-gold-400">
            {t("testi.badge")}
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold text-gold-gradient sm:text-5xl">
            {t("testi.title")}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {content.testimonials.map((item) => (
            <figure
              key={item.id}
              className="relative rounded-3xl border border-gold-400/15 bg-ink-800/50 p-7"
            >
              <div className="absolute -top-4 right-7 font-serif text-6xl leading-none text-gold-400/30">
                ”
              </div>
              <div className="mb-4 flex gap-0.5 text-gold-300">
                {Array.from({ length: item.rating }).map((_, i) => (
                  <StarIcon key={i} className="h-4 w-4" />
                ))}
              </div>
              <blockquote className="text-sm leading-loose text-gold-100/75">
                {tc(item.text)}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-gold-400/10 pt-5">
                <div className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-gold-400 to-gold-500 font-display text-lg font-bold text-ink-900">
                  {tc(item.name).charAt(0)}
                </div>
                <div>
                  <div className="font-display font-bold text-gold-100">
                    {tc(item.name)}
                  </div>
                  <div className="text-xs text-gold-100/50">{tc(item.role)}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
