const BUSINESS_BASE = {
  name: "Sky Charter India",
  url: "https://skycharterindia.com",
  phone: "+918000978809",
  email: "skychartervip@gmail.com",
  city: "Jodhpur",
  state: "Rajasthan",
  country: "IN",
};

export function createLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: BUSINESS_BASE.name,
    url: BUSINESS_BASE.url,
    telephone: BUSINESS_BASE.phone,
    email: BUSINESS_BASE.email,
    description:
      "India's Premium Private Jet & Helicopter Booking Marketplace. Luxury aviation concierge coordination through trusted operator partners.",
    image: "/og-image.jpg",
    address: {
      "@type": "PostalAddress",
      addressLocality: BUSINESS_BASE.city,
      addressRegion: BUSINESS_BASE.state,
      addressCountry: BUSINESS_BASE.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 26.2389,
      longitude: 73.0243,
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    priceRange: "₹₹₹₹",
    openingHours: "Mo-Su 00:00-23:59",
    sameAs: [
      "https://www.instagram.com/skychartervip",
      "https://www.facebook.com/skychartervip",
    ],
  };
}

export function createServiceSchema(
  serviceName: string,
  description: string,
  areaServed: string[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: serviceName,
    description,
    provider: {
      "@type": "LocalBusiness",
      name: BUSINESS_BASE.name,
      url: BUSINESS_BASE.url,
      telephone: BUSINESS_BASE.phone,
    },
    areaServed: areaServed.map((area) => ({
      "@type": "Place",
      name: area,
    })),
    serviceType: "Aviation Charter Service",
  };
}

export function createFaqSchema(
  faqs: Array<{ question: string; answer: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  };
}

export function createBreadcrumbSchema(
  items: Array<{ name: string; url: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(({ name, url }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: url,
    })),
  };
}
