import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Lang } from "./translations";
import { CONTENT, UI } from "./translations";

const LANG_KEY = "azure-lang-v1";

interface I18nValue {
  lang: Lang;
  dir: "rtl" | "ltr";
  setLang: (l: Lang) => void;
  toggleLang: () => void;
  /** ترجمة نص الواجهة حسب المفتاح (مع متغيرات اختيارية {name}) */
  t: (key: string, vars?: Record<string, string | number>) => string;
  /** ترجمة المحتوى: يأخذ نصًا عربيًا ويعيد الفرنسية إن وُجدت */
  tc: (text: string) => string;
}

const I18nContext = createContext<I18nValue | null>(null);

function loadLang(): Lang {
  try {
    const saved = localStorage.getItem(LANG_KEY) as Lang | null;
    if (saved === "ar" || saved === "fr") return saved;
  } catch {
    /* ignore */
  }
  return "ar";
}

function interpolate(s: string, vars?: Record<string, string | number>): string {
  if (!vars) return s;
  return s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(loadLang);

  const dir: "rtl" | "ltr" = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem(LANG_KEY, l);
    } catch {
      /* ignore */
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => {
      const next = prev === "ar" ? "fr" : "ar";
      try {
        localStorage.setItem(LANG_KEY, next);
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const t = useCallback(
    (key: string, vars?: Record<string, string | number>) => {
      const entry = UI[key];
      const value = entry ? entry[lang] : key;
      return interpolate(value, vars);
    },
    [lang]
  );

  const tc = useCallback(
    (text: string) => {
      if (!text) return text;
      if (lang === "ar") return text;
      return CONTENT[text] ?? text;
    },
    [lang]
  );

  const value = useMemo<I18nValue>(
    () => ({ lang, dir, setLang, toggleLang, t, tc }),
    [lang, dir, setLang, toggleLang, t, tc]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
