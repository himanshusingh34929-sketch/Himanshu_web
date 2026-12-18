import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Flame, Sparkles, Tag, ShoppingBag } from "lucide-react";
import { SPECIAL_OFFERS } from "../data/menuData";
import { useCart } from "../context/CartContext";
import MagneticButton from "./MagneticButton";

export default function SpecialOffersSection() {
  const { addItem } = useCart();
  const [copiedCode, setCopiedCode] = useState(null);

  const handleCopy = (code) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 1800);
  };

  return (
    <section
      id="offers"
      className="relative py-20 sm:py-28 bg-[#0A0908] overflow-hidden border-t border-white/5"
    >
      {/* Dramatic Heat Gradients */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-96 w-[760px] rounded-full bg-[#FF5A1F]/12 blur-[160px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Bold Editorial Promo Banner */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FFB800]/35 bg-[#FFB800]/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.26em] text-[#FFB800]">
            <Sparkles className="h-3.5 w-3.5" /> Limited Time Kitchen Drops
          </span>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#FBF7F2]">
            BIG CRAVINGS.{" "}
            <span className="bg-gradient-to-r from-[#FF5A1F] via-[#FF8A00] to-[#FFB800] bg-clip-text text-transparent">
              BIGGER DEALS.
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#B8ADA1]">
            Double down on flavor without holding back. Claim our chef-curated
            combos directly into your order bag.
          </p>
        </motion.div>

        {/* 4 Promotional Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
          {SPECIAL_OFFERS.map((offer, idx) => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className={`group relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br ${offer.gradient} p-6 sm:p-7 transition-all duration-300 hover:border-[#FF5A1F]/55 hover:shadow-[0_24px_60px_-15px_rgba(255,90,31,0.3)]`}
            >
              {/* Animated Pulsing Savings Badge */}
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#FBF7F2]">
                  <Flame className="h-3.5 w-3.5 text-[#FF5A1F] fill-current" />
                  {offer.tag}
                </span>

                <motion.span
                  animate={{ scale: [1, 1.06, 1] }}
                  transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
                  className="rounded-full bg-gradient-to-r from-[#FF5A1F] to-[#FFB800] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#0A0908] shadow-lg"
                >
                  {offer.savings}
                </motion.span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                {/* Text & Action */}
                <div className="sm:col-span-7 space-y-4">
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#FBF7F2] group-hover:text-[#FFB800] transition-colors">
                      {offer.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#B8ADA1]">
                      {offer.subtitle}
                    </p>
                  </div>

                  {/* Price + Code Row */}
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-3xl font-extrabold text-[#FBF7F2]">
                        ₹{offer.price}
                      </span>
                      <span className="text-sm text-[#756B62] line-through">
                        ₹{offer.originalPrice}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(offer.code)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-[#FF8A00]/60 bg-[#0A0908]/60 px-2.5 py-1 text-xs font-mono font-bold text-[#FFB800] hover:bg-[#FF8A00]/15 transition-colors cursor-pointer"
                    >
                      <Tag className="h-3 w-3" />
                      <span>{offer.code}</span>
                      {copiedCode === offer.code ? (
                        <Check className="h-3 w-3 text-emerald-400" />
                      ) : (
                        <Copy className="h-3 w-3 opacity-75" />
                      )}
                    </button>
                  </div>

                  <MagneticButton
                    onClick={() =>
                      addItem({
                        id: offer.id,
                        name: offer.title,
                        price: offer.price,
                        image: offer.image,
                        isVeg: offer.isVeg,
                        categoryLabel: "Special Offer",
                      })
                    }
                    className="rounded-full bg-[#FF5A1F] px-6 py-3 text-xs font-extrabold uppercase tracking-widest text-white shadow-lg shadow-[#FF5A1F]/30 hover:bg-[#E62E2D]"
                  >
                    <ShoppingBag className="mr-2 h-3.5 w-3.5" />
                    Add Deal to Cart
                  </MagneticButton>
                </div>

                {/* Offer Imagery */}
                <div className="sm:col-span-5">
                  <div className="relative h-48 sm:h-52 overflow-hidden rounded-2xl border border-white/10">
                    <img
                      src={offer.image}
                      alt={offer.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
