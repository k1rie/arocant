"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus } from "lucide-react";

const faqs = [
  {
    q: "¿Los perfumes son originales?",
    a: "Sí, al 100%. Compramos los frascos originales de las casas oficiales y dividimos el contenido en decants premium. Conservamos las facturas y podemos mostrarlas a cualquier cliente que lo solicite.",
  },
  {
    q: "¿Qué es exactamente un decant?",
    a: "Un decant es una porción del perfume original transferida a un atomizador más pequeño. Es la fórmula idéntica al frasco grande, sin diluir, en una presentación accesible para probar o usar diariamente.",
  },
  {
    q: "¿Cuánto dura un decant?",
    a: "Un decant de 5 ml suele durar entre 4-6 semanas con uso diario. Los de 10 ml hasta 3 meses. La duración real depende de la concentración y del número de aplicaciones.",
  },
  {
    q: "¿Cómo se realiza la entrega?",
    a: "Te encontramos en el centro comercial que elijas dentro de Tuxtla Gutiérrez en el día y horario indicado. Confirmamos por WhatsApp el punto exacto. Sin costo extra.",
  },
  {
    q: "¿Qué métodos de pago aceptan?",
    a: "Efectivo en el momento de la entrega o transferencia bancaria SPEI antes de la cita. Al confirmar tu pedido recibirás los datos de la cuenta si eliges transferencia.",
  },
  {
    q: "¿Cómo doy seguimiento a mi pedido?",
    a: "Al enviar tu pedido por WhatsApp recibirás un número único (ej. ARC-260425-1234). Con ese número puedes consultar el estatus en cualquier momento.",
  },
  {
    q: "¿Puedo pedir un perfume que no esté en el catálogo?",
    a: "Sí. Si tienes una fragancia específica en mente, escríbenos por WhatsApp y la conseguimos para tu próximo pedido en 5-7 días hábiles.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-20 lg:py-32 bg-arc-onyx/30">
      <div className="container-arc max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 lg:mb-12"
        >
          <p className="text-[10px] sm:text-[11px] tracking-[0.3em] text-arc-gold uppercase mb-2 sm:mb-3">
            Preguntas frecuentes
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-arc-cream font-medium">
            Resolvemos dudas
          </h2>
        </motion.div>

        <div>
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="border-t border-arc-line last:border-b">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 sm:gap-6 py-4 sm:py-5 text-left cursor-pointer group"
                >
                  <h3 className="font-display text-sm sm:text-base md:text-lg text-arc-cream font-medium group-hover:text-arc-gold transition-colors">
                    {faq.q}
                  </h3>
                  <motion.div animate={{ rotate: isOpen ? 45 : 0 }} className="flex-shrink-0">
                    <Plus className="w-4 h-4 text-arc-muted group-hover:text-arc-gold transition-colors" />
                  </motion.div>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 pr-8 sm:pr-12 text-xs sm:text-sm text-arc-muted leading-relaxed">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
