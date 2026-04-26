"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import {
  X,
  User,
  Phone,
  MapPin,
  Calendar,
  Clock,
  CreditCard,
  Banknote,
  MessageCircle,
  CheckCircle2,
  Copy,
} from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { getPerfumeById } from "@/lib/products";
import {
  formatPrice,
  generateOrderNumber,
  WHATSAPP_NUMBER,
  DELIVERY_LOCATIONS,
  DELIVERY_TIME_SLOTS,
} from "@/lib/utils";
import type { CheckoutData, PaymentMethod } from "@/lib/types";
import { Button } from "@/components/ui/Button";

export function CheckoutModal() {
  const {
    isCheckoutOpen,
    closeCheckout,
    items,
    subtotal,
    discount,
    discountPercent,
    total,
    clearCart,
  } = useCart();
  const [step, setStep] = useState<"form" | "success">("form");
  const [orderNumber, setOrderNumber] = useState("");
  const [copied, setCopied] = useState(false);

  const [data, setData] = useState<CheckoutData>({
    fullName: "",
    phone: "",
    deliveryLocation: "",
    deliveryDate: "",
    deliveryTime: "",
    paymentMethod: "efectivo",
    notes: "",
  });

  useEffect(() => {
    if (isCheckoutOpen) {
      setStep("form");
      setOrderNumber("");
    }
  }, [isCheckoutOpen]);

  const tomorrow = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split("T")[0];
  }, []);

  const isValid =
    data.fullName.trim().length > 2 &&
    data.phone.replace(/\D/g, "").length >= 10 &&
    data.deliveryLocation &&
    data.deliveryDate &&
    data.deliveryTime;

  const buildWhatsAppMessage = (orderNum: string) => {
    const lines: string[] = [];
    lines.push("*NUEVO PEDIDO - AROCANT*");
    lines.push(`Folio: ${orderNum}`);
    lines.push("");
    lines.push("*Cliente*");
    lines.push(data.fullName);
    lines.push(`Tel: ${data.phone}`);
    lines.push("");
    lines.push("*Productos*");
    items.forEach((item) => {
      const p = getPerfumeById(item.perfumeId);
      if (!p) return;
      lines.push(`- ${p.brand} ${p.name} (${p.concentration})`);
      lines.push(
        `  ${item.ml}ml x ${item.quantity} = ${formatPrice(
          item.price * item.quantity,
        )}`,
      );
    });
    lines.push("");
    lines.push(`Subtotal: ${formatPrice(subtotal)}`);
    if (discount > 0) {
      lines.push(`Descuento combo (-${Math.round(discountPercent * 100)}%): -${formatPrice(discount)}`);
    }
    lines.push(`*Total: ${formatPrice(total)}*`);
    lines.push("");
    lines.push("*Entrega*");
    lines.push(`Lugar: ${data.deliveryLocation}`);
    lines.push(`Fecha: ${data.deliveryDate}`);
    lines.push(`Horario: ${data.deliveryTime}`);
    lines.push("");
    lines.push("*Pago*");
    lines.push(
      data.paymentMethod === "efectivo"
        ? "Efectivo a la entrega"
        : "Transferencia bancaria (SPEI)",
    );
    if (data.notes?.trim()) {
      lines.push("");
      lines.push("*Notas*");
      lines.push(data.notes);
    }
    lines.push("");
    lines.push("_Pedido generado desde arocant.mx_");
    return lines.join("\n");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    const orderNum = generateOrderNumber();
    setOrderNumber(orderNum);
    const message = buildWhatsAppMessage(orderNum);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
    setStep("success");
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(orderNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClose = () => {
    if (step === "success") {
      clearCart();
    }
    closeCheckout();
  };

  return (
    <AnimatePresence>
      {isCheckoutOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-[90] bg-black/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
            className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center sm:p-4 md:p-6 pointer-events-none"
          >
            <div className="w-full max-w-3xl max-h-[95vh] sm:max-h-[90vh] overflow-hidden bg-arc-onyx border-t sm:border border-arc-gold/30 pointer-events-auto flex flex-col">
              <div className="flex items-center justify-between p-5 sm:p-6 border-b border-arc-line">
                <div>
                  <p className="text-[10px] tracking-[0.3em] text-arc-gold uppercase">
                    {step === "form" ? "Finaliza tu pedido" : "Pedido enviado"}
                  </p>
                  <h2 className="font-display text-2xl text-arc-cream">
                    {step === "form" ? "Datos de entrega" : "¡Listo!"}
                  </h2>
                </div>
                <button
                  onClick={handleClose}
                  className="p-2 text-arc-cream/70 hover:text-arc-gold transition-colors cursor-pointer"
                  aria-label="Cerrar"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto">
                {step === "form" ? (
                  <form onSubmit={handleSubmit} className="grid md:grid-cols-5 gap-0">
                    <div className="md:col-span-3 p-6 md:p-8 space-y-5">
                      <Input
                        icon={User}
                        label="Nombre completo"
                        value={data.fullName}
                        onChange={(v) => setData({ ...data, fullName: v })}
                        placeholder="Diego Guerrero"
                        required
                      />
                      <Input
                        icon={Phone}
                        label="Teléfono / WhatsApp"
                        value={data.phone}
                        onChange={(v) => setData({ ...data, phone: v })}
                        placeholder="961 113 7503"
                        type="tel"
                        required
                      />

                      <Select
                        icon={MapPin}
                        label="Centro comercial de entrega"
                        value={data.deliveryLocation}
                        onChange={(v) => setData({ ...data, deliveryLocation: v })}
                        options={DELIVERY_LOCATIONS}
                        required
                      />

                      <div className="grid grid-cols-2 gap-4">
                        <Input
                          icon={Calendar}
                          label="Fecha"
                          type="date"
                          value={data.deliveryDate}
                          onChange={(v) => setData({ ...data, deliveryDate: v })}
                          min={tomorrow}
                          required
                        />
                        <Select
                          icon={Clock}
                          label="Horario"
                          value={data.deliveryTime}
                          onChange={(v) => setData({ ...data, deliveryTime: v })}
                          options={DELIVERY_TIME_SLOTS}
                          required
                        />
                      </div>

                      <div>
                        <label className="text-[10px] tracking-[0.3em] text-arc-gold uppercase mb-3 block">
                          Método de pago
                        </label>
                        <div className="grid grid-cols-2 gap-3">
                          <PaymentOption
                            value="efectivo"
                            current={data.paymentMethod}
                            onSelect={(v) => setData({ ...data, paymentMethod: v })}
                            icon={Banknote}
                            label="Efectivo"
                            sub="A la entrega"
                          />
                          <PaymentOption
                            value="transferencia"
                            current={data.paymentMethod}
                            onSelect={(v) => setData({ ...data, paymentMethod: v })}
                            icon={CreditCard}
                            label="Transferencia"
                            sub="SPEI antes de entrega"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] tracking-[0.3em] text-arc-gold uppercase mb-2 block">
                          Notas (opcional)
                        </label>
                        <textarea
                          value={data.notes}
                          onChange={(e) =>
                            setData({ ...data, notes: e.target.value })
                          }
                          placeholder="Punto exacto, indicaciones especiales..."
                          rows={3}
                          className="w-full px-4 py-3 bg-arc-charcoal border border-arc-line text-arc-cream text-sm placeholder:text-arc-muted/60 focus:outline-none focus:border-arc-gold transition-colors resize-none"
                        />
                      </div>
                    </div>

                    <div className="md:col-span-2 bg-arc-charcoal/50 border-t md:border-t-0 md:border-l border-arc-line p-6 md:p-8">
                      <p className="text-[10px] tracking-[0.3em] text-arc-gold uppercase mb-4">
                        Resumen
                      </p>
                      <ul className="space-y-3 mb-6">
                        {items.map((item) => {
                          const p = getPerfumeById(item.perfumeId);
                          if (!p) return null;
                          return (
                            <li
                              key={`${item.perfumeId}-${item.ml}`}
                              className="flex items-start justify-between gap-3 text-sm"
                            >
                              <div className="flex-1 min-w-0">
                                <p className="text-arc-cream truncate">
                                  {p.brand} {p.name}
                                </p>
                                <p className="text-xs text-arc-muted">
                                  {item.ml}ml × {item.quantity}
                                </p>
                              </div>
                              <p className="text-arc-cream font-medium whitespace-nowrap">
                                {formatPrice(item.price * item.quantity)}
                              </p>
                            </li>
                          );
                        })}
                      </ul>

                      <div className="border-t border-arc-line pt-4 space-y-2">
                        <div className="flex justify-between text-sm text-arc-muted">
                          <span>Subtotal</span>
                          <span className="text-arc-cream">{formatPrice(subtotal)}</span>
                        </div>
                        {discount > 0 && (
                          <div className="flex justify-between text-sm">
                            <span className="text-arc-gold">
                              Combo −{Math.round(discountPercent * 100)}%
                            </span>
                            <span className="text-arc-gold">−{formatPrice(discount)}</span>
                          </div>
                        )}
                        <div className="flex justify-between text-sm text-arc-muted">
                          <span>Envío</span>
                          <span className="text-arc-gold">Gratis</span>
                        </div>
                        <div className="flex justify-between items-center pt-3 border-t border-arc-line">
                          <span className="text-xs tracking-[0.25em] uppercase text-arc-muted">
                            Total
                          </span>
                          <span className="font-display text-3xl text-arc-cream">
                            {formatPrice(total)}
                          </span>
                        </div>
                      </div>

                      <div className="mt-6">
                        <Button
                          type="submit"
                          fullWidth
                          size="lg"
                          disabled={!isValid}
                        >
                          <MessageCircle className="w-4 h-4" />
                          Enviar por WhatsApp
                        </Button>
                        <p className="text-[10px] text-arc-muted mt-3 text-center leading-relaxed">
                          Al enviar se abrirá WhatsApp con el resumen y un número
                          único de pedido para tu seguimiento.
                        </p>
                      </div>
                    </div>
                  </form>
                ) : (
                  <SuccessView
                    orderNumber={orderNumber}
                    copied={copied}
                    onCopy={handleCopy}
                    onClose={handleClose}
                  />
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function Input({
  label,
  icon: Icon,
  value,
  onChange,
  placeholder,
  type = "text",
  required,
  min,
}: {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
  min?: string;
}) {
  return (
    <div>
      <label className="flex items-center gap-2 text-[10px] tracking-[0.3em] text-arc-gold uppercase mb-2">
        <Icon className="w-3.5 h-3.5" />
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        min={min}
        className="w-full px-4 py-3 bg-arc-charcoal border border-arc-line text-arc-cream text-sm placeholder:text-arc-muted/60 focus:outline-none focus:border-arc-gold transition-colors"
      />
    </div>
  );
}

function Select({
  label,
  icon: Icon,
  value,
  onChange,
  options,
  required,
}: {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  required?: boolean;
}) {
  return (
    <div>
      <label className="flex items-center gap-2 text-[10px] tracking-[0.3em] text-arc-gold uppercase mb-2">
        <Icon className="w-3.5 h-3.5" />
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="w-full px-4 py-3 bg-arc-charcoal border border-arc-line text-arc-cream text-sm focus:outline-none focus:border-arc-gold transition-colors cursor-pointer"
      >
        <option value="">Selecciona una opción</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

function PaymentOption({
  value,
  current,
  onSelect,
  icon: Icon,
  label,
  sub,
}: {
  value: PaymentMethod;
  current: PaymentMethod;
  onSelect: (v: PaymentMethod) => void;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  sub: string;
}) {
  const active = current === value;
  return (
    <button
      type="button"
      onClick={() => onSelect(value)}
      className={`relative p-4 border text-left transition-all cursor-pointer ${
        active
          ? "border-arc-gold bg-arc-gold/10"
          : "border-arc-line hover:border-arc-gold/40"
      }`}
    >
      <Icon className={`w-5 h-5 mb-2 ${active ? "text-arc-gold" : "text-arc-cream/70"}`} />
      <p className={`text-sm font-medium ${active ? "text-arc-gold" : "text-arc-cream"}`}>
        {label}
      </p>
      <p className="text-[10px] text-arc-muted mt-0.5">{sub}</p>
    </button>
  );
}

function SuccessView({
  orderNumber,
  copied,
  onCopy,
  onClose,
}: {
  orderNumber: string;
  copied: boolean;
  onCopy: () => void;
  onClose: () => void;
}) {
  return (
    <div className="p-8 md:p-12 text-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", damping: 15, delay: 0.1 }}
        className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-arc-gold/10 border border-arc-gold/30 mb-6"
      >
        <CheckCircle2 className="w-10 h-10 text-arc-gold" />
      </motion.div>

      <h3 className="font-display text-4xl text-arc-cream mb-3">
        Pedido enviado
      </h3>
      <p className="text-arc-muted max-w-md mx-auto mb-8">
        Te contactaremos por WhatsApp en los próximos minutos para confirmar
        el punto exacto de entrega y los detalles finales.
      </p>

      <div className="inline-block border-gold-gradient p-6 mb-8">
        <p className="text-[10px] tracking-[0.3em] text-arc-gold uppercase mb-2">
          Tu número de pedido
        </p>
        <div className="flex items-center justify-center gap-3">
          <span className="font-display text-3xl md:text-4xl text-gold-gradient tracking-wider">
            {orderNumber}
          </span>
          <button
            onClick={onCopy}
            className="p-2 text-arc-cream/70 hover:text-arc-gold transition-colors cursor-pointer"
            aria-label="Copiar número de pedido"
          >
            {copied ? (
              <CheckCircle2 className="w-5 h-5 text-arc-gold" />
            ) : (
              <Copy className="w-5 h-5" />
            )}
          </button>
        </div>
        <p className="text-xs text-arc-muted mt-3">
          Guarda este número para dar seguimiento
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Button onClick={onClose} variant="outline">
          Continuar comprando
        </Button>
      </div>
    </div>
  );
}
