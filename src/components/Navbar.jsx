import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Flame, Menu, ShoppingBag, X, PhoneCall } from "lucide-react";
import { useCart } from "../context/CartContext";
import { RESTAURANT_INFO } from "../data/menuData";
import MagneticButton from "./MagneticButton";

const NAV_LINKS = [
  { label: "Categories", href: "#categories" },
  { label: "Menu", href: "#menu" },
  { label: "Deals", href: "#offers" },
  { label: "Our Story", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Visit Us", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totals, setIsDrawerOpen } = useCart();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 24 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#0A0908]/85 backdrop-blur-xl border-b border-white/10 py-3 shadow-[0_12px_40px_-15px_rgba(0,0,0,0.85)]"
            : "bg-gradient-to-b from-[#0A0908]/90 via-[#0A0908]/40 to-transparent py-5"
        }`}
      >
        {/* Scroll Progress Accent */}
        <motion.div
          style={{ scaleX }}
          className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[#E62E2D] via-[#FF5A1F] to-[#FFB800]"
        />

        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, "#hero")}
            className="group flex items-center gap-2.5 focus:outline-none"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF5A1F] to-[#E62E2D] text-white shadow-lg shadow-[#FF5A1F]/30 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
              <Flame className="h-5 w-5 fill-current" />
            </span>
            <div className="leading-none">
              <span className="font-display text-lg sm:text-xl font-extrabold tracking-[0.14em] text-[#FBF7F2]">
                CRAVE <span className="text-[#FF5A1F]">HOUSE</span>
              </span>
              <span className="block text-[10px] font-medium uppercase tracking-[0.28em] text-[#B8ADA1]">
                Fire • Wok • Grill
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="relative text-sm font-medium text-[#B8ADA1] transition-colors hover:text-[#FBF7F2] py-1 group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 h-[2px] w-0 rounded-full bg-[#FF5A1F] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <a
              href={`tel:${RESTAURANT_INFO.phone.replace(/\s+/g, "")}`}
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-[#FBF7F2] transition-colors hover:border-[#FF5A1F]/50 hover:bg-[#FF5A1F]/10"
            >
              <PhoneCall className="h-3.5 w-3.5 text-[#FF5A1F]" />
              <span>Order Hotline</span>
            </a>

            <MagneticButton
              onClick={() => setIsDrawerOpen(true)}
              ariaLabel="Open Shopping Cart"
              className="rounded-full bg-[#FF5A1F] px-4 py-2.5 text-sm font-bold text-white shadow-[0_0_24px_-4px_rgba(255,90,31,0.65)] transition-colors hover:bg-[#E62E2D]"
            >
              <ShoppingBag className="h-4 w-4 mr-2" />
              <span>Cart</span>
              <span className="ml-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#0A0908] px-1.5 text-xs font-extrabold text-[#FFB800]">
                {totals.count}
              </span>
            </MagneticButton>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#FBF7F2] hover:bg-white/10"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-md lg:hidden"
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 28 }}
              className="ml-auto flex h-full w-full max-w-xs flex-col justify-between bg-[#12100E] border-l border-white/10 p-6"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="font-display text-lg font-extrabold tracking-widest">
                    CRAVE <span className="text-[#FF5A1F]">HOUSE</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-[#FBF7F2]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="mt-8 flex flex-col gap-3">
                  {NAV_LINKS.map((link, idx) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * idx }}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="rounded-xl px-4 py-3 font-display text-xl font-bold text-[#FBF7F2] transition-colors hover:bg-[#FF5A1F]/15 hover:text-[#FF5A1F]"
                    >
                      {link.label}
                    </motion.a>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/10 pt-5 space-y-3">
                <p className="text-xs text-[#B8ADA1]">{RESTAURANT_INFO.address}</p>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setIsDrawerOpen(true);
                  }}
                  className="w-full rounded-full bg-gradient-to-r from-[#FF5A1F] to-[#E62E2D] py-3.5 text-sm font-bold text-white shadow-lg"
                >
                  View Cart ({totals.count} items)
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
