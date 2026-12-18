import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getAuthoritativeProduct } from "../utils/security";

const CartContext = createContext(null);
const STORAGE_KEY = "crave_house_cart_v1";
const MAX_ITEM_QTY = 50;

function clampQty(qty) {
  const num = Number(qty);
  if (!Number.isFinite(num)) return 1;
  return Math.max(1, Math.min(MAX_ITEM_QTY, Math.floor(num)));
}

function hydrateSafeCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw || raw.length > 16384) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const hydrated = [];
    const seen = new Set();

    for (const entry of parsed.slice(0, 30)) {
      if (!entry || typeof entry !== "object" || Array.isArray(entry)) continue;
      if (Object.prototype.hasOwnProperty.call(entry, "__proto__")) continue;
      const authoritative = getAuthoritativeProduct(entry.id);
      if (!authoritative || seen.has(authoritative.id)) continue;
      seen.add(authoritative.id);
      hydrated.push({
        ...authoritative,
        qty: clampQty(entry.qty),
      });
    }
    return hydrated;
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(hydrateSafeCart);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      // Store only minimal non-sensitive identifiers + quantities
      const compact = items.map((item) => ({
        id: item.id,
        qty: clampQty(item.qty),
      }));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // ignore storage quota errors
    }
  }, [items]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  const addItem = (product) => {
    const authoritative = getAuthoritativeProduct(product?.id);
    if (!authoritative) return;

    setItems((prev) => {
      const existing = prev.find((item) => item.id === authoritative.id);
      if (existing) {
        return prev.map((item) =>
          item.id === authoritative.id
            ? { ...item, qty: clampQty(item.qty + 1) }
            : item
        );
      }
      return [...prev, { ...authoritative, qty: 1 }];
    });

    setToast({
      id: Date.now(),
      title: authoritative.name,
      price: authoritative.price,
    });
  };

  const increment = (id) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: clampQty(item.qty + 1) } : item
      )
    );
  };

  const decrement = (id) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty - 1 } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => setItems([]);

  const getItemQty = (id) => items.find((i) => i.id === id)?.qty || 0;

  const totals = useMemo(() => {
    const count = items.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const gst = Math.round(subtotal * 0.05);
    const deliveryFee = subtotal === 0 || subtotal >= 499 ? 0 : 39;
    const grandTotal = subtotal + gst + deliveryFee;
    const freeDeliveryRemaining = Math.max(0, 499 - subtotal);
    return { count, subtotal, gst, deliveryFee, grandTotal, freeDeliveryRemaining };
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        isDrawerOpen,
        setIsDrawerOpen,
        addItem,
        increment,
        decrement,
        removeItem,
        clearCart,
        getItemQty,
        totals,
        toast,
        dismissToast: () => setToast(null),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
