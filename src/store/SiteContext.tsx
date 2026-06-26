import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type {
  CartItem,
  CustomerInfo,
  Order,
  OrderStatus,
  Product,
  SiteContent,
} from "../types";
import { DEFAULT_CONTENT } from "../data/defaults";
import { SAMPLE_ORDERS } from "../data/sampleOrders";
import { generateTrackingId } from "../data/orderStatus";

const STORAGE_KEY = "dar-alabeer-content-v1";
const CART_KEY = "dar-alabeer-cart-v1";
const ORDERS_KEY = "azure-parfums-orders-v1";

interface SiteContextValue {
  content: SiteContent;
  setContent: (updater: SiteContent | ((prev: SiteContent) => SiteContent)) => void;
  updateContent: <K extends keyof SiteContent>(
    key: K,
    value: SiteContent[K]
  ) => void;
  resetContent: () => void;
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
  money: (value: number) => string;
  orders: Order[];
  placeOrder: (customer: CustomerInfo, paymentMethod: string) => Order;
  updateOrderStatus: (id: string, status: OrderStatus, note?: string) => void;
  deleteOrder: (id: string) => void;
  findOrder: (code: string) => Order | null;
  isAdmin: boolean;
  login: (password: string) => boolean;
  logout: () => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

function loadContent(): SiteContent {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      // shallow merge to keep new default fields if schema grows
      return { ...DEFAULT_CONTENT, ...parsed };
    }
  } catch {
    /* ignore */
  }
  return DEFAULT_CONTENT;
}

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    /* ignore */
  }
  return [];
}

function loadOrders(): Order[] {
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    /* ignore */
  }
  return SAMPLE_ORDERS;
}

export function SiteProvider({ children }: { children: ReactNode }) {
  const [content, setContentState] = useState<SiteContent>(loadContent);
  const [cart, setCart] = useState<CartItem[]>(loadCart);
  const [orders, setOrders] = useState<Order[]>(loadOrders);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
    } catch {
      /* ignore */
    }
  }, [content]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      /* ignore */
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch {
      /* ignore */
    }
  }, [orders]);

  const value = useMemo<SiteContextValue>(() => {
    const setContent: SiteContextValue["setContent"] = (updater) => {
      setContentState((prev) =>
        typeof updater === "function"
          ? (updater as (p: SiteContent) => SiteContent)(prev)
          : updater
      );
    };

    const updateContent: SiteContextValue["updateContent"] = (key, val) => {
      setContentState((prev) => ({ ...prev, [key]: val }));
    };

    const resetContent = () => setContentState(DEFAULT_CONTENT);

    const addToCart: SiteContextValue["addToCart"] = (product, quantity = 1) => {
      setCart((prev) => {
        const existing = prev.find((i) => i.product.id === product.id);
        if (existing) {
          return prev.map((i) =>
            i.product.id === product.id
              ? { ...i, quantity: i.quantity + quantity }
              : i
          );
        }
        return [...prev, { product, quantity }];
      });
    };

    const removeFromCart: SiteContextValue["removeFromCart"] = (productId) => {
      setCart((prev) => prev.filter((i) => i.product.id !== productId));
    };

    const updateQuantity: SiteContextValue["updateQuantity"] = (
      productId,
      quantity
    ) => {
      setCart((prev) =>
        quantity <= 0
          ? prev.filter((i) => i.product.id !== productId)
          : prev.map((i) =>
              i.product.id === productId ? { ...i, quantity } : i
            )
      );
    };

    const clearCart = () => setCart([]);

    const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
    const cartTotal = cart.reduce((sum, i) => sum + i.quantity * i.product.price, 0);

    const money: SiteContextValue["money"] = (value) => {
      const { symbol, position } = content.currency;
      return position === "before"
        ? `${symbol} ${value}`
        : `${value} ${symbol}`;
    };

    const placeOrder: SiteContextValue["placeOrder"] = (customer, paymentMethod) => {
      const order: Order = {
        id: generateTrackingId(),
        items: cart.map((i) => ({
          productId: i.product.id,
          name: i.product.name,
          price: i.product.price,
          quantity: i.quantity,
          image: i.product.image,
          volume: i.product.volume,
        })),
        total: cart.reduce(
          (sum, i) => sum + i.product.price * i.quantity,
          0
        ),
        customer,
        status: "pending",
        history: [{ status: "pending", date: new Date().toISOString() }],
        createdAt: new Date().toISOString(),
        paymentMethod,
      };
      setOrders((prev) => [order, ...prev]);
      setCart([]);
      return order;
    };

    const updateOrderStatus: SiteContextValue["updateOrderStatus"] = (
      id,
      status,
      note
    ) => {
      setOrders((prev) =>
        prev.map((o) =>
          o.id === id
            ? {
                ...o,
                status,
                history: [
                  ...o.history,
                  { status, date: new Date().toISOString(), note },
                ],
              }
            : o
        )
      );
    };

    const deleteOrder: SiteContextValue["deleteOrder"] = (id) =>
      setOrders((prev) => prev.filter((o) => o.id !== id));

    const findOrder: SiteContextValue["findOrder"] = (code) => {
      const q = code.trim().toUpperCase();
      if (!q) return null;
      return orders.find((o) => o.id.toUpperCase() === q) ?? null;
    };

    const login: SiteContextValue["login"] = (password) => {
      if (password === content.adminPassword) {
        setIsAdmin(true);
        return true;
      }
      return false;
    };

    const logout = () => setIsAdmin(false);

    return {
      content,
      setContent,
      updateContent,
      resetContent,
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartCount,
      cartTotal,
      money,
      orders,
      placeOrder,
      updateOrderStatus,
      deleteOrder,
      findOrder,
      isAdmin,
      login,
      logout,
    };
  }, [content, cart, orders, isAdmin]);

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used within SiteProvider");
  return ctx;
}
