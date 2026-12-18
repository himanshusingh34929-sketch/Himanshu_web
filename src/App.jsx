import { useEffect, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CartProvider } from "./context/CartContext";
import Preloader from "./components/Preloader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MarqueeTicker from "./components/MarqueeTicker";
import CategoriesSection from "./components/CategoriesSection";
import MenuShowcaseSection from "./components/MenuShowcaseSection";
import SpecialOffersSection from "./components/SpecialOffersSection";
import AboutSection from "./components/AboutSection";
import GallerySection from "./components/GallerySection";
import ReviewsSection from "./components/ReviewsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import ToastNotification from "./components/ToastNotification";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [activeCategory, setActiveCategory] = useState("bestsellers");

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <CartProvider>
      <Preloader onComplete={() => setPreloaderDone(true)} />

      <div className="min-h-screen bg-[#0A0908] text-[#FBF7F2]">
        <Navbar />

        <main>
          <Hero ready={preloaderDone} />
          <MarqueeTicker />
          <CategoriesSection onSelectCategory={setActiveCategory} />
          <MenuShowcaseSection
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
          />
          <SpecialOffersSection />
          <AboutSection />
          <GallerySection />
          <ReviewsSection />
          <ContactSection />
        </main>

        <Footer onSelectCategory={setActiveCategory} />
        <CartDrawer />
        <ToastNotification />
      </div>
    </CartProvider>
  );
}
