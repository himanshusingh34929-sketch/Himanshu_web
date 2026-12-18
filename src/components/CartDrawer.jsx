import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  Flame,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { RESTAURANT_INFO } from "../data/menuData";
import { submitProtectedApi } from "../utils/security";
import VegBadge from "./VegBadge";

export default function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    setIsDrawerOpen,
    increment,
    decrement,
    removeItem,
    clearCart,
    totals,
  } = useCart();

  const [orderPlaced, setOrderPlaced] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [orderError, setOrderError] = useState("");
  const [orderId, setOrderId] = useState("");

  const handlePlaceOrder = async () => {
    if (items.length === 0 || submitting) return;
    setOrderError("");
    setSubmitting(true);

    // Send only authoritative IDs and quantities — never trust client prices
    const result = await submitProtectedApi("/api/orders", {
      items: items.map((i) => ({ id: i.id, qty: i.qty })),
    });

    setSubmitting(false);

    if (!result.ok) {
      setOrderError(result.error || "Could not place order. Please try again.");
      return;
    }

    setOrderId(result.data?.orderId || "");
    setOrderPlaced(true);
    setTimeout(() => {
      clearCart();
      setOrderPlaced(false);
      setOrderId("");
      setIsDrawerOpen(false);
    }, 2600);
  };

  const buildWhatsAppOrderUrl = () => {
    const lines = items.map(
      (i) => `• ${i.qty}x ${i.name} (₹${i.price * i.qty})`
    );
    const msg = `Hi CRAVE HOUSE! I'd like to order:\n${lines.join(
      "\n"
    )}\n\nTotal (incl. taxes & delivery): ₹${totals.grandTotal}`;
    return `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
      msg
    )}`;
  };

  const progressPct = Math.min(100, Math.round((totals.subtotal / 499) * 100));

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsDrawerOpen(false)}
            className="fixed inset-0 z-[85] bg-black/75 backdrop-blur-sm"
          />

          {/* Slide-Over Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 32 }}
            aria-label="Shopping Cart"
            className="fixed top-0 right-0 bottom-0 z-[90] flex w-full max-w-md flex-col border-l border-white/15 bg-[#12100E] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#FF5A1F]" />
                <h2 className="font-display text-xl font-extrabold text-[#FBF7F2]">
                  Your Crave Bag
                </h2>
                <span className="rounded-full bg-[#FF5A1F]/20 px-2.5 py-0.5 text-xs font-extrabold text-[#FFB800]">
                  {totals.count}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setIsDrawerOpen(false)}
                aria-label="Close cart"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-[#FBF7F2] hover:bg-[#FF5A1F] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Free Delivery Progress */}
            {items.length > 0 && !orderPlaced && (
              <div className="border-b border-white/10 bg-[#191613] px-6 py-3.5">
                <div className="flex items-center justify-between text-xs font-semibold mb-2">
                  {totals.freeDeliveryRemaining === 0 ? (
                    <span className="text-emerald-400">
                      🎉 You unlocked FREE express delivery!
                    </span>
                  ) : (
                    <span className="text-[#B8ADA1]">
                      Add{" "}
                      <strong className="text-[#FFB800]">
                        ₹{totals.freeDeliveryRemaining}
                      </strong>{" "}
                      more for FREE delivery
                    </span>
                  )}
                  <span className="text-[#756B62]">{progressPct}%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#FF5A1F] to-[#FFB800] transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            )}

            {/* Cart Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {orderPlaced ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex h-full flex-col items-center justify-center text-center py-12"
                >
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <h3 className="font-display text-2xl font-extrabold text-[#FBF7F2]">
                    Order Sent to Kitchen!
                  </h3>
                  {orderId && (
                    <span className="mt-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-bold text-emerald-300">
                      Order #{orderId}
                    </span>
                  )}
                  <p className="mt-2 max-w-xs text-sm text-[#B8ADA1]">
                    Our chefs are firing up the grill &amp; wok now. Get ready
                    for serious flavor.
                  </p>
                </motion.div>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-14">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-[#191613] text-[#FF5A1F]">
                    <Flame className="h-7 w-7" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#FBF7F2]">
                    Your bag is empty
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-[#B8ADA1]">
                    Explore our smash burgers, Schezwan noodles, and crispy
                    fries to start your feast.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsDrawerOpen(false);
                      document
                        .querySelector("#menu")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="mt-6 rounded-full bg-[#FF5A1F] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-white cursor-pointer"
                  >
                    Browse Menu
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3.5 rounded-2xl border border-white/10 bg-[#191613] p-3.5"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-20 w-20 shrink-0 rounded-xl object-cover"
                    />
                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-1.5">
                            {typeof item.isVeg === "boolean" && (
                              <VegBadge isVeg={item.isVeg} />
                            )}
                            <h4 className="font-display text-sm font-bold text-[#FBF7F2]">
                              {item.name}
                            </h4>
                          </div>
                          <p className="text-xs text-[#756B62] mt-0.5">
                            ₹{item.price} each
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[#756B62] hover:text-red-400 transition-colors cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-2 flex items-center justify-between">
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#12100E] px-2 py-1">
                          <button
                            type="button"
                            onClick={() => decrement(item.id)}
                            aria-label="Decrease quantity"
                            className="flex h-6 w-6 items-center justify-center rounded-full bg-white/5 text-[#FBF7F2] hover:bg-[#FF5A1F] cursor-pointer"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-4 text-center text-xs font-extrabold text-[#FFB800]">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => increment(item.id)}
                            aria-label="Increase quantity"
                            className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FF5A1F] text-white hover:bg-[#E62E2D] cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="font-display text-sm font-extrabold text-[#FBF7F2]">
                          ₹{item.price * item.qty}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Totals & Checkout */}
            {items.length > 0 && !orderPlaced && (
              <div className="border-t border-white/10 bg-[#14110F] p-6 space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#B8ADA1]">
                    <span>Item Subtotal</span>
                    <span>₹{totals.subtotal}</span>
                  </div>
                  <div className="flex justify-between text-[#B8ADA1]">
                    <span>Taxes &amp; GST (5%)</span>
                    <span>₹{totals.gst}</span>
                  </div>
                  <div className="flex justify-between text-[#B8ADA1]">
                    <span>Delivery Partner Fee</span>
                    <span>
                      {totals.deliveryFee === 0 ? (
                        <span className="text-emerald-400 font-semibold">
                          FREE
                        </span>
                      ) : (
                        `₹${totals.deliveryFee}`
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-white/10 pt-2.5 font-display text-lg font-extrabold text-[#FBF7F2]">
                    <span>Grand Total</span>
                    <span className="text-[#FFB800]">₹{totals.grandTotal}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2.5">
                  {orderError && (
                    <p className="text-xs font-medium text-red-400 text-center">
                      {orderError}
                    </p>
                  )}
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={handlePlaceOrder}
                    className="w-full rounded-full bg-gradient-to-r from-[#FF5A1F] to-[#E62E2D] py-3.5 text-sm font-extrabold uppercase tracking-wider text-white shadow-lg shadow-[#FF5A1F]/30 hover:brightness-110 transition-all cursor-pointer disabled:opacity-60"
                  >
                    {submitting
                      ? "Securing Order..."
                      : `Place Order • ₹${totals.grandTotal}`}
                  </button>

                  <a
                    href={buildWhatsAppOrderUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-[#25D366]/50 bg-[#25D366]/10 py-3 text-xs font-extrabold uppercase tracking-wider text-[#25D366] hover:bg-[#25D366]/20 transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send Order via WhatsApp
                  </a>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
