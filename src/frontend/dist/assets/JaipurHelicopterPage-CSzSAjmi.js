import { j as jsxRuntimeExports, S as SeoHead, m as motion, M as MessageCircle, P as PageBreadcrumb, h as Clock, L as Link, H as createFaqSchema, i as createBreadcrumbSchema, g as getWhatsAppUrl, r as reactExports } from "./index-BEKz0ZSZ.js";
import { I as InquiryForm } from "./InquiryForm-D6FWn2wP.js";
import { T as TestimonialsSection } from "./TestimonialsSection-B0abrClr.js";
import { M as MapPin } from "./map-pin-BmpIeaax.js";
import { S as Star } from "./star-eeCR1SlF.js";
import { S as Shield } from "./shield-DdY48pRD.js";
import { C as CircleCheckBig } from "./circle-check-big-D-LRnTs9.js";
import { C as ChevronDown } from "./chevron-down-D2dwErZ1.js";
const WHATSAPP_URL = getWhatsAppUrl(
  "Hello, I'm interested in a Jaipur helicopter ride through Sky Charter India."
);
const SERVICES = [
  {
    icon: "🏯",
    title: "Amber Fort Flyover",
    description: "Spectacular aerial views of the historic Amber Fort and Maota Lake — the ochre ramparts rising against the Aravalli hills create a breathtaking sight from above."
  },
  {
    icon: "🌸",
    title: "Pink City Circuit",
    description: "Fly over Hawa Mahal, City Palace, Jantar Mantar and Jaipur's iconic landmarks — witness the terracotta-pink cityscape from a stunning aerial vantage point."
  },
  {
    icon: "💼",
    title: "Corporate VIP Transfer",
    description: "Executive helicopter transfers to and from Jaipur for business travellers — skip road traffic and arrive with maximum efficiency and style."
  }
];
const FAQS = [
  {
    q: "What landmarks can I see on a Jaipur helicopter ride?",
    a: "Amber Fort, Hawa Mahal, City Palace, Nahargarh Fort, Jal Mahal and the Pink City skyline — Jaipur's magnificent architectural heritage is even more striking from the air."
  },
  {
    q: "Are helicopter rides available year-round in Jaipur?",
    a: "Subject to weather conditions and operator availability. Best season is October to March for clear skies and comfortable flying conditions over Rajasthan."
  },
  {
    q: "Can I book a helicopter for a corporate visit to Jaipur?",
    a: "Yes, executive helicopter transfers from Delhi, Mumbai and other major cities to Jaipur are available through our trusted operator network."
  },
  {
    q: "How far in advance should I book a Jaipur helicopter ride?",
    a: "We recommend enquiring at least 3–5 days in advance for best availability through our operator network. Submit your inquiry and our team will respond within 15 minutes."
  }
];
const TRUST_INDICATORS = [
  {
    icon: Star,
    label: "Premium Aerial Experiences",
    desc: "Curated luxury aviation experiences"
  },
  {
    icon: Shield,
    label: "Verified Operator Network",
    desc: "DGCA-compliant certified operators"
  },
  {
    icon: Clock,
    label: "24/7 Concierge Support",
    desc: "Round-the-clock booking assistance"
  },
  {
    icon: CircleCheckBig,
    label: "No Hidden Charges",
    desc: "Inquiry-based transparent process"
  }
];
const RELATED = [
  { label: "Jodhpur Helicopter Booking", href: "/jodhpur-helicopter-booking" },
  { label: "Udaipur Luxury Charter", href: "/udaipur-luxury-charter" },
  {
    label: "Rajasthan Helicopter Tourism",
    href: "/rajasthan-helicopter-tourism"
  },
  { label: "Wedding Helicopter", href: "/wedding-helicopter-rajasthan" }
];
const faqSchema = createFaqSchema(
  FAQS.map((f) => ({ question: f.q, answer: f.a }))
);
const breadcrumbSchema = createBreadcrumbSchema([
  { name: "Home", url: "https://skycharterindia.com/" },
  {
    name: "Jaipur Helicopter Ride",
    url: "https://skycharterindia.com/jaipur-helicopter-ride"
  }
]);
function FaqItem({ q, a, index }) {
  const [open, setOpen] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 12 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { duration: 0.4, delay: index * 0.07 },
      className: "glass-card overflow-hidden",
      "data-ocid": `jaipur.faq.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setOpen((v) => !v),
            className: "w-full flex items-center justify-between px-6 py-5 text-left transition-smooth hover:bg-white/5",
            "aria-expanded": open,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-white text-base font-semibold pr-4", children: q }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                ChevronDown,
                {
                  className: `w-5 h-5 text-[#D4AF37] shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`
                }
              )
            ]
          }
        ),
        open && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 pb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-white/65 text-sm leading-relaxed", children: a }) })
      ]
    }
  );
}
function JaipurHelicopterPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "min-h-screen bg-[#070707]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SeoHead,
      {
        title: "Jaipur Helicopter Ride | Pink City Aerial Tour | Sky Charter India",
        description: "Book helicopter rides over Jaipur's Hawa Mahal, Amber Fort, City Palace and Pink City skyline. Luxury aerial experiences in Rajasthan's capital.",
        keywords: "Jaipur helicopter ride, Pink City aerial tour, Amber Fort helicopter",
        canonicalUrl: "https://skycharterindia.com/jaipur-helicopter-ride",
        schema: [faqSchema, breadcrumbSchema]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative min-h-[75vh] flex items-center justify-center overflow-hidden",
        "data-ocid": "jaipur.hero_section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 bg-cover bg-center",
              role: "img",
              "aria-label": "Helicopter ride over pink city Jaipur Hawa Mahal aerial view",
              style: {
                backgroundImage: "url('https://images.unsplash.com/photo-1599661046289-e31897846e41?w=1920')"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-[#070707]/60 via-[#070707]/40 to-[#070707]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-[#070707]/70 via-transparent to-[#070707]/40" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 max-w-5xl mx-auto px-6 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: -10 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.5 },
                className: "inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3.5 h-3.5 text-[#D4AF37]" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-ui text-xs text-[#D4AF37] uppercase tracking-widest", children: "Jaipur, Rajasthan" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.h1,
              {
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.6, delay: 0.1 },
                className: "font-display text-4xl md:text-6xl font-bold text-white leading-tight mb-4",
                children: [
                  "Jaipur ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gold-gradient-text", children: "Helicopter Ride" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.p,
              {
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.6, delay: 0.2 },
                className: "font-ui text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed",
                children: "Pink City From the Sky — aerial views over Amber Fort, Hawa Mahal, and the Pink City skyline. Luxury helicopter experiences coordinated through Sky Charter India's trusted operator network."
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.6, delay: 0.3 },
                className: "flex flex-col sm:flex-row gap-4 justify-center",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      "data-ocid": "jaipur.hero_cta_primary",
                      className: "btn-gold px-8 py-4 rounded-xl font-ui font-bold text-sm uppercase tracking-widest inline-flex items-center justify-center gap-2",
                      onClick: () => {
                        var _a;
                        return (_a = document.getElementById("inquiry")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
                      },
                      children: "Get Instant Quote"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "a",
                    {
                      href: WHATSAPP_URL,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      "data-ocid": "jaipur.hero_whatsapp",
                      className: "btn-gold-outline px-8 py-4 rounded-xl font-ui font-bold text-sm uppercase tracking-widest inline-flex items-center justify-center gap-2",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4" }),
                        "WhatsApp Now"
                      ]
                    }
                  )
                ]
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageBreadcrumb,
      {
        items: [
          { label: "Helicopter Booking", href: "/helicopters" },
          { label: "Jaipur Helicopter Ride" }
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 px-6", "data-ocid": "jaipur.services_section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          className: "text-center mb-16",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3", children: "Aerial Experiences" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl font-bold text-white", children: "Jaipur Helicopter Services" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "mt-4 h-px w-24 mx-auto",
                style: {
                  background: "linear-gradient(90deg, transparent, #D4AF37, transparent)"
                }
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-6", children: SERVICES.map((svc, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.5, delay: i * 0.1 },
          className: "glass-card p-7 hover:border-[#D4AF37]/30 transition-smooth",
          "data-ocid": `jaipur.service.item.${i + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl mb-4", children: svc.icon }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-white text-lg font-semibold mb-2", children: svc.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-white/60 text-sm leading-relaxed", children: svc.description })
          ]
        },
        svc.title
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        id: "inquiry",
        className: "py-24 px-6 bg-[#111111]",
        "data-ocid": "jaipur.inquiry_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              className: "text-center mb-12",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3", children: "Book Your Flight" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl font-bold text-white mb-4", children: "Book Your Jaipur Helicopter Experience" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-white/60 text-sm", children: "Inquiry-based service. Our concierge responds within 15 minutes." })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card p-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(InquiryForm, {}) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 px-6", "data-ocid": "jaipur.faq_section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          className: "text-center mb-12",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3", children: "Common Questions" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl font-bold text-white", children: "Jaipur Helicopter FAQ" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: FAQS.map((faq, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(FaqItem, { q: faq.q, a: faq.a, index: i }, faq.q)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-20 px-6 bg-[#111111]",
        "data-ocid": "jaipur.trust_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              className: "text-center mb-12",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3", children: "Why Sky Charter India" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl font-bold text-white", children: "Premium Aviation Promise" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5", children: TRUST_INDICATORS.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.45, delay: i * 0.1 },
              className: "glass-card p-6 text-center",
              "data-ocid": `jaipur.trust.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl gold-gradient-bg flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(t.icon, { className: "w-5 h-5 text-[#070707]" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-ui text-white font-semibold text-sm mb-1", children: t.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-white/50 text-xs leading-relaxed", children: t.desc })
              ]
            },
            t.label
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 px-6", "data-ocid": "jaipur.whatsapp_cta_section", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-3xl mx-auto text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, scale: 0.97 },
        whileInView: { opacity: 1, scale: 1 },
        viewport: { once: true },
        className: "glass-card p-10 border-[#D4AF37]/20",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl mb-4", children: "🏯" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display text-2xl md:text-3xl font-bold text-white mb-3", children: [
            "Experience the",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gold-gradient-text", children: "Pink City from Above" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-white/60 text-sm mb-6", children: "Connect with our aviation concierge for immediate assistance and availability." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: WHATSAPP_URL,
              target: "_blank",
              rel: "noopener noreferrer",
              "data-ocid": "jaipur.whatsapp_cta",
              className: "btn-gold px-10 py-4 rounded-xl font-ui font-bold text-sm uppercase tracking-widest inline-flex items-center gap-3",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-5 h-5" }),
                "WhatsApp Now"
              ]
            }
          )
        ]
      }
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-16 px-6 bg-[#111111]",
        "data-ocid": "jaipur.related_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-6 text-center", children: "Explore More" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-3 justify-center", children: RELATED.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: r.href,
              "data-ocid": `jaipur.related.item.${i + 1}`,
              className: "px-5 py-2.5 rounded-full glass-card text-white/70 text-sm font-ui hover:text-[#D4AF37] hover:border-[#D4AF37]/30 transition-smooth",
              children: r.label
            },
            r.href
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TestimonialsSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-10 px-6", "data-ocid": "jaipur.disclaimer_section", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-3xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-ui text-white/30 text-xs leading-relaxed text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-white/40", children: "Aviation Disclaimer:" }),
      " Sky Charter India works with independent operator partners across India. Aircraft availability, routing, scheduling, and pricing are subject to operator confirmation and operational approvals. Sky Charter India is a marketplace platform and is not an aircraft operator or airline."
    ] }) }) })
  ] });
}
export {
  JaipurHelicopterPage as default
};
