import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, Flame, HeartHandshake, Leaf } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  {
    icon: Leaf,
    title: "Farm-Fresh Ingredients",
    desc: "Crisp produce, zero-hormone poultry, and locally milled brioche baked every morning.",
  },
  {
    icon: Flame,
    title: "Wok & Flame Mastery",
    desc: "From 700°F blazing Schezwan woks to cast-iron smash griddles built for deep Maillard crust.",
  },
  {
    icon: Award,
    title: "Obsessive Recipe Craft",
    desc: "In-house fermented chili oils, slow-simmered Alfredo reductions, and secret spice blends.",
  },
  {
    icon: HeartHandshake,
    title: "Warm Hospitality",
    desc: "Fast without feeling rushed—crafted to make every late-night dinner or meetup memorable.",
  },
];

export default function AboutSection() {
  const containerRef = useRef(null);
  const imgMainRef = useRef(null);
  const imgFloatRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(imgMainRef.current, {
        y: -35,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
      });
      gsap.to(imgFloatRef.current, {
        y: 35,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.4,
        },
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative py-20 sm:py-28 bg-[#0E0C0A] border-t border-white/5 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* LEFT: Asymmetrical Multi-Layer Photo Collage */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-12 gap-4 items-center">
              <div
                ref={imgMainRef}
                className="col-span-8 overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl"
              >
                <img
                  src="./images/restaurant-interior.jpg"
                  alt="CRAVE HOUSE warm editorial restaurant interior"
                  loading="lazy"
                  className="h-[340px] sm:h-[430px] w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              <div className="col-span-4 space-y-4">
                <div className="overflow-hidden rounded-2xl border border-white/10 shadow-xl">
                  <img
                    src="./images/classic-cheese-burger.jpg"
                    alt="Handcrafted cheese burger"
                    loading="lazy"
                    className="h-40 sm:h-48 w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <div className="rounded-2xl border border-[#FF5A1F]/40 bg-gradient-to-br from-[#FF5A1F] to-[#E62E2D] p-4 text-center text-white shadow-xl">
                  <span className="font-display text-3xl font-extrabold block">
                    100%
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-widest opacity-90">
                    Made From Scratch
                  </span>
                </div>
              </div>
            </div>

            {/* Overlapping Bottom Floating Photo */}
            <div
              ref={imgFloatRef}
              className="mt-4 sm:mt-0 sm:absolute sm:-bottom-8 sm:right-8 w-full sm:w-72 overflow-hidden rounded-2xl border-2 border-[#0E0C0A] shadow-[0_25px_60px_-10px_rgba(0,0,0,0.9)]"
            >
              <img
                src="./images/happy-dining.jpg"
                alt="Happy diners enjoying burgers and pizza at CRAVE HOUSE"
                loading="lazy"
                className="h-40 w-full object-cover"
              />
              <div className="bg-[#191613] px-4 py-2.5 flex items-center justify-between">
                <span className="text-xs font-bold text-[#FBF7F2]">
                  Live Wok & Grill Kitchen
                </span>
                <span className="text-xs font-extrabold text-[#FFB800]">
                  ★ 4.9 Rated
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT: Brand Story & Pillars */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6 space-y-7 pt-6 lg:pt-0"
          >
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[0.28em] text-[#FF5A1F]">
                Our Philosophy
              </span>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.06] tracking-tight text-[#FBF7F2]">
                WE DON&apos;T JUST SERVE FOOD.{" "}
                <span className="font-serif italic font-semibold text-[#FFB800]">
                  WE SERVE HAPPINESS.
                </span>
              </h2>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-[#B8ADA1]">
              Born from a midnight obsession with bold street flavors and
              uncompromising kitchen craft, CRAVE HOUSE brings together the
              sizzling heat of authentic Chinese woks and the rich indulgence of
              gourmet American smash burgers under one roof. Every sauce is
              whipped in-house, every bun is toasted to order, and every plate
              arrives bursting with warmth.
            </p>

            {/* 4 Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-white/10 bg-[#14110F] p-4 transition-colors hover:border-[#FF5A1F]/40"
                  >
                    <div className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-xl bg-[#FF5A1F]/15 text-[#FF5A1F]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="font-display text-base font-bold text-[#FBF7F2]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#B8ADA1]">
                      {pillar.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
