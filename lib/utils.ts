export function formatPrice(amount: number): string {
  const formatted = new Intl.NumberFormat("es-MX", {
    minimumFractionDigits: 0,
  }).format(amount);
  return `$${formatted} MXN`;
}

export function generateOrderNumber(): string {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  const random = Math.floor(1000 + Math.random() * 9000);
  return `ARC-${yy}${mm}${dd}-${random}`;
}

export const WHATSAPP_NUMBER = "529611137503";

export const DELIVERY_LOCATIONS = [
  "Plaza Crystal",
  "Galerías Boulevard",
  "Plaza Las Américas",
  "Plaza Bonampak",
  "Ámbar Mall",
  "Plaza Cristal",
  "Plaza Real del Sur",
  "Plaza Maktumatzá",
  "Walmart Belisario Domínguez",
  "Walmart Las Torres",
  "Soriana Plaza del Sol",
  "Sam's Club Tuxtla",
];

export const DELIVERY_TIME_SLOTS = [
  "10:00 - 12:00",
  "12:00 - 14:00",
  "14:00 - 16:00",
  "16:00 - 18:00",
  "18:00 - 20:00",
];
