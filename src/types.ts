export type ProductGender = "men" | "women" | "unisex";

export interface Product {
  id: string;
  name: string;
  brand: string;
  description: string;
  price: number;
  oldPrice?: number;
  image: string;
  category: string;
  gender?: ProductGender;
  rating: number;
  volume: string;
  featured: boolean;
  notes: string[];
  inStock: boolean;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
}

export interface Stat {
  label: string;
  value: string;
}

export interface HeroContent {
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  ctaPrimary: string;
  ctaSecondary: string;
  image: string;
}

export interface AboutContent {
  title: string;
  description: string;
  image: string;
  stats: Stat[];
}

export interface BrandInfo {
  name: string;
  tagline: string;
  logo: string;
}

export interface ThemeConfig {
  primary: string;
  accent: string;
}

export interface Currency {
  /** الرمز المعروض بجانب السعر مثل "د.م." أو "DH" */
  symbol: string;
  /** الرمز الدولي مثل "MAD" */
  code: string;
  /** موضع الرمز بالنسبة للرقم */
  position: "before" | "after";
}

export interface ContactInfo {
  title: string;
  description: string;
  phone: string;
  email: string;
  address: string;
  whatsapp: string;
  instagram: string;
  hours: string;
}

export interface SiteContent {
  brand: BrandInfo;
  theme: ThemeConfig;
  currency: Currency;
  hero: HeroContent;
  about: AboutContent;
  features: Feature[];
  categories: Category[];
  products: Product[];
  testimonials: Testimonial[];
  contact: ContactInfo;
  adminPassword: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  volume: string;
}

export interface CustomerInfo {
  name: string;
  phone: string;
  city: string;
  address: string;
  notes?: string;
}

export interface StatusUpdate {
  status: OrderStatus;
  date: string;
  note?: string;
}

export interface Order {
  id: string;
  items: OrderItem[];
  total: number;
  customer: CustomerInfo;
  status: OrderStatus;
  history: StatusUpdate[];
  createdAt: string;
  paymentMethod: string;
}
