import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, Flame, Sparkles, Star, Clock, UtensilsCrossed } from "lucide-react";
import MagneticButton from "./MagneticButton";
import { useCart } from "../context/CartContext";

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ ready }) {
  const sectionRef = useRef(null);
  const burgerRef = useRef(null);
  const floatLeftRef = useRef(null);
  const floatRightRef = useRef(null);
  const floatBottomRef = useRef(null);
  const { setIsDrawerOpen, totals } = useCart();

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Scroll-driven parallax depth across hero food elements
      gsap.to(burgerRef.current, {
        y: -75,
        scale: 1.07,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.1,
        },
      });

      gsap.to(floatLeftRef.current, {
        y: -120,
        rotation: -12,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.4,
        },
      });

      gsap.to(floatRightRef.current, {
        y: -95,
        rotation: 10,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
        },
      });

      gsap.to(floatBottomRef.current, {
        y: -50,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToMenu = () => {
    document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleOrderNow = () => {
    if (totals.count > 0) {
      setIsDrawerOpen(true);
    } else {
      document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-[#0A0908] pt-28 pb-16 lg:pt-32 lg:pb-24"
    >
      {/* Ambient Background Shapes & Lighting */}
      <div className="pointer-events-none absolute inset-0 bg-grain opacity-70" />
      <div className="pointer-events-none absolute -top-36 -left-36 h-[520px] w-[520px] rounded-full bg-[#FF5A1F]/18 blur-[150px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[560px] w-[560px] rounded-full bg-[#E62E2D]/16 blur-[170px]" />
      <div className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 h-[380px] w-[680px] rounded-full bg-[#FFB800]/8 blur-[140px]" />

      {/* Decorative Geometric Grid Rings */}
      <div className="pointer-events-none absolute right-[-120px] top-1/2 -translate-y-1/2 hidden xl:block h-[720px] w-[720px] rounded-full border border-white/[0.04]" />
      <div className="pointer-events-none absolute right-[-40px] top-1/2 -translate-y-1/2 hidden xl:block h-[560px] w-[560px] rounded-full border border-[#FF5A1F]/15 border-dashed animate-spin-slow" />

      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* LEFT COLUMN: Editorial Headline + CTAs */}
          <div className="lg:col-span-6 space-y-7">
            {/* Floating "MADE FRESH DAILY" Promotional Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-3 rounded-full border border-[#FF5A1F]/40 bg-[#191613]/90 px-4 py-2 backdrop-blur-md shadow-[0_0_25px_-6px_rgba(255,90,31,0.45)]"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF5A1F] opacity-80" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#FFB800]" />
              </span>
              <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#FFB800]">
                MADE FRESH DAILY
              </span>
              <span className="h-3 w-[1px] bg-white/15" />
              <span className="text-xs font-medium text-[#B8ADA1]">
                Handcrafted Since 2021
              </span>
            </motion.div>

            {/* Staggered Masked Hero Headline */}
            <div className="space-y-1">
              <div className="overflow-hidden">
                <motion.h1
                  initial={{ y: "105%" }}
                  animate={ready ? { y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-[5.25rem] font-extrabold leading-[0.94] tracking-tight text-[#FBF7F2]"
                >
                  GOOD FOOD.
                </motion.h1>
              </div>
              <div className="overflow-hidden">
                <motion.div
                  initial={{ y: "105%" }}
                  animate={ready ? { y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-[5.25rem] font-extrabold leading-[0.96] tracking-tight"
                >
                  <span className="bg-gradient-to-r from-[#FF5A1F] via-[#FF8A00] to-[#FFB800] bg-clip-text text-transparent">
                    GREAT MOOD.
                  </span>
                </motion.div>
              </div>
            </div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="max-w-xl text-base sm:text-lg leading-relaxed text-[#B8ADA1]"
            >
              From sizzling Chinese delights to juicy burgers, discover flavors
              that make every bite unforgettable.
            </motion.p>

            {/* Glowing Magnetic CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.58 }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <MagneticButton
                onClick={scrollToMenu}
                className="group rounded-full bg-gradient-to-r from-[#FF5A1F] via-[#FF6E1F] to-[#E62E2D] px-8 py-4 text-sm sm:text-base font-extrabold uppercase tracking-wider text-white glow-flame transition-all hover:brightness-110"
              >
                <span>Explore Menu</span>
                <ArrowDownRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1" />
              </MagneticButton>

              <MagneticButton
                onClick={handleOrderNow}
                className="group rounded-full border border-[#FF5A1F]/60 bg-[#191613]/85 px-8 py-4 text-sm sm:text-base font-extrabold uppercase tracking-wider text-[#FBF7F2] shadow-[0_0_24px_-6px_rgba(255,90,31,0.45)] backdrop-blur-md transition-all hover:border-[#FFB800] hover:bg-[#FF5A1F]/15"
              >
                <Flame className="mr-2 h-4 w-4 text-[#FF5A1F] transition-transform duration-300 group-hover:scale-125" />
                <span>Order Now</span>
              </MagneticButton>
            </motion.div>

            {/* Trust / Metrics Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={ready ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.75 }}
              className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6 max-w-lg"
            >
              <div>
                <div className="flex items-center gap-1 text-xl sm:text-2xl font-extrabold text-[#FBF7F2]">
                  4.9 <Star className="h-4 w-4 fill-[#FFB800] text-[#FFB800]" />
                </div>
                <p className="text-xs text-[#B8ADA1]">4,200+ Happy Diners</p>
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-xl sm:text-2xl font-extrabold text-[#FBF7F2]">
                  15m <Clock className="h-4 w-4 text-[#FF5A1F]" />
                </div>
                <p className="text-xs text-[#B8ADA1]">Fresh Flame Prep</p>
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-xl sm:text-2xl font-extrabold text-[#FBF7F2]">
                  50+ <UtensilsCrossed className="h-4 w-4 text-[#FF8A00]" />
                </div>
                <p className="text-xs text-[#B8ADA1]">Wok & Grill Classics</p>
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Hero Burger Visual Stage + Floating Food Elements */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={ready ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[560px]"
            >
              {/* Warm Backdrop Halo */}
              <div className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-[#FF5A1F]/40 via-[#FFB800]/25 to-[#E62E2D]/30 blur-[70px]" />

              {/* Main Parallax Burger Showcase */}
              <div
                ref={burgerRef}
                className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-[#12100E] shadow-[0_30px_90px_-15px_rgba(0,0,0,0.95)]"
              >
                <img
                  src="./images/hero-burger.jpg"
                  alt="CRAVE HOUSE Signature Double Smash Cheeseburger"
                  className="h-[380px] sm:h-[460px] lg:h-[520px] w-full object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0908] via-transparent to-[#0A0908]/20" />

                {/* Bottom Overlay Caption */}
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5A1F] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
                      <Sparkles className="h-3 w-3" /> House Signature
                    </span>
                    <h2 className="mt-2 font-display text-xl sm:text-2xl font-bold text-[#FBF7F2]">
                      Double Smash Cheddar
                    </h2>
                  </div>
                  <div className="rounded-2xl border border-white/15 bg-[#0A0908]/80 px-4 py-2 backdrop-blur-md text-right">
                    <span className="block text-[10px] uppercase tracking-widest text-[#B8ADA1]">
                      Starting
                    </span>
                    <span className="font-display text-xl font-extrabold text-[#FFB800]">
                      ₹199
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Element 1: Crispy Fries Card (Top-Left) */}
              <div
                ref={floatLeftRef}
                className="hidden sm:block absolute -left-8 -top-6 z-20 animate-float-gentle"
              >
                <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-[#191613]/95 p-2.5 pr-4 shadow-2xl backdrop-blur-xl">
                  <img
                    src="./images/crispy-fries.jpg"
                    alt="Golden Peri-Peri Fries"
                    className="h-14 w-14 rounded-xl object-cover"
                  />
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-widest text-[#FFB800]">
                      Crispy Side
                    </span>
                    <span className="font-display text-sm font-bold text-[#FBF7F2]">
                      Peri-Peri Fries
                    </span>
                    <span className="block text-xs text-[#B8ADA1]">Double Fried</span>
                  </div>
                </div>
              </div>

              {/* Floating Element 2: Sizzling Wok Noodles (Top-Right) */}
              <div
                ref={floatRightRef}
                className="hidden sm:block absolute -right-6 top-12 z-20 animate-float-reverse"
              >
                <div className="flex items-center gap-3 rounded-2xl border border-[#FF5A1F]/30 bg-[#191613]/95 p-2.5 pr-4 shadow-2xl backdrop-blur-xl">
                  <img
                    src="./images/schezwan-noodles.jpg"
                    alt="Schezwan Wok Noodles"
                    className="h-14 w-14 rounded-xl object-cover"
                  />
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-widest text-[#FF5A1F]">
                      Wok Flame
                    </span>
                    <span className="font-display text-sm font-bold text-[#FBF7F2]">
                      Schezwan Hit
                    </span>
                    <span className="block text-xs text-[#B8ADA1]">Tossed Live</span>
                  </div>
                </div>
              </div>

              {/* Floating Element 3: Spinning "MADE FRESH DAILY" Stamp (Bottom-Right) */}
              <div
                ref={floatBottomRef}
                className="hidden md:flex absolute -bottom-7 -right-6 z-20 h-28 w-28 items-center justify-center rounded-full border border-[#FF5A1F]/40 bg-[#12100E]/95 shadow-[0_0_35px_-5px_rgba(255,90,31,0.55)] backdrop-blur-md"
              >
                <svg viewBox="0 0 100 100" className="h-24 w-24 animate-spin-slow">
                  <defs>
                    <path
                      id="freshCircle"
                      d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                    />
                  </defs>
                  <text className="fill-[#FFB800] text-[9.5px] font-bold uppercase tracking-[0.22em]">
                    <textPath href="#freshCircle">
                      • MADE FRESH DAILY • CRAVE HOUSE
                    </textPath>
                  </text>
                </svg>
                <Flame className="absolute h-6 w-6 text-[#FF5A1F] fill-[#FF5A1F]" />
              </div>

              {/* Decorative Floating Ingredients (SVG Chili & Sesame Sparkles) */}
              <div className="pointer-events-none absolute -left-5 bottom-16 hidden sm:flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-[#191613]/90 text-xl shadow-xl animate-float-reverse">
                🌶️
              </div>
              <div className="pointer-events-none absolute left-1/3 -top-6 hidden sm:flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#191613]/90 text-lg shadow-xl animate-float-gentle">
                🧀
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
