import { j as jsxRuntimeExports, S as SeoHead, P as PageBreadcrumb, m as motion, B as Badge, C as ChevronRight, h as Clock, g as getWhatsAppUrl, f as SERVICE_MESSAGES } from "./index-BEKz0ZSZ.js";
import { T as TestimonialsSection } from "./TestimonialsSection-B0abrClr.js";
import { S as Shield } from "./shield-DdY48pRD.js";
import { S as Star } from "./star-eeCR1SlF.js";
const WHATSAPP = getWhatsAppUrl(SERVICE_MESSAGES.vipConcierge);
const services = [
  {
    id: 1,
    icon: "🏨",
    title: "Luxury Hotels",
    subtitle: "Finest Properties",
    description: "Curated selection of India's most exclusive properties — SUJÁN Sher Bagh, Aman-i-Khás, Taj Lake Palace. Rooms arranged with your preferences pre-loaded on arrival."
  },
  {
    id: 2,
    icon: "🚘",
    title: "Chauffeur Services",
    subtitle: "Premium Ground Transport",
    description: "Rolls-Royce, Mercedes S-Class, and Range Rover transfers coordinated from aircraft steps to hotel entrance. Discreet, professional, impeccably presented."
  },
  {
    id: 3,
    icon: "✈️",
    title: "VIP Airport Assistance",
    subtitle: "Fast-Track & Lounge Access",
    description: "Meet-and-assist at every airport. Priority immigration and security clearance, exclusive lounge access, private terminal coordination at selected airports."
  },
  {
    id: 4,
    icon: "🛡️",
    title: "Security Arrangements",
    subtitle: "Personal Security Coordination",
    description: "Discreet personal security team coordination for high-profile clients. Route security assessments, venue checks, and 24/7 close protection if required."
  },
  {
    id: 5,
    icon: "🎭",
    title: "Event Access",
    subtitle: "Exclusive Venues & Events",
    description: "Access to private polo matches, royal palace dinners, Jaipur Literature Festival VIP pavilions, and India's most coveted invitation-only experiences."
  },
  {
    id: 6,
    icon: "🗺️",
    title: "Personalised Travel Planning",
    subtitle: "Bespoke Itinerary Curation",
    description: "Every detail planned to your exact preferences — dietary requirements, photography permissions at private sites, spiritual retreats, or adventure activities. Nothing left to chance."
  }
];
const trustItems = [
  {
    label: "Personalised Support",
    desc: "Your preferences remembered across every journey"
  },
  {
    label: "Luxury Travel Guidance",
    desc: "Expert knowledge of India's finest destinations"
  },
  {
    label: "24/7 Assistance Feel",
    desc: "Always available during travel hours"
  },
  {
    label: "Dedicated Coordination",
    desc: "One point of contact for all arrangements"
  }
];
function VipConciergePage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen", style: { background: "#070707" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SeoHead,
      {
        title: "VIP Aviation Concierge India | Luxury Travel Planning | Sky Charter India",
        description: "Personalised VIP aviation concierge. Luxury hotels, chauffeur, airport assistance, security arrangements and bespoke travel planning.",
        keywords: "VIP aviation concierge India, luxury travel concierge, private aviation planning",
        canonicalUrl: "https://skycharterindia.com/vip-concierge"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageBreadcrumb,
      {
        items: [{ label: "Home", href: "/" }, { label: "VIP Concierge" }]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative min-h-[80vh] flex items-center justify-center overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute inset-0 bg-cover bg-center",
          role: "img",
          "aria-label": "VIP concierge team arranging luxury aviation travel experience",
          style: {
            backgroundImage: "url('/assets/generated/vip-concierge-hero.dim_1600x900.jpg')"
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute inset-0",
          style: {
            background: "linear-gradient(to bottom, rgba(7,7,7,0.6) 0%, rgba(7,7,7,0.2) 40%, rgba(7,7,7,0.9) 100%)"
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 text-center px-6 max-w-4xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-6 bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/30 font-ui text-xs tracking-widest uppercase px-4 py-1.5", children: "Premium Concierge Services" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-5xl md:text-7xl font-bold text-white mb-6 leading-tight", children: [
              "Your Personal",
              /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gold-gradient-text", children: "Aviation Concierge" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/70 font-body text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed", children: "Beyond the flight — a seamless luxury journey where every detail is anticipated, arranged, and executed to the highest standard." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-4 justify-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "a",
                {
                  href: WHATSAPP,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  "data-ocid": "vip-concierge.speak_button",
                  className: "btn-gold px-8 py-4 rounded-lg text-sm font-semibold tracking-wider uppercase inline-flex items-center gap-2",
                  children: [
                    "Speak With Concierge",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: "#services",
                  "data-ocid": "vip-concierge.explore_services_button",
                  className: "btn-gold-outline px-8 py-4 rounded-lg text-sm font-semibold tracking-wider uppercase",
                  children: "Explore Services"
                }
              )
            ] })
          ]
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        style: {
          background: "rgba(212,175,55,0.06)",
          borderTop: "1px solid rgba(212,175,55,0.15)",
          borderBottom: "1px solid rgba(212,175,55,0.15)"
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-5xl mx-auto px-6 py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-8", children: [
          {
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-6 h-6" }),
            label: "24/7 Availability",
            sub: "Round the clock support"
          },
          {
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-6 h-6" }),
            label: "Absolute Discretion",
            sub: "Privacy guaranteed"
          },
          {
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-6 h-6" }),
            label: "Curated Partners",
            sub: "Trusted service network"
          }
        ].map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 10 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { delay: i * 0.1 },
            className: "flex items-center gap-4",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "p-3 rounded-full",
                  style: { background: "rgba(212,175,55,0.15)" },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#D4AF37]", children: t.icon })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-white font-semibold", children: t.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-white/50 font-body text-sm", children: t.sub })
              ] })
            ]
          },
          t.label
        )) }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        id: "services",
        className: "py-24 px-6",
        style: { background: "#0a0a0a" },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              className: "text-center mb-16",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-4xl md:text-5xl font-bold text-white mb-4", children: [
                  "Concierge ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gold-gradient-text", children: "Services" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/50 font-body text-lg max-w-xl mx-auto", children: "Every element of your journey meticulously arranged" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", children: services.map((svc, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 30 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { delay: i * 0.1, duration: 0.6 },
              "data-ocid": `vip-concierge.service.item.${svc.id}`,
              className: "glass-card p-8 group hover:border-[#D4AF37]/30 transition-smooth",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl mb-4", children: svc.icon }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[#D4AF37] font-ui text-xs tracking-widest uppercase mb-2", children: svc.subtitle }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-bold text-white mb-3 group-hover:text-[#D4AF37] transition-colors", children: svc.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 font-body text-sm leading-relaxed", children: svc.description })
              ]
            },
            svc.id
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 px-6", style: { background: "#070707" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "section-divider mb-16" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-12 items-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: -30 },
            whileInView: { opacity: 1, x: 0 },
            viewport: { once: true },
            transition: { duration: 0.7 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-6 bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 font-ui text-xs tracking-widest uppercase px-3 py-1", children: "Dedicated Support" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-4xl font-bold text-white mb-6 leading-tight", children: [
                "A Concierge Who",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gold-gradient-text", children: "Knows Your Name" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 font-body leading-relaxed mb-6", children: "You are assigned a dedicated concierge professional who manages your entire travel relationship — learning your preferences, anticipating your needs, and coordinating across our trusted service network." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 font-body leading-relaxed mb-8", children: "From the moment you make an inquiry to touchdown at your destination, your concierge is a single call away." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: WHATSAPP,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    "data-ocid": "vip-concierge.speak_bottom_button",
                    className: "btn-gold px-8 py-4 rounded-lg text-sm font-semibold tracking-wider uppercase text-center",
                    children: "Speak With Concierge"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: WHATSAPP,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    "data-ocid": "vip-concierge.callback_button",
                    className: "btn-gold-outline px-8 py-4 rounded-lg text-sm font-semibold tracking-wider uppercase text-center",
                    children: "Request Callback"
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, x: 30 },
            whileInView: { opacity: 1, x: 0 },
            viewport: { once: true },
            transition: { duration: 0.7 },
            className: "space-y-4",
            children: trustItems.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, x: 20 },
                whileInView: { opacity: 1, x: 0 },
                viewport: { once: true },
                transition: { delay: i * 0.1 },
                className: "glass-card p-5 flex items-start gap-4",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center",
                      style: { background: "rgba(212,175,55,0.2)" },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-4 h-4 text-[#D4AF37]" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-white font-semibold text-sm mb-1", children: item.label }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-white/50 font-body text-sm", children: item.desc })
                  ] })
                ]
              },
              item.label
            ))
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-16 px-6",
        style: { background: "rgba(255,255,255,0.015)" },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-2xl font-bold text-white mb-8 text-center", children: [
            "Related ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gold-gradient-text", children: "Services" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: [
            {
              label: "Private Jets",
              href: "/private-jets",
              icon: "✈️",
              desc: "Charter coordination"
            },
            {
              label: "Luxury Tourism",
              href: "/luxury-tourism",
              icon: "🏖️",
              desc: "Rajasthan aerial journeys"
            },
            {
              label: "Wedding Helicopter",
              href: "/wedding-helicopter",
              icon: "💍",
              desc: "Royal wedding aviation"
            }
          ].map((link) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: link.href,
              className: "glass-card p-6 hover:border-[#D4AF37]/30 transition-smooth flex items-center gap-4 group",
              "data-ocid": `vip-concierge.related-service.${link.label.toLowerCase().replace(/\s+/g, "-")}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: link.icon }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-sm font-bold text-white group-hover:text-[#D4AF37] transition-colors", children: link.label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-xs text-white/50 mt-0.5", children: link.desc })
                ] })
              ]
            },
            link.label
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TestimonialsSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 px-6", style: { background: "#0a0a0a" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-2xl mx-auto text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-3xl md:text-4xl font-bold text-white mb-4", children: [
            "Ready to Experience",
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gold-gradient-text", children: "True Luxury?" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/50 font-body mb-8", children: "Connect with our team on WhatsApp for an immediate, personalised response." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: WHATSAPP,
              target: "_blank",
              rel: "noopener noreferrer",
              "data-ocid": "vip-concierge.whatsapp_final_cta",
              className: "btn-gold px-10 py-4 rounded-lg text-sm font-semibold tracking-wider uppercase inline-flex items-center gap-3",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "💬" }),
                " WhatsApp Now"
              ]
            }
          )
        ]
      }
    ) }) })
  ] });
}
export {
  VipConciergePage as default
};
