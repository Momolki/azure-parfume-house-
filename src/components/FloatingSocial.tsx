import { useState } from "react";
import { useSite } from "../store/SiteContext";
import { WhatsAppIcon, InstagramIcon, CloseIcon } from "./icons";
import { buildInstagramUrl } from "../utils/social";

export default function FloatingSocial() {
  const { content } = useSite();
  const { contact, brand } = content;
  const [open, setOpen] = useState(false);

  const message = encodeURIComponent(
    `مرحبًا ${brand.name} 👋، أرغب في الاستفسار عن العطور المتوفرة لديكم.`
  );
  const whatsappUrl = `https://wa.me/${contact.whatsapp}?text=${message}`;
  const instagramUrl = buildInstagramUrl(contact.instagram);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
      {/* expanded links */}
      <div
        className={`flex flex-col items-end gap-3 transition-all duration-300 ${
          open
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 rounded-full bg-green-500 px-4 py-3 text-sm font-bold text-white shadow-xl shadow-green-500/30 transition hover:scale-105 hover:bg-green-600"
        >
          <WhatsAppIcon className="h-5 w-5" />
          تواصل عبر واتساب
        </a>
        <a
          href={instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 rounded-full bg-gradient-to-tr from-fuchsia-500 via-rose-500 to-amber-400 px-4 py-3 text-sm font-bold text-white shadow-xl shadow-rose-500/30 transition hover:scale-105"
        >
          <InstagramIcon className="h-5 w-5" />
          تابعنا على إنستغرام
        </a>
      </div>

      {/* main toggle button */}
      <button
        onClick={() => setOpen(!open)}
        aria-label="تواصل مباشر"
        className={`relative grid h-14 w-14 place-items-center rounded-full text-white shadow-2xl transition hover:scale-105 ${
          open
            ? "bg-ink-800"
            : "bg-gradient-to-br from-green-500 to-green-600 shadow-green-500/40"
        }`}
      >
        {open ? (
          <CloseIcon className="h-6 w-6" />
        ) : (
          <>
            <WhatsAppIcon className="h-7 w-7" />
            <span className="absolute -left-0.5 -top-0.5 flex h-3.5 w-3.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-300 opacity-75" />
              <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-gold-400" />
            </span>
          </>
        )}
      </button>
    </div>
  );
}
