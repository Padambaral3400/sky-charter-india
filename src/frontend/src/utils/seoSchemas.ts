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

export function createAggregateRatingSchema(
  ratingValue: number,
  reviewCount: number,
  bestRating: number,
  itemName: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "AggregateRating",
    ratingValue: String(ratingValue),
    reviewCount: String(reviewCount),
    bestRating: String(bestRating),
    worstRating: "1",
    itemReviewed: {
      "@type": "LocalBusiness",
      name: itemName,
      url: BUSINESS_BASE.url,
    },
  };
}

export function createReviewSchema(
  reviews: Array<{
    author: string;
    reviewBody: string;
    ratingValue: number;
    datePublished: string;
  }>,
  itemName: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: reviews.map((review, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Review",
        author: {
          "@type": "Person",
          name: review.author,
        },
        reviewBody: review.reviewBody,
        reviewRating: {
          "@type": "Rating",
          ratingValue: String(review.ratingValue),
          bestRating: "5",
        },
        datePublished: review.datePublished,
        itemReviewed: {
          "@type": "LocalBusiness",
          name: itemName,
          url: BUSINESS_BASE.url,
        },
      },
    })),
  };
}

/**
 * MedicalOrganization schema — extends LocalBusiness with medical service properties.
 * Use on Air Ambulance and Medical Air Transfer pages.
 */
export function createMedicalOrganizationSchema(options?: {
  pageUrl?: string;
  serviceName?: string;
  serviceDescription?: string;
}) {
  const pageUrl = options?.pageUrl ?? BUSINESS_BASE.url;
  const serviceName =
    options?.serviceName ?? "Air Ambulance & Medical Flight Services India";
  const serviceDescription =
    options?.serviceDescription ??
    "24/7 ICU-equipped air ambulance, helicopter ambulance, emergency patient transfer, organ transport and medical evacuation services coordinated through trusted operator partners across India.";

  return {
    "@context": "https://schema.org",
    "@type": ["MedicalOrganization", "LocalBusiness"],
    name: BUSINESS_BASE.name,
    url: pageUrl,
    telephone: BUSINESS_BASE.phone,
    email: BUSINESS_BASE.email,
    description: serviceDescription,
    logo: "https://skycharterindia.com/og-image.jpg",
    image: "https://skycharterindia.com/og-image.jpg",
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
    availableService: [
      {
        "@type": "MedicalTherapy",
        name: "ICU Air Ambulance",
        description:
          "ICU-equipped aircraft with ventilator, cardiac monitor and trained medical team for emergency inter-hospital transfers.",
      },
      {
        "@type": "MedicalTherapy",
        name: "Helicopter Air Ambulance",
        description:
          "Rapid helicopter ambulance for remote area evacuations, Kedarnath, and disaster zones.",
      },
      {
        "@type": "MedicalTherapy",
        name: "Organ Transport by Air",
        description:
          "Time-critical organ transport by dedicated air charter with full medical support.",
      },
      {
        "@type": "MedicalTherapy",
        name: "Neonatal Air Transfer",
        description:
          "Safe air transport for newborns and neonates with specialised incubator-equipped aircraft.",
      },
    ],
    hasMap: "https://maps.google.com/?q=Jodhpur+Rajasthan",
    openingHours: "Mo-Su 00:00-23:59",
    priceRange: "₹₹₹₹",
    medicalSpecialty: {
      "@type": "MedicalSpecialty",
      name: "Emergency Medicine",
    },
    serviceType: serviceName,
    sameAs: [
      "https://www.instagram.com/skychartervip",
      "https://www.facebook.com/skychartervip",
    ],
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

export function generateArticleSchema(
  post: {
    title: string;
    authorName: string;
    publishDate: string;
    updatedAt?: bigint;
    imageUrl: string;
    excerpt: string;
    slug: string;
  },
  siteUrl: string,
) {
  const url = `${siteUrl}/blog/${post.slug}`;
  const image = post.imageUrl.startsWith("http")
    ? post.imageUrl
    : `${siteUrl}${post.imageUrl}`;
  const dateModified = post.updatedAt
    ? new Date(Number(post.updatedAt) / 1_000_000).toISOString()
    : post.publishDate;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    author: {
      "@type": "Person",
      name: post.authorName || "Sky Charter India Editorial",
    },
    datePublished: post.publishDate,
    dateModified,
    image,
    description: post.excerpt,
    url,
    publisher: {
      "@type": "Organization",
      name: BUSINESS_BASE.name,
      url: BUSINESS_BASE.url,
      logo: {
        "@type": "ImageObject",
        url: `${BUSINESS_BASE.url}/og-image.jpg`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
  };
}

export function createCollectionPageSchema(
  name: string,
  description: string,
  url: string,
  itemList: Array<{ name: string; url: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    url,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: itemList.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        url: item.url,
      })),
    },
  };
}
