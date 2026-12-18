import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "../data/menuData";

export default function ReviewsSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [paused]);

  const current = TESTIMONIALS[index];

  const prevSlide = () =>
    setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const nextSlide = () =>
    setIndex((prev) => (prev + 1) % TESTIMONIALS.length);

  return (
    <section
      id="reviews"
      className="relative py-20 sm:py-28 bg-[#0E0C0A] border-t border-white/5 overflow-hidden"
    >
      <div className="pointer-events-none absolute -bottom-24 right-12 h-80 w-80 rounded-full bg-[#FFB800]/10 blur-[140px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Summary */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-5"
          >
            <span className="text-xs font-extrabold uppercase tracking-[0.28em] text-[#FF5A1F]">
              Guest Love
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#FBF7F2]">
              WORD ON THE{" "}
              <span className="font-serif italic font-semibold text-[#FFB800]">
                STREET.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#B8ADA1]">
              Thousands of late-night regulars, food bloggers, and families call
              CRAVE HOUSE their go-to flavor sanctuary.
            </p>

            {/* Aggregate Score Card */}
            <div className="inline-flex items-center gap-5 rounded-2xl border border-white/10 bg-[#14110F] p-5">
              <div>
                <div className="font-display text-4xl font-extrabold text-[#FBF7F2]">
                  4.9
                </div>
                <div className="mt-1 flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-3.5 w-3.5 fill-[#FFB800] text-[#FFB800]"
                    />
                  ))}
                </div>
              </div>
              <div className="h-10 w-[1px] bg-white/10" />
              <div>
                <p className="text-sm font-bold text-[#FBF7F2]">
                  4,200+ Verified Reviews
                </p>
                <p className="text-xs text-[#B8ADA1]">
                  Across Dine-In & Delivery
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Animated Slider */}
          <div
            className="lg:col-span-7"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#14110F] p-6 sm:p-10 shadow-2xl">
              <Quote className="absolute top-6 right-8 h-16 w-16 text-[#FF5A1F]/12" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-6"
                >
                  {/* Stars + Dish Tag */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: current.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-[#FFB800] text-[#FFB800]"
                        />
                      ))}
                    </div>
                    <span className="rounded-full border border-[#FF5A1F]/35 bg-[#FF5A1F]/10 px-3 py-1 text-xs font-semibold text-[#FF8A00]">
                      Ordered: {current.ordered}
                    </span>
                  </div>

                  {/* Quote */}
                  <p className="font-serif text-lg sm:text-2xl italic leading-relaxed text-[#FBF7F2]">
                    &ldquo;{current.quote}&rdquo;
                  </p>

                  {/* Customer Avatar + Name */}
                  <div className="flex items-center gap-4 pt-2">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-full font-display text-base font-extrabold text-white shadow-lg ${current.color}`}
                    >
                      {current.initials}
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#FBF7F2]">
                        {current.name}
                      </h3>
                      <p className="text-xs text-[#B8ADA1]">{current.role}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Slider Controls */}
              <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                <div className="flex items-center gap-2">
                  {TESTIMONIALS.map((t, i) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`View review ${i + 1}`}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        i === index
                          ? "w-8 bg-[#FF5A1F]"
                          : "w-2 bg-white/20 hover:bg-white/40"
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous review"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#191613] text-[#FBF7F2] hover:border-[#FF5A1F] hover:text-[#FF5A1F] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next review"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#191613] text-[#FBF7F2] hover:border-[#FF5A1F] hover:text-[#FF5A1F] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
