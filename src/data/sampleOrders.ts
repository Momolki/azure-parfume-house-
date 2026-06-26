import type { Order } from "../types";

const now = Date.now();
const days = (n: number) => new Date(now - n * 86400000).toISOString();

const img = {
  m: "https://images.pexels.com/photos/16722501/pexels-photo-16722501.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  d: "https://images.pexels.com/photos/16722452/pexels-photo-16722452.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  w: "https://images.pexels.com/photos/16722499/pexels-photo-16722499.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  e: "https://images.pexels.com/photos/16722500/pexels-photo-16722500.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
};

/** طلبات تجريبية لإظهار ميزة التتبع وإدارة الطلبات */
export const SAMPLE_ORDERS: Order[] = [
  {
    id: "AZ-K7M3P9",
    items: [
      {
        productId: "p1",
        name: "ميساء الذهبية",
        price: 480,
        quantity: 1,
        image: img.m,
        volume: "100 مل",
      },
      {
        productId: "p4",
        name: "قطرة الند",
        price: 180,
        quantity: 2,
        image: img.d,
        volume: "30 مل",
      },
    ],
    total: 840,
    customer: {
      name: "ياسمين العلوي",
      phone: "0612345678",
      city: "الدار البيضاء",
      address: "حي المعاريف، شارع الزرقطوني، إقامة 12",
      notes: "الاتصال قبل التوصيل",
    },
    status: "shipped",
    history: [
      { status: "pending", date: days(4) },
      { status: "confirmed", date: days(3) },
      { status: "processing", date: days(3) },
      { status: "shipped", date: days(2) },
    ],
    createdAt: days(4),
    paymentMethod: "cash_on_delivery",
  },
  {
    id: "AZ-Q2W8X4",
    items: [
      {
        productId: "p3",
        name: "وردة الصباح",
        price: 320,
        quantity: 1,
        image: img.w,
        volume: "90 مل",
      },
    ],
    total: 320,
    customer: {
      name: "أمين بنعيسى",
      phone: "0655443322",
      city: "الرباط",
      address: "حي أكدال، زنقة فال ولد عمير رقم 8",
    },
    status: "delivered",
    history: [
      { status: "pending", date: days(10) },
      { status: "confirmed", date: days(9) },
      { status: "processing", date: days(9) },
      { status: "shipped", date: days(8) },
      { status: "delivered", date: days(6) },
    ],
    createdAt: days(10),
    paymentMethod: "bank_transfer",
  },
  {
    id: "AZ-T5N1Y7",
    items: [
      {
        productId: "p5",
        name: "إمبراطورية",
        price: 560,
        quantity: 1,
        image: img.e,
        volume: "100 مل",
      },
    ],
    total: 560,
    customer: {
      name: "سلمى الإدريسي",
      phone: "0677889900",
      city: "مراكش",
      address: "حي جيليز، شارع محمد السادس، عمارة 5",
    },
    status: "pending",
    history: [{ status: "pending", date: days(0) }],
    createdAt: days(0),
    paymentMethod: "cash_on_delivery",
  },
];
