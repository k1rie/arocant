"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { ProductImage } from "@/components/ui/ProductImage";
import { Button } from "@/components/ui/Button";

export function Hero() {
  const scrollToCatalog = () => {
    document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex items-center pt-20 lg:pt-24 pb-10 lg:pb-12 overflow-hidden"
    >
      {/* Single subtle radial glow */}
      <div className="absolute right-0 top-1/4 w-[500px] lg:w-[700px] h-[500px] lg:h-[700px] rounded-full bg-arc-gold/8 blur-[100px] lg:blur-[120px] pointer-events-none" />

      <div className="container-arc relative z-10 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-left"
        >
          <p className="text-[10px] sm:text-[11px] tracking-[0.3em] sm:tracking-[0.35em] text-arc-gold uppercase mb-5 lg:mb-8">
            Tuxtla Gutiérrez · Decants
          </p>

          <h1 className="font-display font-medium text-arc-cream leading-[1.02] text-[clamp(2.5rem,11vw,6rem)]">
            Tu firma
            <br />
            <span className="text-arc-gold">olfativa.</span>
          </h1>

          <p className="mt-5 lg:mt-8 text-sm sm:text-base lg:text-lg text-arc-muted max-w-md leading-relaxed">
            Fragancias originales de las casas más reconocidas, en la cantidad
            exacta que necesitas. Entrega personal en tu centro comercial.
          </p>

          <div className="mt-6 lg:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <Button onClick={scrollToCatalog} size="lg">
              Ver catálogo
            </Button>
            <Button
              variant="ghost"
              size="lg"
              onClick={() =>
                document
                  .getElementById("nosotros")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Conocer más
            </Button>
          </div>

          <div className="mt-8 lg:mt-12 grid grid-cols-3 gap-3 sm:gap-6 max-w-md">
            <Stat value="100%" label="Originales" />
            <Stat value="12+" label="Fragancias" />
            <Stat value="24h" label="Entrega" />
          </div>

          <div className="mt-6 lg:mt-8 inline-flex items-center gap-2.5 px-3 sm:px-3.5 py-2 border border-arc-gold/25 bg-arc-gold/5 text-[9px] sm:text-[10px] tracking-[0.18em] sm:tracking-[0.2em] uppercase text-arc-gold/90">
            <svg
              className="w-3.5 h-3.5 flex-shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            Originales · Facturas disponibles
          </div>
        </motion.div>

        {/* Bottle column — bigger on mobile via scale, overflow-hidden crops excess */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative flex items-center justify-center order-first lg:order-none h-[55vh] lg:h-[min(86vh,880px)] overflow-hidden"
        >
          {/* Diffuse glow — not clipped */}
          <div className="absolute w-[420px] lg:w-[520px] h-[420px] lg:h-[520px] rounded-full bg-arc-gold/15 blur-[110px] lg:blur-[140px] pointer-events-none" />
          {/* Bottle — scales up on mobile so it feels much bigger; clipped by parent overflow-hidden */}
          <div
            className="relative h-full flex items-center justify-center scale-[1.7] lg:scale-100 origin-center"
            style={{ aspectRatio: "1 / 2.875" }}
          >
            <ProductImage
              src="/perfumes/hero.png"
              alt="Arocant signature decant"
              accent="#c9a961"
              size="fluid"
              label="AROCANT"
              sublabel="SIGNATURE"
              priority
              animated
            />
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator — hidden on mobile to save space */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="hidden lg:block absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-[10px] tracking-[0.4em] text-arc-muted uppercase">
            Scroll
          </span>
          <ArrowDown className="w-3.5 h-3.5 text-arc-muted" />
        </motion.div>
      </motion.div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="font-display text-2xl text-arc-cream font-medium">{value}</p>
      <p className="text-[10px] tracking-[0.2em] text-arc-muted uppercase mt-1">
        {label}
      </p>
    </div>
  );
}
