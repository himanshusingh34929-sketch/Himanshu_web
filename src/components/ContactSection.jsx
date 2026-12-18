import { motion } from "framer-motion";
import {
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Youtube,
  Facebook,
} from "lucide-react";
import { RESTAURANT_INFO } from "../data/menuData";
import MagneticButton from "./MagneticButton";

export default function ContactSection() {
  const whatsappGreeting = encodeURIComponent(
    "Hi CRAVE HOUSE! I would like to place an order / reserve a table."
  );
  const whatsappHref = `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${whatsappGreeting}`;

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 bg-[#0A0908] border-t border-white/5 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="text-xs font-extrabold uppercase tracking-[0.28em] text-[#FF5A1F]">
            Find The Flavor
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#FBF7F2]">
            VISIT{" "}
            <span className="font-serif italic font-semibold text-[#FFB800]">
              CRAVE HOUSE.
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Info Cards + WhatsApp CTA */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between rounded-[2rem] border border-white/10 bg-[#14110F] p-6 sm:p-8 space-y-6"
          >
            <div className="space-y-6">
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FF5A1F]/15 text-[#FF5A1F]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-[#FBF7F2]">
                    Flagship Kitchen & Lounge
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#B8ADA1]">
                    {RESTAURANT_INFO.address}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FF8A00]/15 text-[#FF8A00]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-[#FBF7F2]">
                    Order & Table Hotline ({RESTAURANT_INFO.owner})
                  </h3>
                  <a
                    href={`tel:${RESTAURANT_INFO.phone.replace(/\s+/g, "")}`}
                    className="mt-1 inline-block text-sm font-semibold text-[#FFB800] hover:underline"
                  >
                    {RESTAURANT_INFO.phone}
                  </a>
                  <p className="text-xs text-[#756B62]">
                    {RESTAURANT_INFO.email}
                  </p>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E62E2D]/15 text-[#E62E2D]">
                  <Clock className="h-5 w-5" />
                </div>
                <div className="w-full">
                  <h3 className="font-display text-base font-bold text-[#FBF7F2]">
                    Opening Hours
                  </h3>
                  <div className="mt-2 space-y-1.5 text-sm">
                    {RESTAURANT_INFO.hours.map((slot) => (
                      <div
                        key={slot.days}
                        className="flex justify-between text-[#B8ADA1]"
                      >
                        <span>{slot.days}</span>
                        <span className="font-semibold text-[#FBF7F2]">
                          {slot.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp & Social Actions */}
            <div className="border-t border-white/10 pt-6 space-y-4">
              <MagneticButton
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full rounded-full bg-[#25D366] px-6 py-4 text-sm font-extrabold uppercase tracking-wider text-[#0A0908] shadow-[0_12px_32px_-8px_rgba(37,211,102,0.5)] hover:brightness-110"
              >
                <MessageCircle className="mr-2 h-5 w-5 fill-current" />
                Chat & Order on WhatsApp
              </MagneticButton>

              <div className="flex items-center justify-between pt-1">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#756B62]">
                  Follow The Flame
                </span>
                <div className="flex items-center gap-2.5">
                  <a
                    href={RESTAURANT_INFO.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#191613] text-[#B8ADA1] hover:border-[#FF5A1F] hover:text-[#FF5A1F] transition-colors"
                  >
                    <Instagram className="h-4 w-4" />
                  </a>
                  <a
                    href={RESTAURANT_INFO.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#191613] text-[#B8ADA1] hover:border-[#FF5A1F] hover:text-[#FF5A1F] transition-colors"
                  >
                    <Facebook className="h-4 w-4" />
                  </a>
                  <a
                    href={RESTAURANT_INFO.socials.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#191613] text-[#B8ADA1] hover:border-[#FF5A1F] hover:text-[#FF5A1F] transition-colors"
                  >
                    <Youtube className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Interactive Stylized Location Map & Google Maps Integration */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 relative min-h-[380px] overflow-hidden rounded-[2rem] border border-white/10 bg-[#14110F]"
          >
            {/* Dark-themed Embedded Google Map */}
            <iframe
              title="CRAVE HOUSE Location Map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=77.2265%2C28.5095%2C77.2385%2C28.5205&amp;layer=mapnik&amp;marker=28.5150%2C77.2325"
              className="h-full w-full min-h-[380px] border-0 grayscale invert contrast-125 opacity-80"
              loading="lazy"
              referrerPolicy="no-referrer"
              sandbox="allow-scripts allow-same-origin"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0908] via-transparent to-transparent" />

            {/* Floating Map Pin Overlay Card */}
            <div className="absolute bottom-5 left-5 right-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-white/15 bg-[#0A0908]/90 p-4 backdrop-blur-xl">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-[#FF5A1F]">
                  <span className="h-2 w-2 rounded-full bg-[#FF5A1F] animate-pulse" />
                  Madangir • New Delhi 110062
                </span>
                <p className="mt-1 text-sm font-bold text-[#FBF7F2]">
                  Dr. Ambedkar Nagar, Sector 4, Madangir
                </p>
              </div>
              <a
                href={RESTAURANT_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#FF5A1F] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-[#E62E2D] transition-colors"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
