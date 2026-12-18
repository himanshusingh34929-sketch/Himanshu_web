import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function ToastNotification() {
  const { toast, setIsDrawerOpen, dismissToast } = useCart();

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, y: 30, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.92 }}
          className="fixed bottom-5 right-5 z-[80] flex items-center gap-3 rounded-2xl border border-[#FF5A1F]/40 bg-[#191613]/95 px-4 py-3 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.9)] backdrop-blur-xl"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
          <div className="pr-2">
            <p className="text-xs font-bold text-[#FBF7F2]">
              Added {toast.title}
            </p>
            <p className="text-[11px] text-[#FFB800] font-semibold">
              ₹{toast.price}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              dismissToast();
              setIsDrawerOpen(true);
            }}
            className="inline-flex items-center gap-1 rounded-full bg-[#FF5A1F] px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-white hover:bg-[#E62E2D] cursor-pointer"
          >
            <ShoppingBag className="h-3 w-3" />
            Cart
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
