"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { Shield, Droplets, Truck } from "lucide-react";
import { ProductImage } from "@/components/ui/ProductImage";

const features = [
  {
    icon: Shield,
    title: "Originales",
    description:
      "Cada decant proviene del frasco original. Sin diluir, sin alterar.",
  },
  {
    icon: Droplets,
    title: "Atomizadores premium",
    description:
      "Vidrio cristal con válvula de spray fina y consistente.",
  },
  {
    icon: Truck,
    title: "Entrega personal",
    description:
      "Tú eliges el centro comercial, día y hora. Sin cargos extra.",
  },
];

export function About() {
  return (
    <section id="nosotros" className="relative py-20 lg:py-32">
      <div className="container-arc">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Visual — uses /perfumes/about-trio.png if present, fallback SVG trio */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative aspect-[4/5] bg-arc-onyx overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-arc-gold/5 to-transparent pointer-events-none" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="absolute w-[420px] h-[420px] rounded-full bg-arc-gold/10 blur-[100px]" />
            </div>

            <TrioVisual />

            <div className="absolute top-8 left-8 z-10">
              <p className="text-[10px] tracking-[0.3em] text-arc-muted uppercase">
                Tres formatos
              </p>
              <p className="font-display text-2xl text-arc-cream font-medium mt-1">
                3 · 5 · 10 ml
              </p>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-[10px] sm:text-[11px] tracking-[0.3em] text-arc-gold uppercase mb-2 sm:mb-3">
              Nosotros
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-arc-cream font-medium leading-[1.1]">
              El lujo se mide en gotas.
            </h2>

            <p className="mt-6 lg:mt-8 text-arc-muted leading-relaxed text-sm sm:text-base max-w-md">
              Nacimos en Tuxtla con una idea simple: probar un perfume de 500
              dólares no debería costarte 500 dólares. Curamos las casas más
              reconocidas del mundo y las traemos a ti en formato decant, con la
              fórmula intacta del frasco original.
            </p>

            <div className="mt-8 lg:mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
              {features.map((f) => {
                const Icon = f.icon;
                return (
                  <div key={f.title} className="flex flex-col gap-3">
                    <Icon className="w-5 h-5 text-arc-gold" strokeWidth={1.5} />
                    <h3 className="font-display text-base text-arc-cream font-medium">
                      {f.title}
                    </h3>
                    <p className="text-xs text-arc-muted leading-relaxed">
                      {f.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/**
 * Renders /perfumes/about-trio.png if available; otherwise composes 3 SVG decants.
 */
function TrioVisual() {
  const [errored, setErrored] = useState(false);

  if (!errored) {
    return (
      <Image
        src="/perfumes/about-trio.png"
        alt="Decants Arocant"
        fill
        sizes="(min-width: 1024px) 600px, 100vw"
        className="object-contain"
        onError={() => setErrored(true)}
      />
    );
  }

  return (
    <div className="absolute inset-0 flex items-end justify-center pb-6">
      <div className="relative flex items-end gap-2">
        <ProductImage
          src=""
          alt="Decant 5ml"
          accent="#3a5a8a"
          size="md"
          label="AROCANT"
          sublabel="EDP DECANT"
        />
        <ProductImage
          src=""
          alt="Decant 10ml"
          accent="#c9a961"
          size="lg"
          label="AROCANT"
          sublabel="PARFUM DECANT"
        />
        <ProductImage
          src=""
          alt="Decant 3ml"
          accent="#7a3030"
          size="md"
          label="AROCANT"
          sublabel="EXTRAIT"
        />
      </div>
    </div>
  );
}
