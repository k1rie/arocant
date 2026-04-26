export type Gender = "hombre" | "mujer" | "unisex";
export type Concentration = "EDT" | "EDP" | "Parfum" | "Extrait";

export interface DecantSize {
  ml: number;
  price: number;
}

export interface Perfume {
  id: string;
  brand: string;
  name: string;
  concentration: Concentration;
  gender: Gender;
  description: string;
  notes: {
    top: string[];
    heart: string[];
    base: string[];
  };
  occasion: string[];
  longevity: number;
  sillage: number;
  sizes: DecantSize[];
  fullBottle: { ml: number; price: number };
  image: string;
  accent: string;
  featured?: boolean;
  bestSeller?: boolean;
}

export interface CartItem {
  perfumeId: string;
  ml: number;
  price: number;
  quantity: number;
}

export type PaymentMethod = "efectivo" | "transferencia";

export interface CheckoutData {
  fullName: string;
  phone: string;
  deliveryLocation: string;
  deliveryDate: string;
  deliveryTime: string;
  paymentMethod: PaymentMethod;
  notes?: string;
}
