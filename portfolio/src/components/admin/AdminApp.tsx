import { useState } from "react";
import { useSite } from "../../store/SiteContext";
import { useUI } from "../../store/UIContext";
import {
  BagIcon,
  EyeIcon,
  LogoutIcon,
  MenuIcon,
  SettingsIcon,
} from "../icons";
import AdminLogin from "./AdminLogin";
import AdminOverview from "./AdminOverview";
import AdminProducts from "./AdminProducts";
import AdminOrders from "./AdminOrders";
import AdminHero from "./AdminHero";
import AdminCategories from "./AdminCategories";
import AdminFeatures from "./AdminFeatures";
import AdminAbout from "./AdminAbout";
import AdminTestimonials from "./AdminTestimonials";
import AdminContact from "./AdminContact";
import AdminSettings from "./AdminSettings";

export type AdminTab =
  | "overview"
  | "products"
  | "orders"
  | "hero"
  | "categories"
  | "features"
  | "about"
  | "testimonials"
  | "contact"
  | "settings";

const TABS: { id: AdminTab; label: string; icon: string }[] = [
  { id: "overview", label: "نظرة عامة", icon: "📊" },
  { id: "products", label: "العطور", icon: "🧴" },
  { id: "orders", label: "الطلبات", icon: "📦" },
  { id: "hero", label: "القسم الرئيسي", icon: "🖼️" },
  { id: "categories", label: "الفئات", icon: "🗂️" },
  { id: "features", label: "المميزات", icon: "✨" },
  { id: "about", label: "من نحن", icon: "📜" },
  { id: "testimonials", label: "آراء العملاء", icon: "💬" },
  { id: "contact", label: "التواصل", icon: "📞" },
  { id: "settings", label: "الإعدادات", icon: "⚙️" },
];

export default function AdminApp() {
  const { isAdmin, logout, content } = useSite();
  const { setView, toast } = useUI();
  const [tab, setTab] = useState<AdminTab>("overview");
  const [sidebar, setSidebar] = useState(false);

  if (!isAdmin) return <AdminLogin />;

  const nav = (t: AdminTab) => {
    setTab(t);
    setSidebar(false);
  };

  const SidebarContent = () => (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 border-b border-gold-400/15 p-5">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-gold-400 to-gold-500 text-ink-900">
          <SettingsIcon className="h-5 w-5" />
        </span>
        <div>
          <div className="font-display font-bold text-gold-gradient">
            لوحة التحكم
          </div>
          <div className="text-[11px] text-gold-100/50">{content.brand.name}</div>
        </div>
      </div>

      <nav className="hide-scrollbar flex-1 space-y-1 overflow-y-auto p-3">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => nav(t.id)}
            className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium transition ${
              tab === t.id
                ? "bg-gradient-to-l from-gold-400/25 to-gold-500/5 text-gold-100 shadow-inner"
                : "text-gold-100/65 hover:bg-gold-400/10 hover:text-gold-100"
            }`}
          >
            <span className="text-lg">{t.icon}</span>
            {t.label}
            {tab === t.id && (
              <span className="mr-auto h-2 w-2 rounded-full bg-gold-400" />
            )}
          </button>
        ))}
      </nav>

      <div className="space-y-1 border-t border-gold-400/15 p-3">
        <button
          onClick={() => setView("site")}
          className="flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium text-gold-100/65 transition hover:bg-gold-400/10 hover:text-gold-100"
        >
          <EyeIcon className="h-5 w-5" />
          معاينة الموقع
        </button>
        <button
          onClick={() => {
            logout();
            toast("تم تسجيل الخروج", "info");
          }}
          className="flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium text-red-400/80 transition hover:bg-red-500/10 hover:text-red-400"
        >
          <LogoutIcon className="h-5 w-5" />
          تسجيل الخروج
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-ink-900" dir="rtl">
      <div className="mx-auto flex max-w-[1600px]">
        {/* desktop sidebar */}
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-l border-gold-400/15 bg-ink-800/40 lg:block">
          <SidebarContent />
        </aside>

        {/* mobile sidebar */}
        {sidebar && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div
              className="animate-fade-in absolute inset-0 bg-black/70"
              onClick={() => setSidebar(false)}
            />
            <aside className="animate-slide-in absolute inset-y-0 right-0 w-72 border-l border-gold-400/15 bg-ink-800">
              <SidebarContent />
            </aside>
          </div>
        )}

        {/* main */}
        <main className="min-w-0 flex-1">
          {/* topbar */}
          <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-gold-400/15 bg-ink-900/80 px-4 py-3 backdrop-blur sm:px-6">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebar(true)}
                className="grid h-10 w-10 place-items-center rounded-xl border border-gold-400/20 text-gold-200 lg:hidden"
              >
                <MenuIcon className="h-5 w-5" />
              </button>
              <div className="flex items-center gap-2">
                <BagIcon className="h-5 w-5 text-gold-400" />
                <span className="font-display font-bold text-gold-100">
                  {TABS.find((t) => t.id === tab)?.label}
                </span>
              </div>
            </div>
            <button
              onClick={() => setView("site")}
              className="flex items-center gap-2 rounded-full border border-gold-400/25 px-4 py-2 text-xs font-bold text-gold-200 transition hover:bg-gold-400/10"
            >
              <EyeIcon className="h-4 w-4" />
              <span className="hidden sm:inline">معاينة</span>
            </button>
          </header>

          <div className="p-4 sm:p-6 lg:p-8">
            {tab === "overview" && <AdminOverview onNavigate={nav} />}
            {tab === "products" && <AdminProducts />}
            {tab === "orders" && <AdminOrders />}
            {tab === "hero" && <AdminHero />}
            {tab === "categories" && <AdminCategories />}
            {tab === "features" && <AdminFeatures />}
            {tab === "about" && <AdminAbout />}
            {tab === "testimonials" && <AdminTestimonials />}
            {tab === "contact" && <AdminContact />}
            {tab === "settings" && <AdminSettings />}
          </div>
        </main>
      </div>
    </div>
  );
}
