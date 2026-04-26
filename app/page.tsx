import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Catalog } from "@/components/sections/Catalog";
import { Featured } from "@/components/sections/Featured";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { FAQ } from "@/components/sections/FAQ";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { CheckoutModal } from "@/components/checkout/CheckoutModal";
import { LocalBusinessSchema, ProductsSchema } from "@/components/ui/Schema";
import { IntroAnimation } from "@/components/ui/IntroAnimation";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { MobileCTA } from "@/components/ui/MobileCTA";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-arc-black text-arc-cream">
      <LocalBusinessSchema />
      <ProductsSchema />
      <IntroAnimation />
      <ScrollProgress />
      <Navbar />
      <Hero />
      <About />
      <Catalog />
      <Featured />
      <HowItWorks />
      <FAQ />
      <Footer />
      <CartDrawer />
      <CheckoutModal />
      <MobileCTA />
    </main>
  );
}
