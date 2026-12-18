import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, Maximize2, X } from "lucide-react";
import { GALLERY_ITEMS } from "../data/menuData";

export default function GallerySection() {
  const [selected, setSelected] = useState(null);

  return (
    <section
      id="gallery"
      className="relative py-20 sm:py-28 bg-[#0A0908] border-t border-white/5 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.28em] text-[#FF5A1F]">
              <Camera className="h-3.5 w-3.5" /> Visual Journal
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#FBF7F2]">
              INSIDE{" "}
              <span className="font-serif italic font-semibold text-[#FFB800]">
                CRAVE HOUSE
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#B8ADA1]">
            From molten smash burgers and wok flames to our warm evening lounge—click any frame to inspect up close.
          </p>
        </motion.div>

        {/* Bento Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 auto-rows-[210px] sm:auto-rows-[230px] gap-4">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.button
              type="button"
              key={item.id}
              onClick={() => setSelected(item)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-[#14110F] text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#FF5A1F] ${item.span}`}
            >
              <img
                src={item.image}
                alt={`${item.title} - ${item.category}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0908]/95 via-[#0A0908]/25 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />

              {/* Hover Expand Icon */}
              <span className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
                <Maximize2 className="h-4 w-4" />
              </span>

              {/* Bottom Caption */}
              <div className="absolute bottom-4 left-4 right-4">
                <span className="inline-block rounded-full bg-[#FF5A1F]/90 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-white">
                  {item.category}
                </span>
                <h3 className="mt-1.5 font-display text-lg font-bold text-[#FBF7F2]">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-xs text-[#B8ADA1] line-clamp-1">
                  {item.caption}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full overflow-hidden rounded-3xl border border-white/15 bg-[#12100E] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close gallery preview"
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white hover:bg-[#FF5A1F] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={selected.image}
                alt={selected.title}
                className="max-h-[72vh] w-full object-cover"
              />
              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#FF5A1F]">
                    {selected.category}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#FBF7F2]">
                    {selected.title}
                  </h3>
                  <p className="text-sm text-[#B8ADA1]">{selected.caption}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
