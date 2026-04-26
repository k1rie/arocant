"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Elige tu fragancia",
    description:
      "Explora el catálogo y selecciona el tamaño: 3, 5 o 10 ml.",
  },
  {
    number: "02",
    title: "Personaliza el pedido",
    description:
      "Indica centro comercial, día, horario y método de pago.",
  },
  {
    number: "03",
    title: "Confirma por WhatsApp",
    description:
      "Recibirás un número de pedido único para dar seguimiento.",
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="relative py-20 lg:py-32">
      <div className="container-arc">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 lg:mb-20 max-w-2xl"
        >
          <p className="text-[10px] sm:text-[11px] tracking-[0.3em] text-arc-gold uppercase mb-2 sm:mb-3">
            Cómo funciona
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-arc-cream font-medium">
            Tres pasos. Cero fricción.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="border-t border-arc-line pt-6"
            >
              <p className="text-arc-gold text-sm tracking-[0.2em] mb-3">
                {step.number}
              </p>
              <h3 className="font-display text-xl text-arc-cream font-medium mb-3">
                {step.title}
              </h3>
              <p className="text-sm text-arc-muted leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
