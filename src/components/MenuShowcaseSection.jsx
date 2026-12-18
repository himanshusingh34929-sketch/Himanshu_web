import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Flame,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
  Clock,
} from "lucide-react";
import { CATEGORIES, MENU_ITEMS } from "../data/menuData";
import { useCart } from "../context/CartContext";
import TiltCard from "./TiltCard";
import VegBadge from "./VegBadge";

export default function MenuShowcaseSection({ activeCategory, setActiveCategory }) {
  const [dietFilter, setDietFilter] = useState("all"); // 'all' | 'veg' | 'nonveg'
  const [searchQuery, setSearchQuery] = useState("");
  const { addItem, increment, decrement, getItemQty } = useCart();

  const filterTabs = useMemo(
    () => [
      { id: "bestsellers", label: "Best Sellers" },
      { id: "all", label: "All Menu" },
      ...CATEGORIES.map((c) => ({ id: c.id, label: c.name })),
    ],
    []
  );

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === "all"
          ? true
          : activeCategory === "bestsellers"
          ? item.isBestSeller
          : item.category === activeCategory;

      const matchesDiet =
        dietFilter === "all"
          ? true
          : dietFilter === "veg"
          ? item.isVeg
          : !item.isVeg;

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q);

      return matchesCategory && matchesDiet && matchesSearch;
    });
  }, [activeCategory, dietFilter, searchQuery]);

  return (
    <section
      id="menu"
      className="relative py-20 sm:py-28 bg-[#0E0C0A] border-t border-white/5 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-36 top-40 h-96 w-96 rounded-full bg-[#E62E2D]/10 blur-[150px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.28em] text-[#FF5A1F]">
              <Flame className="h-3.5 w-3.5 fill-current" /> Crowd Favorites & Full Menu
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#FBF7F2]">
              CRAVE-WORTHY{" "}
              <span className="bg-gradient-to-r from-[#FF5A1F] to-[#FFB800] bg-clip-text text-transparent">
                BEST SELLERS
              </span>
            </h2>
          </div>

          {/* Search + Diet Filter Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:flex-initial">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B8ADA1]" />
              <input
                type="text"
                maxLength={80}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value.replace(/[<>]/g, ""))}
                placeholder="Search burgers, noodles..."
                aria-label="Search menu dishes"
                className="w-full sm:w-60 rounded-full border border-white/10 bg-[#191613] py-2.5 pl-10 pr-4 text-sm text-[#FBF7F2] placeholder-[#756B62] focus:border-[#FF5A1F] focus:outline-none"
              />
            </div>

            <div className="inline-flex rounded-full border border-white/10 bg-[#191613] p-1">
              {[
                { key: "all", label: "All" },
                { key: "veg", label: "Veg" },
                { key: "nonveg", label: "Non-Veg" },
              ].map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setDietFilter(opt.key)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                    dietFilter === opt.key
                      ? "bg-[#FF5A1F] text-white"
                      : "text-[#B8ADA1] hover:text-[#FBF7F2]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Animated Category Filter Pills */}
        <div className="mb-10 flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
          {filterTabs.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                className={`relative shrink-0 rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold transition-colors ${
                  isActive
                    ? "text-white"
                    : "border border-white/10 bg-[#14110F] text-[#B8ADA1] hover:border-white/25 hover:text-[#FBF7F2]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeMenuTab"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FF5A1F] to-[#E62E2D] shadow-[0_6px_24px_-4px_rgba(255,90,31,0.6)]"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {tab.id === "bestsellers" && <Sparkles className="h-3.5 w-3.5" />}
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filteredItems.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-[#14110F] p-12 text-center">
            <p className="font-display text-xl font-bold text-[#FBF7F2]">
              No dishes matched your filter
            </p>
            <p className="mt-2 text-sm text-[#B8ADA1]">
              Try resetting your search or switching back to Best Sellers.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("bestsellers");
                setDietFilter("all");
                setSearchQuery("");
              }}
              className="mt-5 rounded-full bg-[#FF5A1F] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => {
                const qty = getItemQty(item.id);
                return (
                  <motion.article
                    layout
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.94, y: 18 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <TiltCard maxTilt={5} className="h-full rounded-3xl">
                      <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#14110F] transition-colors duration-300 hover:border-[#FF5A1F]/45 shadow-xl">
                        {/* Image Stage */}
                        <div className="relative h-52 w-full overflow-hidden">
                          <img
                            src={item.image}
                            alt={item.name}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#14110F] via-transparent to-black/30" />

                          {/* Top Row: Badge + Veg/Non-Veg Indicator */}
                          <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                            <span className="rounded-full border border-white/15 bg-[#0A0908]/80 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-[#FFB800] backdrop-blur-md">
                              {item.badge}
                            </span>
                            <div className="rounded-lg bg-[#0A0908]/80 p-1.5 backdrop-blur-md">
                              <VegBadge isVeg={item.isVeg} />
                            </div>
                          </div>

                          {/* Bottom-Left Meta */}
                          <div className="absolute bottom-3 left-3.5 flex items-center gap-3 text-[11px] font-semibold text-[#FBF7F2]/90">
                            <span className="inline-flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-0.5 backdrop-blur-sm">
                              <Star className="h-3 w-3 fill-[#FFB800] text-[#FFB800]" />
                              {item.rating}
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-0.5 backdrop-blur-sm">
                              <Clock className="h-3 w-3 text-[#FF8A00]" />
                              {item.prepTime}
                            </span>
                          </div>
                        </div>

                        {/* Product Body */}
                        <div className="flex flex-1 flex-col justify-between p-5">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="font-display text-lg font-bold leading-snug text-[#FBF7F2] group-hover:text-[#FF8A00] transition-colors">
                                {item.name}
                              </h3>
                            </div>
                            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#B8ADA1] line-clamp-3">
                              {item.description}
                            </p>
                          </div>

                          {/* Price & Add to Cart */}
                          <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                            <div>
                              <div className="flex items-baseline gap-2">
                                <span className="font-display text-xl font-extrabold text-[#FBF7F2]">
                                  ₹{item.price}
                                </span>
                                {item.originalPrice && (
                                  <span className="text-xs text-[#756B62] line-through">
                                    ₹{item.originalPrice}
                                  </span>
                                )}
                              </div>
                            </div>

                            {qty === 0 ? (
                              <motion.button
                                whileTap={{ scale: 0.94 }}
                                type="button"
                                onClick={() => addItem(item)}
                                className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5A1F] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-md shadow-[#FF5A1F]/25 transition-all hover:bg-[#E62E2D] hover:shadow-[#FF5A1F]/50 cursor-pointer"
                              >
                                <ShoppingBag className="h-3.5 w-3.5" />
                                <span>Add</span>
                              </motion.button>
                            ) : (
                              <div className="inline-flex items-center gap-2 rounded-full border border-[#FF5A1F]/60 bg-[#FF5A1F]/15 px-2 py-1">
                                <button
                                  type="button"
                                  onClick={() => decrement(item.id)}
                                  aria-label={`Decrease quantity of ${item.name}`}
                                  className="flex h-7 w-7 items-center justify-center rounded-full bg-[#191613] text-[#FBF7F2] hover:bg-[#FF5A1F] transition-colors cursor-pointer"
                                >
                                  <Minus className="h-3.5 w-3.5" />
                                </button>
                                <span className="min-w-4 text-center text-sm font-extrabold text-[#FFB800]">
                                  {qty}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => increment(item.id)}
                                  aria-label={`Increase quantity of ${item.name}`}
                                  className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FF5A1F] text-white hover:bg-[#E62E2D] transition-colors cursor-pointer"
                                >
                                  <Plus className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </TiltCard>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
