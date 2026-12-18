import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Facebook,
  Flame,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from "lucide-react";
import { CATEGORIES, RESTAURANT_INFO } from "../data/menuData";
import { isValidEmail, submitProtectedApi } from "../utils/security";

export default function Footer({ onSelectCategory }) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    const cleaned = email.trim().toLowerCase();
    if (!isValidEmail(cleaned)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    setErrorMsg("");
    setSubmitting(true);
    const result = await submitProtectedApi("/api/newsletter", { email: cleaned });
    setSubmitting(false);

    if (!result.ok) {
      setErrorMsg(result.error || "Unable to subscribe right now.");
      return;
    }

    setSubscribed(true);
    setEmail("");
  };

  const scrollToSection = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#070605] border-t border-white/10 pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <a href="#hero" className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF5A1F] to-[#E62E2D] text-white">
                <Flame className="h-5 w-5 fill-current" />
              </span>
              <div>
                <span className="font-display text-xl font-extrabold tracking-[0.14em] text-[#FBF7F2]">
                  CRAVE <span className="text-[#FF5A1F]">HOUSE</span>
                </span>
                <span className="block text-[10px] uppercase tracking-[0.26em] text-[#756B62]">
                  Good Food. Great Mood.
                </span>
              </div>
            </a>

            <p className="text-sm leading-relaxed text-[#B8ADA1] max-w-sm">
              Handcrafted smash burgers, fiery Chinese wok bowls, wood-fired
              pizzas, and indulgent desserts made fresh daily.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {[
                { icon: Instagram, href: RESTAURANT_INFO.socials.instagram, label: "Instagram" },
                { icon: Facebook, href: RESTAURANT_INFO.socials.facebook, label: "Facebook" },
                { icon: Youtube, href: RESTAURANT_INFO.socials.youtube, label: "YouTube" },
              ].map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#12100E] text-[#B8ADA1] hover:border-[#FF5A1F] hover:text-[#FF5A1F] transition-colors"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-widest text-[#FBF7F2]">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#B8ADA1]">
              {[
                { label: "Home", href: "#hero" },
                { label: "Categories", href: "#categories" },
                { label: "Best Sellers", href: "#menu" },
                { label: "Special Deals", href: "#offers" },
                { label: "Our Story", href: "#about" },
                { label: "Gallery", href: "#gallery" },
                { label: "Reviews", href: "#reviews" },
              ].map((link) => (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(link.href)}
                    className="hover:text-[#FF5A1F] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Food Categories */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-widest text-[#FBF7F2]">
              Kitchens
            </h3>
            <ul className="space-y-2.5 text-sm text-[#B8ADA1]">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCategory(cat.id);
                      scrollToSection("#menu");
                    }}
                    className="hover:text-[#FFB800] transition-colors cursor-pointer text-left"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="lg:col-span-4 space-y-5">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-widest text-[#FBF7F2]">
              Crave Club & Contact
            </h3>

            <div className="space-y-2.5 text-sm text-[#B8ADA1]">
              <p className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#FF5A1F] mt-0.5" />
                <span>{RESTAURANT_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#FF5A1F]" />
                <a
                  href={`tel:${RESTAURANT_INFO.phone.replace(/\s+/g, "")}`}
                  className="hover:text-[#FBF7F2]"
                >
                  {RESTAURANT_INFO.phone}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#FF5A1F]" />
                <a
                  href={`mailto:${RESTAURANT_INFO.email}`}
                  className="hover:text-[#FBF7F2]"
                >
                  {RESTAURANT_INFO.email}
                </a>
              </p>
            </div>

            {/* Newsletter Form */}
            <div className="pt-2">
              <p className="text-xs font-bold uppercase tracking-widest text-[#FFB800] mb-2">
                Get Secret Menu & BOGO Drops
              </p>
              {subscribed ? (
                <div className="flex items-center gap-2 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs font-semibold text-emerald-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>You&apos;re in the Crave Club! Watch your inbox for deals.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="email"
                      required
                      maxLength={254}
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errorMsg) setErrorMsg("");
                      }}
                      placeholder="Enter your email"
                      aria-label="Newsletter email address"
                      className="w-full rounded-full border border-white/15 bg-[#14110F] px-4 py-2.5 text-sm text-[#FBF7F2] placeholder-[#756B62] focus:border-[#FF5A1F] focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={submitting}
                      aria-label="Subscribe to newsletter"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FF5A1F] text-white hover:bg-[#E62E2D] transition-colors cursor-pointer disabled:opacity-60"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                  {errorMsg && (
                    <p className="text-xs font-medium text-red-400">{errorMsg}</p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#756B62]">
          <p>
            © {new Date().getFullYear()} CRAVE HOUSE Kitchen &amp; Grill —{" "}
            {RESTAURANT_INFO.owner}. All rights reserved.
          </p>
          <p>Crafted with fire, flavor &amp; obsessive detail.</p>
        </div>
      </div>
    </footer>
  );
}
