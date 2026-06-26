import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import Features from "./Features";
import Categories from "./Categories";
import Products from "./Products";
import About from "./About";
import Testimonials from "./Testimonials";
import Contact from "./Contact";
import Footer from "./Footer";
import CartDrawer from "./CartDrawer";
import ProductModal from "./ProductModal";
import SearchModal from "./SearchModal";
import OrderTrackingModal from "./OrderTrackingModal";
import FloatingSocial from "./FloatingSocial";
import { ArrowUpIcon } from "./icons";

export default function SiteView() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="relative">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Categories />
        <Products />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />

      {/* Overlays */}
      <CartDrawer />
      <ProductModal />
      <SearchModal />
      <OrderTrackingModal />

      {/* direct social links */}
      <FloatingSocial />

      {/* back to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="العودة للأعلى"
        className={`fixed bottom-6 left-6 z-40 grid h-12 w-12 place-items-center rounded-full border border-gold-400/30 bg-ink-800/90 text-gold-300 backdrop-blur transition hover:bg-gold-400 hover:text-ink-900 ${
          showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-12 opacity-0"
        }`}
      >
        <ArrowUpIcon className="h-5 w-5" />
      </button>
    </div>
  );
}
