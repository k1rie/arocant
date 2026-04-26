"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/utils";

export function MobileCTA() {
  const { itemCount, total, openCart, isOpen, isCheckoutOpen } = useCart();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handler = () => setShow(window.scrollY > 600);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const visible = show && itemCount > 0 && !isOpen && !isCheckoutOpen;

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", damping: 28, stiffness: 280 }}
          onClick={openCart}
          className="md:hidden fixed bottom-4 left-4 right-4 z-40 flex items-center justify-between px-5 py-4 bg-arc-gold text-arc-black shadow-lg cursor-pointer"
        >
          <span className="flex items-center gap-3">
            <ShoppingBag className="w-4 h-4" strokeWidth={2} />
            <span className="text-xs tracking-[0.2em] uppercase font-medium">
              Ver carrito · {itemCount}
            </span>
          </span>
          <span className="font-display text-lg font-medium">
            {formatPrice(total)}
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
