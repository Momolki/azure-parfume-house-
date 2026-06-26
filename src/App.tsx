import { useEffect } from "react";
import { SiteProvider } from "./store/SiteContext";
import { UIProvider, useUI } from "./store/UIContext";
import { I18nProvider } from "./i18n/I18nContext";
import SiteView from "./components/SiteView";
import AdminApp from "./components/admin/AdminApp";
import Toasts from "./components/Toasts";

function Router() {
  const { view, setView } = useUI();

  useEffect(() => {
    const sync = () => {
      const isAdmin = window.location.hash.replace("#", "") === "admin";
      setView(isAdmin ? "admin" : "site");
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [setView]);

  // scroll to top when switching views
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  // keep the URL hash consistent with the view (avoids drift)
  useEffect(() => {
    const current = window.location.hash.replace("#", "");
    if (view === "admin") {
      if (current !== "admin") window.location.hash = "admin";
    } else if (current === "admin") {
      history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
    }
  }, [view]);

  return (
    <>
      {view === "admin" ? <AdminApp /> : <SiteView />}
      <Toasts />
    </>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <SiteProvider>
        <UIProvider>
          <Router />
        </UIProvider>
      </SiteProvider>
    </I18nProvider>
  );
}
