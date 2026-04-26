"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart, COMBO_THRESHOLD, COMBO_DISCOUNT } from "@/lib/cart-context";
import { getPerfumeById } from "@/lib/products";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { ProductImage } from "@/components/ui/ProductImage";

export function CartDrawer() {
  const {
    isOpen,
    closeCart,
    items,
    updateQuantity,
    removeItem,
    subtotal,
    discount,
    total,
    itemCount,
    openCheckout,
  } = useCart();
  const remainingForCombo = Math.max(0, COMBO_THRESHOLD - itemCount);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm"
            onClick={closeCart}
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 280 }}
            className="fixed top-0 right-0 h-full w-full max-w-md z-[80] bg-arc-onyx border-l border-arc-line flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-arc-line">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-arc-gold" />
                <h2 className="font-display text-2xl text-arc-cream">
                  Tu selección
                </h2>
              </div>
              <button
                onClick={closeCart}
                className="p-2 text-arc-cream/70 hover:text-arc-gold transition-colors cursor-pointer"
                aria-label="Cerrar carrito"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
                <div className="w-20 h-20 rounded-full border border-arc-line flex items-center justify-center mb-6">
                  <ShoppingBag className="w-7 h-7 text-arc-gold/50" />
                </div>
                <p className="font-display text-2xl text-arc-cream mb-2">
                  Carrito vacío
                </p>
                <p className="text-sm text-arc-muted max-w-xs">
                  Explora el catálogo y agrega los decants que quieras probar
                </p>
                <div className="mt-8">
                  <Button onClick={closeCart} variant="outline" size="md">
                    Ver catálogo
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6 py-4">
                  <ul className="space-y-4">
                    {items.map((item) => {
                      const perfume = getPerfumeById(item.perfumeId);
                      if (!perfume) return null;
                      return (
                        <motion.li
                          key={`${item.perfumeId}-${item.ml}`}
                          initial={{ opacity: 0, x: 30 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 30 }}
                          layout
                          className="flex gap-4 p-4 border border-arc-line bg-arc-charcoal/50"
                        >
                          <div className="w-16 flex-shrink-0 flex items-center justify-center bg-arc-black">
                            <ProductImage
                              src={perfume.image}
                              alt={`${perfume.brand} ${perfume.name}`}
                              accent={perfume.accent}
                              size="sm"
                              label="AROCANT"
                              sublabel={perfume.concentration.toUpperCase()}
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[10px] tracking-[0.25em] uppercase text-arc-gold">
                              {perfume.brand}
                            </p>
                            <h3 className="font-display text-lg text-arc-cream truncate">
                              {perfume.name}
                            </h3>
                            <p className="text-xs text-arc-muted">
                              {item.ml}ml · {perfume.concentration}
                            </p>
                            <div className="mt-2 flex items-center justify-between">
                              <div className="flex items-center gap-2 border border-arc-line">
                                <button
                                  onClick={() =>
                                    updateQuantity(
                                      item.perfumeId,
                                      item.ml,
                                      item.quantity - 1,
                                    )
                                  }
                                  className="px-2 py-1 text-arc-cream hover:text-arc-gold cursor-pointer"
                                  aria-label="Disminuir"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="w-6 text-center text-sm text-arc-cream">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() =>
                                    updateQuantity(
                                      item.perfumeId,
                                      item.ml,
                                      item.quantity + 1,
                                    )
                                  }
                                  className="px-2 py-1 text-arc-cream hover:text-arc-gold cursor-pointer"
                                  aria-label="Aumentar"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                              <p className="font-display text-lg text-arc-gold">
                                {formatPrice(item.price * item.quantity)}
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={() => removeItem(item.perfumeId, item.ml)}
                            className="self-start text-arc-muted hover:text-red-400 transition-colors cursor-pointer"
                            aria-label="Eliminar"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </motion.li>
                      );
                    })}
                  </ul>
                </div>

                <div className="border-t border-arc-line p-6 space-y-4">
                  {remainingForCombo > 0 ? (
                    <div className="text-[11px] tracking-[0.05em] text-arc-gold/90 bg-arc-gold/8 border border-arc-gold/20 px-3 py-2.5">
                      Agrega {remainingForCombo} decant
                      {remainingForCombo > 1 ? "s" : ""} más y recibe{" "}
                      {Math.round(COMBO_DISCOUNT * 100)}% de descuento.
                    </div>
                  ) : (
                    <div className="text-[11px] tracking-[0.05em] text-arc-gold bg-arc-gold/10 border border-arc-gold/30 px-3 py-2.5">
                      Descuento combo aplicado: −{Math.round(COMBO_DISCOUNT * 100)}%
                    </div>
                  )}

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-arc-muted">Subtotal</span>
                      <span className="text-arc-cream">{formatPrice(subtotal)}</span>
                    </div>
                    {discount > 0 && (
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-arc-gold">Descuento combo</span>
                        <span className="text-arc-gold">−{formatPrice(discount)}</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between pt-3 border-t border-arc-line">
                      <span className="text-xs tracking-[0.25em] uppercase text-arc-muted">
                        Total
                      </span>
                      <span className="font-display text-3xl text-arc-cream">
                        {formatPrice(total)}
                      </span>
                    </div>
                  </div>

                  <p className="text-[11px] text-arc-muted">
                    Envío gratuito a centros comerciales en Tuxtla.
                  </p>
                  <Button onClick={openCheckout} fullWidth size="lg">
                    Continuar al pedido
                  </Button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
