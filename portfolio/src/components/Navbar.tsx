import { useEffect, useState } from "react";
import { useSite } from "../store/SiteContext";
import { useUI } from "../store/UIContext";
import { useI18n } from "../i18n/I18nContext";
import { useSecretAdmin } from "../hooks/useSecretAdmin";
import {
  BagIcon,
  MenuIcon,
  CloseIcon,
  SearchIcon,
  TruckIcon,
} from "./icons";

const NAV_LINKS = [
  { key: "nav.home", href: "#home" },
  { key: "nav.products", href: "#products" },
  { key: "nav.categories", href: "#categories" },
  { key: "nav.about", href: "#about" },
  { key: "nav.testimonials", href: "#testimonials" },
  { key: "nav.contact", href: "#contact" },
];

export default function Navbar() {
  const { content, cartCount } = useSite();
  const { openCart, setMobileNav, mobileNav, setSearchOpen, openTracking } =
    useUI();
  const { t, toggleLang, lang } = useI18n();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (href: string) => {
    setMobileNav(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  // فتح لوحة التحكم بعد 7 ضغطات على الشعار
  const openSecretAdmin = useSecretAdmin(7);

  const onLogoClick = () => {
    if (openSecretAdmin()) return; // فُتحت لوحة التحكم
    go("#home");
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "glass border-b border-gold-400/20 py-3 shadow-lg shadow-black/30"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <button
          onClick={onLogoClick}
          className="flex items-center gap-2 text-right"
          title={t("nav.home")}
        >
          <span className="text-2xl text-gold-400">{content.brand.logo}</span>
          <div className="leading-tight">
            <span className="block font-display text-xl font-bold text-gold-gradient sm:text-2xl">
              {content.brand.name}
            </span>
            <span className="block text-[10px] tracking-widest text-gold-200/70">
              {content.brand.tagline}
            </span>
          </div>
        </button>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              onClick={() => go(link.href)}
              className="rounded-full px-4 py-2 text-sm font-medium text-gold-100/80 transition hover:bg-gold-400/10 hover:text-gold-200"
            >
              {t(link.key)}
            </button>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Language toggle */}
          <button
            onClick={toggleLang}
            aria-label={t("action.language")}
            title={t("action.language")}
            className="flex h-10 items-center gap-1.5 rounded-full border border-gold-400/20 px-3 text-xs font-bold text-gold-200 transition hover:bg-gold-400/10 hover:text-gold-100"
          >
            <span className="text-sm">🌐</span>
            {lang === "ar" ? "FR" : "ع"}
          </button>

          <button
            onClick={() => setSearchOpen(true)}
            aria-label={t("action.search")}
            className="grid h-10 w-10 place-items-center rounded-full border border-gold-400/20 text-gold-200 transition hover:bg-gold-400/10 hover:text-gold-100"
          >
            <SearchIcon className="h-5 w-5" />
          </button>

          <button
            onClick={() => openTracking()}
            aria-label={t("action.track")}
            title={t("action.track")}
            className="grid h-10 w-10 place-items-center rounded-full border border-gold-400/20 text-gold-200 transition hover:bg-gold-400/10 hover:text-gold-100"
          >
            <TruckIcon className="h-5 w-5" />
          </button>

          <button
            onClick={openCart}
            aria-label={t("action.cart")}
            className="relative grid h-10 w-10 place-items-center rounded-full border border-gold-400/20 text-gold-200 transition hover:bg-gold-400/10 hover:text-gold-100"
          >
            <BagIcon className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-gold-400 px-1 text-[11px] font-bold text-ink-900">
                {cartCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileNav(!mobileNav)}
            aria-label={t("action.menu")}
            className="grid h-10 w-10 place-items-center rounded-full border border-gold-400/20 text-gold-200 transition hover:bg-gold-400/10 lg:hidden"
          >
            {mobileNav ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileNav && (
        <div className="animate-fade-in glass mx-4 mt-3 rounded-2xl border border-gold-400/20 p-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => go(link.href)}
                className="rounded-xl px-4 py-3 text-right text-sm font-medium text-gold-100/90 transition hover:bg-gold-400/10"
              >
                {t(link.key)}
              </button>
            ))}
            <button
              onClick={() => {
                setMobileNav(false);
                openTracking();
              }}
              className="flex items-center gap-2 rounded-xl border border-gold-400/25 px-4 py-3 text-sm font-bold text-gold-200 transition hover:bg-gold-400/10"
            >
              <TruckIcon className="h-4 w-4" />
              {t("action.track")}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
