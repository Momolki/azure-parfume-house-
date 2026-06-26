import { useState } from "react";
import { useSite } from "../store/SiteContext";
import { useUI } from "../store/UIContext";
import { useI18n } from "../i18n/I18nContext";
import { InstagramIcon, MailIcon, PhoneIcon, WhatsAppIcon } from "./icons";
import { buildInstagramUrl } from "../utils/social";
import { useSecretAdmin } from "../hooks/useSecretAdmin";

export default function Footer() {
  const { content } = useSite();
  const { toast, openTracking } = useUI();
  const { t, tc } = useI18n();
  const [email, setEmail] = useState("");
  const openSecretAdmin = useSecretAdmin(7);

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      toast(t("toast.emailInvalid"), "error");
      return;
    }
    toast(t("toast.subscribed"));
    setEmail("");
  };

  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  const quickLinks = [
    { l: t("nav.home"), h: "#home" },
    { l: t("nav.products"), h: "#products" },
    { l: t("nav.categories"), h: "#categories" },
    { l: t("nav.about"), h: "#about" },
  ];

  const helpLinks = [
    { l: t("footer.shipping"), key: "ship" },
    { l: t("footer.returns"), key: "ret" },
    { l: t("footer.faq"), key: "faq" },
    { l: t("footer.track"), key: "track" },
  ];

  return (
    <footer className="relative border-t border-gold-400/15 bg-ink-900 pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Newsletter */}
        <div className="mb-14 rounded-3xl border border-gold-400/20 bg-gradient-to-l from-ink-800 to-ink-900 p-8 sm:p-10">
          <div className="grid items-center gap-6 lg:grid-cols-2">
            <div>
              <h3 className="font-display text-2xl font-bold text-gold-gradient sm:text-3xl">
                {t("footer.newsTitle")}
              </h3>
              <p className="mt-2 text-sm text-gold-100/60">
                {t("footer.newsDesc")}
              </p>
            </div>
            <form onSubmit={subscribe} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("footer.emailPh")}
                className="w-full rounded-full border border-gold-400/20 bg-ink-900/60 px-5 py-3.5 text-sm text-gold-100 outline-none transition placeholder:text-gold-100/40 focus:border-gold-400/50"
              />
              <button className="shrink-0 rounded-full bg-gradient-to-l from-gold-400 to-gold-500 px-6 py-3.5 text-sm font-bold text-ink-900 transition hover:shadow-lg hover:shadow-gold-500/30">
                {t("footer.subscribe")}
              </button>
            </form>
          </div>
        </div>

        {/* Columns */}
        <div className="grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <button
              onClick={() => {
                if (openSecretAdmin()) return;
                go("#home");
              }}
              className="flex items-center gap-2 text-right"
            >
              <span className="text-2xl text-gold-400">{content.brand.logo}</span>
              <span className="font-display text-xl font-bold text-gold-gradient">
                {content.brand.name}
              </span>
            </button>
            <p className="mt-4 text-sm leading-loose text-gold-100/55">
              {tc(content.brand.tagline)}
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href={`https://wa.me/${content.contact.whatsapp}?text=${encodeURIComponent(
                  `مرحبًا ${content.brand.name} 👋`
                )}`}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="grid h-10 w-10 place-items-center rounded-full border border-gold-400/20 text-gold-200 transition hover:bg-gold-400 hover:text-ink-900"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
              <a
                href={buildInstagramUrl(content.contact.instagram)}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="grid h-10 w-10 place-items-center rounded-full border border-gold-400/20 text-gold-200 transition hover:bg-gold-400 hover:text-ink-900"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${content.contact.email}`}
                aria-label="Email"
                className="grid h-10 w-10 place-items-center rounded-full border border-gold-400/20 text-gold-200 transition hover:bg-gold-400 hover:text-ink-900"
              >
                <MailIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-gold-100">
              {t("footer.quickLinks")}
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {quickLinks.map((i) => (
                <li key={i.h}>
                  <button
                    onClick={() => go(i.h)}
                    className="text-gold-100/55 transition hover:text-gold-300"
                  >
                    {i.l}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-gold-100">
              {t("footer.help")}
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {helpLinks.map((i) => (
                <li key={i.key}>
                  <button
                    onClick={() =>
                      i.key === "track"
                        ? openTracking()
                        : toast(t("toast.soon"), "info")
                    }
                    className="text-gold-100/55 transition hover:text-gold-300"
                  >
                    {i.l}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-gold-100">
              {t("footer.contact")}
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-gold-100/55">
              <li className="flex items-center gap-2">
                <PhoneIcon className="h-4 w-4 text-gold-400" />
                {content.contact.phone}
              </li>
              <li className="flex items-center gap-2">
                <MailIcon className="h-4 w-4 text-gold-400" />
                {content.contact.email}
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-gold-400/10 py-6 text-xs text-gold-100/45 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {content.brand.name}. {t("footer.rights")}
          </p>
          <p>{t("footer.madeWith")}</p>
        </div>
      </div>
    </footer>
  );
}
