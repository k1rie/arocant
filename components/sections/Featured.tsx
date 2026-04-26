"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { perfumes } from "@/lib/products";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/lib/cart-context";
import { ProductImage } from "@/components/ui/ProductImage";
import { Button } from "@/components/ui/Button";

export function Featured() {
  const featured = perfumes.filter((p) => p.featured).slice(0, 4);
  const [active, setActive] = useState(0);
  const { addItem } = useCart();

  const current = featured[active];
  const next = () => setActive((a) => (a + 1) % featured.length);
  const prev = () => setActive((a) => (a - 1 + featured.length) % featured.length);

  const handleAdd = () => {
    const mid = current.sizes[1];
    addItem({
      perfumeId: current.id,
      ml: mid.ml,
      price: mid.price,
      quantity: 1,
    });
  };

  return (
    <section className="relative py-20 lg:py-32 bg-arc-onyx/30">
      <div className="container-arc">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 lg:mb-16"
        >
          <p className="text-[10px] sm:text-[11px] tracking-[0.3em] text-arc-gold uppercase mb-2 sm:mb-3">
            Destacados
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-arc-cream font-medium">
            Las más deseadas
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Bottle */}
          <div className="relative aspect-[4/5] bg-arc-black flex items-center justify-center">
            <motion.div
              key={current.id + "-glow"}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="absolute w-72 h-72 rounded-full blur-[80px]"
              style={{ backgroundColor: `${current.accent}30` }}
            />
            <motion.div
              key={current.id + "-bottle"}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="relative z-10"
            >
              <ProductImage
                src={current.image}
                alt={`${current.brand} ${current.name}`}
                accent={current.accent}
                size="xl"
                label="AROCANT"
                sublabel={current.concentration.toUpperCase()}
              />
            </motion.div>

            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
              <div className="flex gap-1.5">
                {featured.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    aria-label={`Ir a ${i + 1}`}
                    className={`h-px transition-all cursor-pointer ${
                      i === active ? "w-10 bg-arc-gold" : "w-6 bg-arc-line"
                    }`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={prev}
                  className="w-9 h-9 border border-arc-line flex items-center justify-center text-arc-muted hover:text-arc-gold hover:border-arc-gold transition-colors cursor-pointer"
                  aria-label="Anterior"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={next}
                  className="w-9 h-9 border border-arc-line flex items-center justify-center text-arc-muted hover:text-arc-gold hover:border-arc-gold transition-colors cursor-pointer"
                  aria-label="Siguiente"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Details */}
          <motion.div
            key={current.id + "-text"}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <p className="text-[10px] sm:text-[11px] tracking-[0.3em] text-arc-gold uppercase mb-2 sm:mb-3">
              {current.brand}
            </p>
            <h3 className="font-display text-3xl sm:text-4xl md:text-5xl text-arc-cream font-medium leading-[1.05]">
              {current.name}
            </h3>
            <p className="mt-2 text-sm text-arc-muted">
              {current.concentration} ·{" "}
              {current.gender.charAt(0).toUpperCase() + current.gender.slice(1)}
            </p>

            <p className="mt-5 sm:mt-6 text-sm sm:text-base text-arc-cream/80 leading-relaxed">
              {current.description}
            </p>

            <div className="mt-8 space-y-3 text-sm">
              <NoteRow label="Salida" notes={current.notes.top} />
              <NoteRow label="Corazón" notes={current.notes.heart} />
              <NoteRow label="Fondo" notes={current.notes.base} />
            </div>

            <div className="mt-10 flex items-end gap-6">
              <div>
                <p className="text-[10px] tracking-[0.2em] uppercase text-arc-muted mb-1">
                  Desde
                </p>
                <p className="font-display text-2xl text-arc-cream font-medium">
                  {formatPrice(current.sizes[0].price)}
                </p>
              </div>
              <Button onClick={handleAdd} size="md">
                Agregar 5ml
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function NoteRow({ label, notes }: { label: string; notes: string[] }) {
  return (
    <div className="flex gap-6 border-t border-arc-line pt-3">
      <span className="w-20 text-[10px] tracking-[0.25em] text-arc-muted uppercase mt-0.5">
        {label}
      </span>
      <span className="text-sm text-arc-cream/80 flex-1">{notes.join(" · ")}</span>
    </div>
  );
}
