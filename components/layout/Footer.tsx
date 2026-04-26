"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { LogoFull } from "@/components/ui/Logo";
import { WHATSAPP_NUMBER } from "@/lib/utils";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative pt-20 pb-8 border-t border-arc-line">
      <div className="container-arc">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <LogoFull />
            <p className="mt-5 text-sm text-arc-muted leading-relaxed max-w-xs">
              Decants premium en Tuxtla Gutiérrez. Fragancias originales, en la
              cantidad que necesitas.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <p className="text-[10px] tracking-[0.25em] text-arc-muted uppercase mb-4">
              Navegar
            </p>
            <ul className="space-y-2.5">
              {[
                ["Catálogo", "#catalogo"],
                ["Nosotros", "#nosotros"],
                ["Cómo funciona", "#como-funciona"],
                ["FAQ", "#faq"],
              ].map(([label, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-sm text-arc-cream/80 hover:text-arc-gold transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <p className="text-[10px] tracking-[0.25em] text-arc-muted uppercase mb-4">
              Contacto
            </p>
            <ul className="space-y-2.5 text-sm text-arc-cream/80">
              <li>Tuxtla Gutiérrez, Chiapas</li>
              <li>Lun – Sáb · 10:00 — 20:00</li>
              <li>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-arc-gold transition-colors"
                >
                  +52 961 113 7503
                </a>
              </li>
            </ul>
            <div className="mt-5 flex gap-2">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-arc-line flex items-center justify-center text-arc-muted hover:text-arc-gold hover:border-arc-gold transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-arc-line flex items-center justify-center text-arc-muted hover:text-arc-gold hover:border-arc-gold transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </div>

        <div className="pt-6 border-t border-arc-line flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <p className="text-xs text-arc-muted">
            © {year} Arocant — Tuxtla Gutiérrez
          </p>
          <p className="text-[10px] text-arc-muted tracking-[0.2em] uppercase">
            El lujo se mide en gotas
          </p>
        </div>
      </div>
    </footer>
  );
}
