import { j as jsxRuntimeExports, K as Helmet } from "./index-BEKz0ZSZ.js";
import { S as Star } from "./star-eeCR1SlF.js";
const TESTIMONIALS = [
  {
    name: "Arjun Mehta",
    location: "New Delhi",
    rating: 5,
    review: "Sky Charter India arranged our private jet seamlessly. Professional, prompt, and truly luxury service."
  },
  {
    name: "Priya Sharma",
    location: "Mumbai",
    rating: 5,
    review: "The wedding helicopter for our baraat was magical. Every detail was perfectly coordinated."
  },
  {
    name: "Vikram Singh",
    location: "Jodhpur",
    rating: 5,
    review: "Booked a helicopter tour over Rajasthan — breathtaking views, world-class experience."
  },
  {
    name: "Ananya Kapoor",
    location: "Jaipur",
    rating: 4,
    review: "Air ambulance coordination was handled with extreme care and speed during our emergency."
  },
  {
    name: "Rohit Agarwal",
    location: "Ahmedabad",
    rating: 5,
    review: "Luxury tourism package to Jaisalmer was beyond expectations. Highly recommended."
  },
  {
    name: "Sunita Reddy",
    location: "Hyderabad",
    rating: 5,
    review: "VIP concierge service made our travel completely effortless. A truly premium experience."
  }
];
function StarRating({ rating }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "flex items-center gap-0.5",
      "aria-label": `${rating} out of 5 stars`,
      children: ["s1", "s2", "s3", "s4", "s5"].map((key, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        Star,
        {
          className: `w-4 h-4 ${i < rating ? "text-luxury-gold fill-luxury-gold" : "text-white/20"}`
        },
        key
      ))
    }
  );
}
function TestimonialsSection({
  backgroundColor = "#070707"
} = {}) {
  const aggregateRatingSchema = {
    "@context": "https://schema.org",
    "@type": "AggregateRating",
    ratingValue: "4.8",
    reviewCount: "6",
    bestRating: "5",
    worstRating: "1",
    itemReviewed: {
      "@type": "LocalBusiness",
      name: "Sky Charter India",
      url: "https://skycharterindia.com"
    }
  };
  const reviewSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: TESTIMONIALS.map((t, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Review",
        author: {
          "@type": "Person",
          name: t.name
        },
        reviewBody: t.review,
        reviewRating: {
          "@type": "Rating",
          ratingValue: String(t.rating),
          bestRating: "5"
        },
        datePublished: "2024-06-01",
        itemReviewed: {
          "@type": "LocalBusiness",
          name: "Sky Charter India",
          url: "https://skycharterindia.com"
        }
      }
    }))
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      "data-ocid": "testimonials.section",
      className: "py-20 md:py-28",
      style: { backgroundColor },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Helmet, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("script", { type: "application/ld+json", children: JSON.stringify(aggregateRatingSchema) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("script", { type: "application/ld+json", children: JSON.stringify(reviewSchema) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-14", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl font-bold gold-gradient-text mb-4", children: "What Our Clients Say" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/50 text-sm font-ui max-w-lg mx-auto", children: "Trusted by discerning travelers across India for luxury aviation experiences." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6", children: TESTIMONIALS.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": `testimonials.item.${i + 1}`,
              className: "glass-card p-6 flex flex-col gap-4 transition-all duration-300 hover:border-luxury-gold/30",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(StarRating, { rating: t.rating }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-white/80 text-sm font-ui leading-relaxed flex-1", children: [
                  "“",
                  t.review,
                  "”"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 pt-2 border-t border-white/5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full gold-gradient-bg flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-jet-black font-ui font-bold text-xs", children: t.name.split(" ").map((n) => n[0]).join("") }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white text-sm font-ui font-semibold", children: t.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/40 text-xs font-ui", children: t.location })
                  ] })
                ] })
              ]
            },
            `${t.name}-${i}`
          )) })
        ] })
      ]
    }
  );
}
export {
  TestimonialsSection as T
};
