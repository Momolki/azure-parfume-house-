import { useState } from "react";
import { useSite } from "../store/SiteContext";
import { useUI } from "../store/UIContext";
import { useI18n } from "../i18n/I18nContext";
import {
  ClockIcon,
  InstagramIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
  WhatsAppIcon,
} from "./icons";
import { buildInstagramUrl } from "../utils/social";

export default function Contact() {
  const { content } = useSite();
  const { toast } = useUI();
  const { t, tc } = useI18n();
  const { contact, brand } = content;
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const whatsappUrl = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
    `مرحبًا ${brand.name} 👋، أرغب في الاستفسار عن العطور.`
  )}`;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast(t("toast.fillAll"), "error");
      return;
    }
    toast(t("toast.msgSent"));
    setForm({ name: "", email: "", message: "" });
  };

  const items = [
    { icon: PhoneIcon, label: t("contact.callUs"), value: contact.phone, href: `tel:${contact.phone}` },
    { icon: MailIcon, label: t("contact.email"), value: contact.email, href: `mailto:${contact.email}` },
    { icon: PinIcon, label: t("contact.address"), value: contact.address },
    { icon: ClockIcon, label: t("contact.hours"), value: tc(contact.hours) },
  ];

  return (
    <section id="contact" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-gold-400/20 bg-gradient-to-br from-ink-800/80 to-ink-900/60">
          <div className="grid lg:grid-cols-2">
            {/* Info */}
            <div className="p-8 sm:p-12">
              <span className="text-sm font-semibold tracking-widest text-gold-400">
                {t("contact.badge")}
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold text-gold-gradient sm:text-4xl">
                {tc(contact.title)}
              </h2>
              <p className="mt-4 text-sm leading-loose text-gold-100/65">
                {tc(contact.description)}
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {items.map((it) => {
                  const Inner = (
                    <>
                      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gold-400/15 text-gold-300">
                        <it.icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs text-gold-100/50">{it.label}</div>
                        <div className="truncate text-sm font-medium text-gold-100">
                          {it.value}
                        </div>
                      </div>
                    </>
                  );
                  return it.href ? (
                    <a
                      key={it.label}
                      href={it.href}
                      className="flex items-center gap-3 rounded-2xl border border-gold-400/10 p-3 transition hover:border-gold-400/30 hover:bg-gold-400/5"
                    >
                      {Inner}
                    </a>
                  ) : (
                    <div
                      key={it.label}
                      className="flex items-center gap-3 rounded-2xl border border-gold-400/10 p-3"
                    >
                      {Inner}
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded-full bg-green-500/90 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-green-500"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  {t("contact.whatsapp")}
                </a>
                <a
                  href={buildInstagramUrl(contact.instagram)}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded-full border border-gold-400/30 px-5 py-2.5 text-sm font-bold text-gold-200 transition hover:bg-gold-400/10"
                >
                  <InstagramIcon className="h-4 w-4" />
                  {t("contact.instagram")}
                </a>
              </div>
            </div>

            {/* Form */}
            <div className="border-t border-gold-400/15 bg-ink-900/40 p-8 sm:p-12 lg:border-r lg:border-t-0">
              <h3 className="font-display text-xl font-bold text-gold-100">
                {t("contact.formTitle")}
              </h3>
              <form onSubmit={submit} className="mt-6 space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs text-gold-100/60">
                    {t("contact.name")}
                  </label>
                  <input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl border border-gold-400/15 bg-ink-900/60 px-4 py-3 text-sm text-gold-100 outline-none transition placeholder:text-gold-100/40 focus:border-gold-400/50"
                    placeholder={t("contact.namePh")}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs text-gold-100/60">
                    {t("contact.email")}
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-xl border border-gold-400/15 bg-ink-900/60 px-4 py-3 text-sm text-gold-100 outline-none transition placeholder:text-gold-100/40 focus:border-gold-400/50"
                    placeholder={t("contact.emailPh")}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs text-gold-100/60">
                    {t("contact.message")}
                  </label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={4}
                    className="w-full resize-none rounded-xl border border-gold-400/15 bg-ink-900/60 px-4 py-3 text-sm text-gold-100 outline-none transition placeholder:text-gold-100/40 focus:border-gold-400/50"
                    placeholder={t("contact.messagePh")}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-gradient-to-l from-gold-400 to-gold-500 py-3.5 text-sm font-bold text-ink-900 transition hover:shadow-lg hover:shadow-gold-500/30"
                >
                  {t("contact.send")}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
