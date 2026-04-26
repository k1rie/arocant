"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus } from "lucide-react";
import { perfumes } from "@/lib/products";
import type { Gender, Perfume } from "@/lib/types";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/utils";
import { ProductImage } from "@/components/ui/ProductImage";

type Filter = "todos" | Gender;

const filters: { value: Filter; label: string }[] = [
  { value: "todos", label: "Todas" },
  { value: "hombre", label: "Hombre" },
  { value: "mujer", label: "Mujer" },
  { value: "unisex", label: "Unisex" },
];

export function Catalog() {
  const [filter, setFilter] = useState<Filter>("todos");
  const filtered =
    filter === "todos" ? perfumes : perfumes.filter((p) => p.gender === filter);

  return (
    <section id="catalogo" className="relative py-32">
      <div className="container-arc">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16"
        >
          <div>
            <p className="text-[11px] tracking-[0.3em] text-arc-gold uppercase mb-3">
              Catálogo
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-arc-cream font-medium">
              Fragancias selectas
            </h2>
          </div>

          <div className="flex flex-wrap gap-1">
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                className={`px-4 py-2 text-xs tracking-[0.15em] uppercase transition-colors cursor-pointer ${
                  filter === f.value
                    ? "text-arc-gold border-b border-arc-gold"
                    : "text-arc-muted hover:text-arc-cream border-b border-transparent"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((perfume, i) => (
              <ProductCard key={perfume.id} perfume={perfume} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function ProductCard({ perfume, index }: { perfume: Perfume; index: number }) {
  const [selectedSize, setSelectedSize] = useState(perfume.sizes[1]);
  const [adding, setAdding] = useState(false);
  const { addItem } = useCart();

  const handleAdd = () => {
    setAdding(true);
    addItem({
      perfumeId: perfume.id,
      ml: selectedSize.ml,
      price: selectedSize.price,
      quantity: 1,
    });
    setTimeout(() => setAdding(false), 600);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, delay: (index % 8) * 0.04 }}
      className="group"
    >
      <div className="relative aspect-[3/4] mb-5 overflow-hidden bg-arc-onyx">
        <div
          className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at 50% 60%, ${perfume.accent}55, transparent 70%)`,
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <ProductImage
            src={perfume.image}
            alt={`${perfume.brand} ${perfume.name}`}
            accent={perfume.accent}
            size="md"
            label="AROCANT"
            sublabel={perfume.concentration.toUpperCase()}
          />
        </div>

        <div className="absolute top-3 right-3 text-[9px] tracking-[0.18em] uppercase text-arc-muted">
          {perfume.gender}
        </div>
      </div>

      <div>
        <p className="text-[10px] tracking-[0.25em] text-arc-muted uppercase mb-1.5">
          {perfume.brand}
        </p>
        <h3 className="font-display text-xl text-arc-cream font-medium">
          {perfume.name}
        </h3>
        <p className="text-[10px] text-arc-muted/80 mb-3 mt-0.5">
          Frasco original {perfume.fullBottle.ml}ml · {formatPrice(perfume.fullBottle.price)}
        </p>

        <div className="flex gap-1.5 mb-4">
          {perfume.sizes.map((size) => (
            <button
              key={size.ml}
              onClick={() => setSelectedSize(size)}
              className={`flex-1 py-1.5 text-[10px] tracking-[0.1em] uppercase border transition-colors cursor-pointer ${
                selectedSize.ml === size.ml
                  ? "border-arc-gold text-arc-gold"
                  : "border-arc-line text-arc-muted hover:text-arc-cream"
              }`}
            >
              {size.ml}ml
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <p className="font-display text-lg text-arc-cream font-medium">
            {formatPrice(selectedSize.price)}
          </p>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleAdd}
            className="w-10 h-10 rounded-full bg-arc-cream text-arc-black flex items-center justify-center cursor-pointer hover:bg-arc-gold transition-colors"
            aria-label={`Agregar ${perfume.name} al carrito`}
          >
            <AnimatePresence mode="wait">
              {adding ? (
                <motion.svg
                  key="check"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                >
                  <polyline points="20 6 9 17 4 12" />
                </motion.svg>
              ) : (
                <motion.div
                  key="plus"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                >
                  <Plus className="w-4 h-4" strokeWidth={2.5} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
