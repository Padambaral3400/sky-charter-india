import { j as jsxRuntimeExports, S as SeoHead, m as motion, M as MessageCircle, P as PageBreadcrumb, h as Clock, L as Link, H as createFaqSchema, i as createBreadcrumbSchema, J as createServiceSchema, I as getCityWhatsAppUrl, r as reactExports } from "./index-BEKz0ZSZ.js";
import { I as InquiryForm } from "./InquiryForm-D6FWn2wP.js";
import { T as TestimonialsSection } from "./TestimonialsSection-B0abrClr.js";
import { M as MapPin } from "./map-pin-BmpIeaax.js";
import { S as Shield } from "./shield-DdY48pRD.js";
import { C as CircleCheckBig } from "./circle-check-big-D-LRnTs9.js";
import { C as ChevronDown } from "./chevron-down-D2dwErZ1.js";
import "./star-eeCR1SlF.js";
const WHATSAPP_URL = getCityWhatsAppUrl("rajasthan");
const SERVICES = [
  {
    icon: "🔺",
    title: "Golden Triangle Air Tour",
    description: "Helicopter circuit covering Delhi, Jaipur, and Agra's iconic landmarks. Witness the Taj Mahal, Amber Fort, and India Gate from breathtaking altitude."
  },
  {
    icon: "🏜️",
    title: "Desert Safari Circuit",
    description: "Multi-day aerial tour connecting Jodhpur, Jaisalmer, Bikaner and Barmer. Experience the golden Thar Desert landscape from the sky in royal fashion."
  },
  {
    icon: "🏰",
    title: "Royal Palace Circuit",
    description: "Fly over Udaipur's City Palace, Chittorgarh Fort, Kumbhalgarh, and Ranakpur temples — the crown jewels of Rajasthani heritage from above."
  }
];
const HIGHLIGHTS = [
  {
    name: "Mehrangarh Fort, Jodhpur",
    desc: "India's largest hilltop fort dominating the Blue City skyline"
  },
  {
    name: "Jaisalmer Golden Fort",
    desc: "The living sandstone citadel rising from the Thar Desert"
  },
  {
    name: "Udaipur City Palace",
    desc: "Majestic lakeside palace complex stretching along Lake Pichola"
  },
  {
    name: "Amber Fort, Jaipur",
    desc: "Rajput-era hilltop fortress with mirror-embedded Sheesh Mahal"
  }
];
const FAQS = [
  {
    q: "What cities can I visit by helicopter in Rajasthan?",
    a: "Jodhpur, Jaisalmer, Jaipur, Udaipur, Bikaner, Pushkar, and other locations across Rajasthan."
  },
  {
    q: "Can I book a multi-day Rajasthan helicopter tour?",
    a: "Yes, customised multi-day helicopter tours across Rajasthan can be coordinated through our trusted operator network."
  },
  {
    q: "What is the best season for a Rajasthan helicopter tour?",
    a: "October to March offers ideal flying conditions with clear skies and comfortable temperatures."
  },
  {
    q: "Are group helicopter tours available in Rajasthan?",
    a: "Yes, group tours and circuits can be coordinated for families, corporate groups and travel companies."
  }
];
const TRUST = [
  {
    icon: Shield,
    label: "Rajasthan Aviation Specialist",
    desc: "Deep expertise in Rajasthan routes and operators"
  },
  {
    icon: MapPin,
    label: "Multi-City Coordination",
    desc: "Seamless connections across all major Rajasthan cities"
  },
  {
    icon: CircleCheckBig,
    label: "Trusted Operator Network",
    desc: "DGCA-certified partners across the region"
  },
  {
    icon: Clock,
    label: "24/7 Concierge",
    desc: "Round-the-clock booking coordination"
  }
];
const RELATED = [
  { label: "Jodhpur Helicopter Booking", href: "/jodhpur-helicopter-booking" },
  { label: "Jaisalmer Helicopter Tour", href: "/jaisalmer-helicopter-tour" },
  { label: "Jaipur Helicopter Ride", href: "/jaipur-helicopter-ride" },
  { label: "Udaipur Luxury Charter", href: "/udaipur-luxury-charter" }
];
const faqSchemaData = FAQS.map((f) => ({ question: f.q, answer: f.a }));
const schemas = [
  createFaqSchema(faqSchemaData),
  createBreadcrumbSchema([
    { name: "Home", url: "https://skycharterindia.com" },
    {
      name: "Rajasthan Helicopter Tourism",
      url: "https://skycharterindia.com/rajasthan-helicopter-tourism"
    }
  ]),
  createServiceSchema(
    "Rajasthan Helicopter Tourism",
    "Luxury helicopter tours and aerial experiences across Rajasthan — Jodhpur, Jaisalmer, Jaipur, Udaipur and beyond.",
    ["Jodhpur", "Jaisalmer", "Jaipur", "Udaipur", "Bikaner", "Rajasthan"]
  )
];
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
      "data-ocid": `rajasthan_heli.faq.item.${index + 1}`,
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
function RajasthanHelicopterPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "min-h-screen bg-[#070707]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SeoHead,
      {
        title: "Rajasthan Helicopter Tourism | Aerial Safari India | Sky Charter India",
        description: "Explore Rajasthan from the air. Helicopter tours over Jodhpur, Jaisalmer, Jaipur, Udaipur, Pushkar and Ranthambore. Book your Rajasthan aerial experience.",
        keywords: "Rajasthan helicopter tourism, Rajasthan aerial tour, helicopter safari India",
        canonicalUrl: "https://skycharterindia.com/rajasthan-helicopter-tourism",
        schema: schemas
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative min-h-[78vh] flex items-center justify-center overflow-hidden",
        "data-ocid": "rajasthan_heli.hero_section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 bg-cover bg-center",
              role: "img",
              "aria-label": "Sky Charter India Rajasthan Helicopter Tourism — aerial tours over Jodhpur, Jaisalmer, Udaipur forts and desert palaces",
              style: {
                backgroundImage: "url('https://images.unsplash.com/photo-1476362555312-ab9e108a0b7e?w=1920')"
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
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-ui text-xs text-[#D4AF37] uppercase tracking-widest", children: "Rajasthan, India" })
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
                  "Rajasthan",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gold-gradient-text", children: "Helicopter Tourism" })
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
                children: "The Land of Kings, From Above. Aerial tours over Jodhpur, Jaisalmer, Jaipur and Udaipur — coordinated through our trusted operator network."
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
                      "data-ocid": "rajasthan_heli.hero_cta_primary",
                      className: "btn-gold px-8 py-4 rounded-xl font-ui font-bold text-sm uppercase tracking-widest inline-flex items-center justify-center gap-2",
                      onClick: () => {
                        var _a;
                        return (_a = document.getElementById("inquiry")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
                      },
                      children: "Plan Your Tour"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "a",
                    {
                      href: WHATSAPP_URL,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      "data-ocid": "rajasthan_heli.hero_whatsapp",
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
          { label: "Rajasthan Helicopter Tourism" }
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-24 px-6",
        "data-ocid": "rajasthan_heli.services_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              className: "text-center mb-16",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3", children: "Curated Experiences" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl font-bold text-white", children: "Rajasthan Helicopter Circuits" }),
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
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: SERVICES.map((svc, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 24 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.5, delay: i * 0.1 },
              className: "glass-card p-6 hover:border-[#D4AF37]/30 transition-smooth",
              "data-ocid": `rajasthan_heli.service.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-3xl mb-4", children: svc.icon }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-white text-lg font-semibold mb-2", children: svc.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-white/60 text-sm leading-relaxed", children: svc.description })
              ]
            },
            svc.title
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-20 px-6 bg-[#111111]",
        "data-ocid": "rajasthan_heli.highlights_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              className: "text-center mb-12",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3", children: "Aerial Highlights" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl font-bold text-white", children: "Iconic Rajasthan Landmarks from the Air" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-5", children: HIGHLIGHTS.map((h, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, x: i % 2 === 0 ? -20 : 20 },
              whileInView: { opacity: 1, x: 0 },
              viewport: { once: true },
              transition: { duration: 0.5, delay: i * 0.1 },
              className: "flex items-start gap-4 glass-card p-5",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full gold-gradient-bg flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 text-[#070707]" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-white font-semibold mb-1", children: h.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-white/55 text-sm", children: h.desc })
                ] })
              ]
            },
            h.name
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        id: "inquiry",
        className: "py-24 px-6",
        "data-ocid": "rajasthan_heli.inquiry_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              className: "text-center mb-12",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3", children: "Start Planning" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl font-bold text-white mb-4", children: "Plan Your Rajasthan Helicopter Tour" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-white/60 text-sm", children: "Inquiry-based service. Our concierge responds within 15 minutes." })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InquiryForm, { defaultFrom: "Jodhpur" })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-20 px-6 bg-[#111111]",
        "data-ocid": "rajasthan_heli.faq_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              className: "text-center mb-12",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3", children: "Common Questions" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl font-bold text-white", children: "Rajasthan Helicopter Tour FAQs" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: FAQS.map((faq, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(FaqItem, { q: faq.q, a: faq.a, index: i }, faq.q)) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 px-6", "data-ocid": "rajasthan_heli.trust_section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          className: "text-center mb-12",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3", children: "Why Choose Us" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl font-bold text-white", children: "The Sky Charter India Promise" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5", children: TRUST.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.45, delay: i * 0.1 },
          className: "glass-card p-6 text-center",
          "data-ocid": `rajasthan_heli.trust.item.${i + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl gold-gradient-bg flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(t.icon, { className: "w-5 h-5 text-[#070707]" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-ui text-white font-semibold text-sm mb-1", children: t.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-white/50 text-xs leading-relaxed", children: t.desc })
          ]
        },
        t.label
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-20 px-6 bg-[#111111]",
        "data-ocid": "rajasthan_heli.whatsapp_cta_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-3xl mx-auto text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, scale: 0.95 },
            whileInView: { opacity: 1, scale: 1 },
            viewport: { once: true },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-10 border border-[#D4AF37]/20", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl mb-4", children: "📱" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl md:text-3xl font-bold text-white mb-3", children: "Ready to Fly Over Rajasthan?" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-white/60 text-sm mb-8", children: "Connect with our aviation concierge instantly via WhatsApp for route recommendations and availability." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "a",
                {
                  href: WHATSAPP_URL,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  "data-ocid": "rajasthan_heli.whatsapp_cta_button",
                  className: "btn-gold px-10 py-4 rounded-xl font-ui font-bold text-sm uppercase tracking-widest inline-flex items-center gap-3",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-5 h-5" }),
                    "WhatsApp Our Concierge"
                  ]
                }
              )
            ] })
          }
        ) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TestimonialsSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-20 px-6",
        "data-ocid": "rajasthan_heli.related_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              className: "text-center mb-10",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3", children: "Explore More" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-white", children: "Related Services" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-4 justify-center", children: RELATED.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 10 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { delay: i * 0.08 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Link,
                {
                  to: r.href,
                  "data-ocid": `rajasthan_heli.related.item.${i + 1}`,
                  className: "inline-block glass-card px-6 py-3 text-sm font-ui text-[#D4AF37] border border-[#D4AF37]/20 hover:border-[#D4AF37]/50 transition-smooth rounded-lg",
                  children: [
                    r.label,
                    " →"
                  ]
                }
              )
            },
            r.href
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-10 px-6 bg-[#111111]",
        "data-ocid": "rajasthan_heli.disclaimer_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-3xl mx-auto text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-white/35 text-xs leading-relaxed", children: "Sky Charter India works with independent operator partners across India. Aircraft availability, routing, scheduling, and pricing are subject to operator confirmation and operational approvals. Sky Charter India is a marketplace and concierge coordination platform — not an airline or aircraft operator." }) })
      }
    )
  ] });
}
export {
  RajasthanHelicopterPage as default
};
