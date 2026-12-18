import { motion } from "framer-motion";
import { ArrowUpRight, Layers } from "lucide-react";
import { CATEGORIES } from "../data/menuData";
import TiltCard from "./TiltCard";

export default function CategoriesSection({ onSelectCategory }) {
  const handleCardClick = (catId) => {
    onSelectCategory(catId);
    document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="categories"
      className="relative py-20 sm:py-28 bg-[#0A0908] overflow-hidden"
    >
      {/* Subtle Ambient Accent */}
      <div className="pointer-events-none absolute top-24 right-0 h-80 w-80 rounded-full bg-[#FF5A1F]/10 blur-[130px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16"
        >
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.28em] text-[#FF5A1F]">
              <Layers className="h-3.5 w-3.5" /> Explore The Cravings
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#FBF7F2]">
              CRAFTED ACROSS{" "}
              <span className="font-serif italic font-semibold text-[#FFB800]">
                Eight Kitchens.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#B8ADA1]">
            Click any category below to jump straight into its dishes—from blazing
            Chinese woks to artisanal sourdough pizzas and molten brownies.
          </p>
        </motion.div>

        {/* 8 Interactive Category Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.05 }}
            >
              <TiltCard maxTilt={6} className="h-full rounded-3xl">
                <button
                  type="button"
                  onClick={() => handleCardClick(category.id)}
                  className="group relative flex h-full w-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#14110F] text-left transition-colors duration-300 hover:border-[#FF5A1F]/50 focus:outline-none focus:ring-2 focus:ring-[#FF5A1F]"
                >
                  {/* Food Image with Hover Zoom */}
                  <div className="relative h-48 sm:h-52 w-full overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-t from-[#14110F] via-[#14110F]/20 to-transparent`}
                    />
                    <div
                      className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${category.accent} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                    />

                    {/* Top Floating Pill */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                      <span className="rounded-full border border-white/15 bg-[#0A0908]/75 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FFB800] backdrop-blur-md">
                        {category.itemCount}
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF5A1F] text-white opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 shadow-lg">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#FBF7F2] transition-colors group-hover:text-[#FF8A00]">
                        {category.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#B8ADA1]">
                        {category.shortDesc}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#FF5A1F]">
                      <span>Explore Menu</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </button>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
