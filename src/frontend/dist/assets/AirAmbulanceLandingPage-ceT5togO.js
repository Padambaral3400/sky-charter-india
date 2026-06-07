import { c as createLucideIcon, j as jsxRuntimeExports, P as Phone, M as MessageCircle, L as Link, r as reactExports } from "./index-DfXKYmCk.js";
import { P as PageBreadcrumb, C as ChevronDown } from "./PageBreadcrumb-BTpfwOR4.js";
import { S as SeoHead } from "./SeoHead-IJCmF31L.js";
import { b as createFaqSchema, a as createBreadcrumbSchema, d as createServiceSchema } from "./seoSchemas-CzKfVfaT.js";
import { I as InquiryForm } from "./InquiryForm-vma3C9Ic.js";
import { m as motion } from "./proxy-JG9nugDj.js";
import { C as CircleAlert } from "./circle-alert-CKJJEya0.js";
import { C as Clock } from "./clock-DU-uj_t6.js";
import { G as Globe } from "./globe-CGhBduKx.js";
import { S as Shield } from "./shield-BzxCSt1B.js";
import "./index-vIgsDaOx.js";
import "./chevron-right-BZuSxCRJ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
];
const Zap = createLucideIcon("zap", __iconNode);
const WHATSAPP_URL = `https://wa.me/918000978809?text=${encodeURIComponent("URGENT: I need air ambulance coordination through Sky Charter India.")}`;
const CALL_URL = "tel:+918000978809";
const SERVICES = [
  {
    icon: "🏥",
    title: "ICU Aircraft",
    description: "Fully equipped ICU aircraft with medical personnel and life support systems. Ventilators, cardiac monitors, infusion pumps and oxygen systems on board."
  },
  {
    icon: "🚨",
    title: "Medical Evacuation",
    description: "Rapid coordination for patient evacuation from remote or disaster-affected areas. We handle ground coordination, flight operations and receiving facility liaison."
  },
  {
    icon: "❤️",
    title: "Organ Transport",
    description: "Time-critical organ transport coordination with medical teams and ground support. Every minute matters — our network responds with urgency."
  }
];
const FAQS = [
  {
    q: "How quickly can an air ambulance be arranged in India?",
    a: "Response time depends on location and aircraft availability. Contact us immediately for emergency coordination — our team operates around the clock."
  },
  {
    q: "What medical equipment is available on air ambulance aircraft?",
    a: "ICU-equipped aircraft carry ventilators, cardiac monitors, infusion pumps, oxygen systems and trained medical personnel, subject to operator specifications."
  },
  {
    q: "Can air ambulances fly to remote locations in India?",
    a: "Yes, medical evacuation aircraft can access remote locations, hill stations, and areas not served by commercial airlines, subject to landing clearance."
  },
  {
    q: "Is air ambulance available for organ transport in India?",
    a: "Yes, organ transport with time-critical logistics coordination between medical facilities is a key service we help coordinate."
  }
];
const TRUST = [
  {
    icon: Clock,
    label: "24/7 Emergency Coordination",
    desc: "Round-the-clock response for medical emergencies"
  },
  {
    icon: Globe,
    label: "Nationwide Coverage",
    desc: "Air ambulance access across all of India"
  },
  {
    icon: Shield,
    label: "Certified Medical Operators",
    desc: "DGCA-certified medical aviation partners"
  },
  {
    icon: Zap,
    label: "Rapid Response Protocol",
    desc: "Streamlined coordination to minimise response time"
  }
];
const RELATED = [
  { label: "Medical Air Transfer", href: "/medical-air-transfer" },
  { label: "Private Jets", href: "/private-jets" },
  { label: "Contact Us", href: "/contact" }
];
const faqSchemaData = FAQS.map((f) => ({ question: f.q, answer: f.a }));
const schemas = [
  createFaqSchema(faqSchemaData),
  createBreadcrumbSchema([
    { name: "Home", url: "https://skycharterindia.com" },
    {
      name: "Air Ambulance India",
      url: "https://skycharterindia.com/air-ambulance-india"
    }
  ]),
  createServiceSchema(
    "Air Ambulance India",
    "24/7 air ambulance coordination across India — ICU aircraft, medical evacuation, organ transport and emergency air transfers.",
    ["India", "Delhi", "Mumbai", "Bangalore", "Chennai", "Kolkata"]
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
      "data-ocid": `air_ambulance.faq.item.${index + 1}`,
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
                  className: `w-5 h-5 text-red-400 shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`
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
function AirAmbulanceLandingPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "min-h-screen bg-[#070707]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SeoHead,
      {
        title: "Air Ambulance India | Emergency Medical Aviation | Sky Charter India",
        description: "24/7 air ambulance coordination across India. ICU aircraft, medical evacuation, organ transport and emergency air transfers. Rapid response. Call now.",
        keywords: "air ambulance India, medical air evacuation India, ICU aircraft India, emergency aviation",
        canonicalUrl: "https://skycharterindia.com/air-ambulance-india",
        schema: schemas
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative min-h-[78vh] flex items-center justify-center overflow-hidden",
        "data-ocid": "air_ambulance.hero_section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 bg-cover bg-center",
              style: {
                backgroundImage: "url('https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=1920')"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-[#070707]/70 via-[#070707]/50 to-[#070707]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-[#070707]/80 via-transparent to-[#070707]/50" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 max-w-5xl mx-auto px-6 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: -10 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.5 },
                className: "inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border border-red-500/30 bg-red-950/30",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-3.5 h-3.5 text-red-400" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-ui text-xs text-red-400 uppercase tracking-widest", children: "24/7 Emergency Coordination" })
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
                  "Air Ambulance ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#ef4444" }, children: "India" })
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
                children: "Rapid Medical Air Coordination, 24/7. ICU aircraft, medical evacuation, and organ transport coordination through our certified operator network."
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
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "a",
                    {
                      href: CALL_URL,
                      "data-ocid": "air_ambulance.hero_call_button",
                      className: "px-8 py-4 rounded-xl font-ui font-bold text-sm uppercase tracking-widest inline-flex items-center justify-center gap-2 bg-red-700 hover:bg-red-600 text-white transition-colors duration-200",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-4 h-4" }),
                        "Call Now: +91 8000978809"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "a",
                    {
                      href: WHATSAPP_URL,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      "data-ocid": "air_ambulance.hero_whatsapp",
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
          { label: "Air Ambulance", href: "/air-ambulance" },
          { label: "Air Ambulance India" }
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-red-950/40 border-y border-red-900/30 py-4 px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4 text-center sm:text-left", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-5 h-5 text-red-400 shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-ui text-white/80 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-red-400 font-bold", children: "Medical Emergency?" }),
        " ",
        "Call us directly at",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: CALL_URL,
            className: "text-white font-bold hover:text-red-400 transition-colors",
            children: "+91 8000978809"
          }
        ),
        " ",
        "for immediate coordination."
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-24 px-6",
        "data-ocid": "air_ambulance.services_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              className: "text-center mb-16",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-red-400 text-xs uppercase tracking-widest mb-3", children: "Medical Aviation Services" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl font-bold text-white", children: "Air Ambulance Services" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "mt-4 h-px w-24 mx-auto",
                    style: {
                      background: "linear-gradient(90deg, transparent, #ef4444, transparent)"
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
              className: "glass-card p-6 hover:border-red-500/30 transition-smooth",
              "data-ocid": `air_ambulance.service.item.${i + 1}`,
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
        id: "inquiry",
        className: "py-24 px-6 bg-[#111111]",
        "data-ocid": "air_ambulance.inquiry_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              className: "text-center mb-8",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-red-400 text-xs uppercase tracking-widest mb-3", children: "Coordinate Now" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl font-bold text-white mb-4", children: "Request Air Ambulance Coordination" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 px-4 py-3 rounded-lg border border-red-900/40 bg-red-950/30 mb-6", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-4 h-4 text-red-400 shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-ui text-red-300 text-sm", children: [
                    "For medical emergencies, call directly:",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "a",
                      {
                        href: CALL_URL,
                        className: "font-bold text-white hover:text-red-400 transition-colors",
                        children: "+91 8000978809"
                      }
                    )
                  ] })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InquiryForm, { defaultAircraftType: "Air Ambulance" })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 px-6", "data-ocid": "air_ambulance.faq_section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          className: "text-center mb-12",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-red-400 text-xs uppercase tracking-widest mb-3", children: "Common Questions" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl font-bold text-white", children: "Air Ambulance FAQs" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: FAQS.map((faq, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(FaqItem, { q: faq.q, a: faq.a, index: i }, faq.q)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-20 px-6 bg-[#111111]",
        "data-ocid": "air_ambulance.trust_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              className: "text-center mb-12",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-red-400 text-xs uppercase tracking-widest mb-3", children: "Our Commitment" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl font-bold text-white", children: "Trusted Medical Aviation Coordination" })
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
              "data-ocid": `air_ambulance.trust.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 bg-red-950/50 border border-red-900/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx(t.icon, { className: "w-5 h-5 text-red-400" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-ui text-white font-semibold text-sm mb-1", children: t.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-white/50 text-xs leading-relaxed", children: t.desc })
              ]
            },
            t.label
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-20 px-6",
        "data-ocid": "air_ambulance.whatsapp_cta_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-3xl mx-auto text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, scale: 0.95 },
            whileInView: { opacity: 1, scale: 1 },
            viewport: { once: true },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-10 border border-red-900/30", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl mb-4", children: "🚑" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl md:text-3xl font-bold text-white mb-3", children: "Need Immediate Coordination?" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-white/60 text-sm mb-8", children: "Our medical aviation team is available 24/7. Call or WhatsApp for the fastest response." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-4 justify-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "a",
                  {
                    href: CALL_URL,
                    "data-ocid": "air_ambulance.call_cta_button",
                    className: "px-8 py-4 rounded-xl font-ui font-bold text-sm uppercase tracking-widest inline-flex items-center justify-center gap-2 bg-red-700 hover:bg-red-600 text-white transition-colors duration-200",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-4 h-4" }),
                      "Call Now"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "a",
                  {
                    href: WHATSAPP_URL,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    "data-ocid": "air_ambulance.whatsapp_cta_button",
                    className: "btn-gold-outline px-8 py-4 rounded-xl font-ui font-bold text-sm uppercase tracking-widest inline-flex items-center gap-3",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-5 h-5" }),
                      "WhatsApp"
                    ]
                  }
                )
              ] })
            ] })
          }
        ) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-20 px-6 bg-[#111111]",
        "data-ocid": "air_ambulance.related_section",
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
                  "data-ocid": `air_ambulance.related.item.${i + 1}`,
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
        className: "py-10 px-6",
        "data-ocid": "air_ambulance.disclaimer_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-3xl mx-auto text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-white/35 text-xs leading-relaxed", children: "Sky Charter India works with independent operator partners across India. Aircraft availability, routing, scheduling, and pricing are subject to operator confirmation and operational approvals. Sky Charter India is a marketplace and concierge coordination platform — not an airline or aircraft operator. For all medical emergencies, please contact emergency services directly." }) })
      }
    )
  ] });
}
export {
  AirAmbulanceLandingPage as default
};
