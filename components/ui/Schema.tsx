import { perfumes } from "@/lib/products";

export function LocalBusinessSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://arocant.mx/#business",
    name: "Arocant",
    description:
      "Decants premium de fragancias originales en Tuxtla Gutiérrez, Chiapas.",
    url: "https://arocant.mx",
    telephone: "+52-961-113-7503",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Tuxtla Gutiérrez",
      addressRegion: "Chiapas",
      addressCountry: "MX",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 16.7569,
      longitude: -93.1292,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "10:00",
        closes: "20:00",
      },
    ],
    areaServed: {
      "@type": "City",
      name: "Tuxtla Gutiérrez",
    },
    sameAs: ["https://wa.me/529611137503"],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function ProductsSchema() {
  const data = {
    "@context": "https://schema.org",
    "@graph": perfumes.map((p) => ({
      "@type": "Product",
      "@id": `https://arocant.mx/#${p.id}`,
      name: `${p.brand} ${p.name} ${p.concentration} — Decant Arocant`,
      brand: { "@type": "Brand", name: p.brand },
      category: "Beauty/Fragrances",
      description: p.description,
      offers: p.sizes.map((s) => ({
        "@type": "Offer",
        priceCurrency: "MXN",
        price: s.price,
        availability: "https://schema.org/InStock",
        seller: { "@type": "Organization", name: "Arocant" },
        itemCondition: "https://schema.org/NewCondition",
        name: `Decant ${s.ml}ml`,
      })),
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
