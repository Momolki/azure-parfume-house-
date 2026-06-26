import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";
import type { Product } from "../types";

type View = "site" | "admin";

export interface Toast {
  id: number;
  message: string;
  type: "success" | "info" | "error";
}

interface UIContextValue {
  view: View;
  setView: (v: View) => void;
  cartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  quickView: Product | null;
  openQuickView: (p: Product) => void;
  closeQuickView: () => void;
  mobileNav: boolean;
  setMobileNav: (v: boolean) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  searchOpen: boolean;
  setSearchOpen: (v: boolean) => void;
  trackingOpen: boolean;
  trackingCode: string;
  openTracking: (code?: string) => void;
  closeTracking: () => void;
  toasts: Toast[];
  toast: (message: string, type?: Toast["type"]) => void;
  dismissToast: (id: number) => void;
}

const UIContext = createContext<UIContextValue | null>(null);

export function UIProvider({ children }: { children: ReactNode }) {
  const [view, setView] = useState<View>("site");
  const [cartOpen, setCartOpen] = useState(false);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [mobileNav, setMobileNav] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [trackingOpen, setTrackingOpen] = useState(false);
  const [trackingCode, setTrackingCode] = useState("");
  const [toasts, setToasts] = useState<Toast[]>([]);

  const dismissToast = (id: number) =>
    setToasts((t) => t.filter((x) => x.id !== id));

  const toast = (message: string, type: Toast["type"] = "success") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => dismissToast(id), 3200);
  };

  const openCart = () => setCartOpen(true);
  const closeCart = () => setCartOpen(false);
  const openQuickView = (p: Product) => setQuickView(p);
  const closeQuickView = () => setQuickView(null);
  const openTracking = (code = "") => {
    setTrackingCode(code);
    setTrackingOpen(true);
  };
  const closeTracking = () => setTrackingOpen(false);

  const value = {
    view,
    setView,
    cartOpen,
    openCart,
    closeCart,
    quickView,
    openQuickView,
    closeQuickView,
    mobileNav,
    setMobileNav,
    searchQuery,
    setSearchQuery,
    searchOpen,
    setSearchOpen,
    trackingOpen,
    trackingCode,
    openTracking,
    closeTracking,
    toasts,
    toast,
    dismissToast,
  };

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error("useUI must be used within UIProvider");
  return ctx;
}
