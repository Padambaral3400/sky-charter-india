import { j as jsxRuntimeExports, M as MessageCircle, P as Phone, L as Link, r as reactExports } from "./index-DfXKYmCk.js";
import { P as PageBreadcrumb, C as ChevronDown } from "./PageBreadcrumb-BTpfwOR4.js";
import { S as SeoHead } from "./SeoHead-IJCmF31L.js";
import { I as InquiryForm } from "./InquiryForm-vma3C9Ic.js";
import { m as motion } from "./proxy-JG9nugDj.js";
import { S as Sparkles } from "./sparkles-C0G0o4uQ.js";
import { S as Shield } from "./shield-BzxCSt1B.js";
import { C as Clock } from "./clock-DU-uj_t6.js";
import { S as Star } from "./star-8mtQ7HaR.js";
import { C as CircleCheckBig } from "./circle-check-big-Dt80eGlw.js";
import { H as Heart } from "./heart-WVMq1B2J.js";
import "./index-vIgsDaOx.js";
import "./chevron-right-BZuSxCRJ.js";
import "./seoSchemas-CzKfVfaT.js";
const WHATSAPP_URL = `https://wa.me/918000978809?text=${encodeURIComponent("Hello, I'd like to book a wedding helicopter in Rajasthan through Sky Charter India.")}`;
const WEDDING_SERVICES = [
  {
    emoji: "🎊",
    title: "Groom Baraat Arrival",
    description: "The ultimate royal entrance — the groom arrives in a flower-adorned helicopter, landing at the wedding venue to the delight of family and guests. A truly unforgettable royal baraat experience."
  },
  {
    emoji: "🌸",
    title: "Flower Shower Ceremony",
    description: "Our coordinated helicopter teams perform breathtaking flower petal showers over the wedding venue — marigolds, rose petals, and jasmine raining down from above in a spectacular display."
  },
  {
    emoji: "📸",
    title: "Aerial Photography Platform",
    description: "Helicopter platforms for aerial videography and photography, capturing your wedding venue, baraat procession, and celebrations from a stunning bird's-eye perspective."
  },
  {
    emoji: "👰",
    title: "Bride Entry by Helicopter",
    description: "An extraordinary bride's arrival — descend gracefully from a luxury helicopter for a wedding entrance that will be remembered for generations."
  },
  {
    emoji: "🎯",
    title: "Entry Coordination",
    description: "Full helicopter entry logistics — timing, flight path coordination with venue, landing zone setup, and ground crew management for a seamlessly orchestrated aerial arrival."
  },
  {
    emoji: "🌅",
    title: "Wedding Couple Joyride",
    description: "Private helicopter joyrideexcursion for the newlyweds — a romantic aerial tour over your Rajasthan wedding venue and surrounding landscapes."
  }
];
const VENUES = [
  {
    name: "Umaid Bhawan Palace",
    location: "Jodhpur",
    desc: "One of the world's largest private residences — a magnificent Art Deco palace with sprawling grounds perfect for helicopter landings and royal aerial entries.",
    tag: "Most Sought-After"
  },
  {
    name: "Taj Lake Palace",
    location: "Udaipur",
    desc: "A floating marble palace on Lake Pichola — helicopter arrivals over the shimmering lake create an unparalleled visual spectacle for wedding celebrations.",
    tag: "Iconic Venue"
  },
  {
    name: "Samode Palace",
    location: "Jaipur",
    desc: "A 475-year-old heritage palace nestled in the Aravalli hills — its grand courtyards and terraces offer spectacular helicopter entry opportunities.",
    tag: "Heritage Jewel"
  },
  {
    name: "Deogarh Mahal",
    location: "Rajsamand",
    desc: "A 17th-century hilltop fortress palace with panoramic views — helicopter arrivals here are truly cinematic against the backdrop of ancient Rajasthani hills.",
    tag: "Hidden Gem"
  }
];
const TRUST_INDICATORS = [
  {
    icon: Shield,
    label: "Certified Operators",
    desc: "DGCA-compliant partner network"
  },
  {
    icon: Clock,
    label: "Event Timing Precision",
    desc: "Coordinated to the minute"
  },
  {
    icon: Star,
    label: "Royal Experiences",
    desc: "Crafted for legendary weddings"
  },
  {
    icon: CircleCheckBig,
    label: "Venue Coordination",
    desc: "We liaise directly with venues"
  },
  {
    icon: Phone,
    label: "Dedicated Support",
    desc: "Personal concierge assigned"
  },
  {
    icon: Heart,
    label: "Memories Forever",
    desc: "Creating stories that last lifetimes"
  }
];
const FAQS = [
  {
    q: "How far in advance should I book a wedding helicopter?",
    a: "We strongly recommend submitting your inquiry at least 4–8 weeks before your wedding date, especially for peak wedding season (October–March) when demand is highest. Some of the most sought-after venues have helicopter logistics constraints that require advance coordination with venue management, local authorities, and our operator partners."
  },
  {
    q: "What types of helicopters are available for weddings in Rajasthan?",
    a: "Through our trusted operator network, we coordinate various helicopter categories suitable for wedding ceremonies — including Bell 407, AS350 B3 (Ecureuil), and similar VIP-configured rotary aircraft. Specific aircraft are subject to operator availability and will be confirmed at the time of booking."
  },
  {
    q: "Can the helicopter land at wedding venues in Rajasthan?",
    a: "Landing is subject to the venue's physical layout, local authority clearances, and DGCA operational approvals. Many Rajasthan palace venues have successfully hosted helicopter entries, but each booking requires a venue-specific assessment. Our team coordinates with all parties to determine feasibility."
  },
  {
    q: "Do you provide a flower shower service from the helicopter?",
    a: "Yes — flower shower coordination is one of our most requested wedding services. We arrange for flower petals (marigolds, roses, jasmine) to be dispersed from the helicopter over the wedding venue. This requires advance coordination with the pilot and ground team for safety and timing."
  },
  {
    q: "Is pricing available upfront?",
    a: "Sky Charter India operates as an inquiry-based marketplace. We do not display pricing as each wedding helicopter booking is uniquely tailored — aircraft type, route, duration, flower shower coordination, and venue requirements all affect the final quote. Submit your inquiry and our team will provide a personalised proposal."
  }
];
const RELATED = [
  { label: "Jodhpur Helicopter Booking", href: "/jodhpur-helicopter-booking" },
  { label: "Rajasthan Luxury Tourism", href: "/luxury-tourism" },
  { label: "VIP Concierge Services", href: "/vip-concierge" },
  { label: "Private Jet Charter", href: "/private-jets" }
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
      "data-ocid": `wedding_helicopter.faq.item.${index + 1}`,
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
function WeddingHelicopterRajasthanPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "min-h-screen bg-[#070707]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SeoHead,
      {
        title: "Wedding Helicopter Rajasthan | Royal Baraat Entry | Sky Charter India",
        description: "Book wedding helicopters across Rajasthan for royal baraat arrivals, flower showers and aerial photography. Luxury wedding aviation coordination.",
        keywords: "wedding helicopter Rajasthan, baraat helicopter Rajasthan, royal wedding helicopter"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative min-h-[80vh] flex items-center justify-center overflow-hidden",
        "data-ocid": "wedding_helicopter.hero_section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 bg-cover bg-center",
              style: {
                backgroundImage: "url('/assets/generated/wedding-helicopter-rajasthan-hero.dim_1600x900.jpg')"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-[#070707]/50 via-[#070707]/30 to-[#070707]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-[#070707]/60 via-transparent to-[#070707]/30" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 pointer-events-none overflow-hidden", children: [0, 1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute w-1 h-1 rounded-full bg-[#D4AF37]/60 animate-gold-pulse",
              style: {
                left: `${15 + i * 14}%`,
                top: `${20 + i % 3 * 20}%`,
                animationDelay: `${i * 0.4}s`
              }
            },
            `wp-${15 + i * 14}`
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 max-w-5xl mx-auto px-6 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: -10 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.5 },
                className: "inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-3.5 h-3.5 text-[#D4AF37]" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-ui text-xs text-[#D4AF37] uppercase tracking-widest", children: "Royal Wedding Specialists" })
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
                  "Royal Wedding Helicopter",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gold-gradient-text", children: "Rajasthan" })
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
                children: "Sky Charter India — India's premium wedding helicopter marketplace. Groom baraat arrivals, flower showers, aerial photography, and bride entries across Rajasthan's most iconic palace venues."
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
                      "data-ocid": "wedding_helicopter.hero_cta_primary",
                      className: "btn-gold px-8 py-4 rounded-xl font-ui font-bold text-sm uppercase tracking-widest inline-flex items-center justify-center gap-2",
                      onClick: () => {
                        var _a;
                        (_a = document.getElementById("inquiry")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
                      },
                      children: "Book Wedding Helicopter"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "a",
                    {
                      href: WHATSAPP_URL,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      "data-ocid": "wedding_helicopter.hero_whatsapp",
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
          { label: "Wedding Helicopter", href: "/wedding-helicopter" },
          { label: "Wedding Helicopter Rajasthan" }
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-24 px-6",
        "data-ocid": "wedding_helicopter.services_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              className: "text-center mb-16",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3", children: "Wedding Services" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl font-bold text-white", children: "Helicopter Wedding Packages" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-white/55 text-base mt-3 max-w-xl mx-auto", children: "Every element of your aerial wedding experience, exquisitely coordinated." }),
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
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6", children: WEDDING_SERVICES.map((svc, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 24 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.5, delay: i * 0.1 },
              className: "glass-card p-6 hover:border-[#D4AF37]/30 transition-smooth group",
              "data-ocid": `wedding_helicopter.service.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-3xl mb-4 group-hover:scale-110 transition-transform duration-300", children: svc.emoji }),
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
        className: "py-24 px-6 bg-[#111111]",
        "data-ocid": "wedding_helicopter.venues_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              className: "text-center mb-14",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3", children: "Palace Wedding Venues" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl font-bold text-white", children: "Rajasthan's Most Spectacular Wedding Venues" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-white/55 text-sm mt-3", children: "Popular Rajasthan palace venues with helicopter access — coordinated through our operator network." })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: VENUES.map((v, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 24 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.5, delay: i * 0.1 },
              className: "glass-card p-6 border border-white/6 hover:border-[#D4AF37]/25 transition-smooth",
              "data-ocid": `wedding_helicopter.venue.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-white text-xl font-bold", children: v.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-[#D4AF37]/70 text-xs uppercase tracking-widest mt-0.5", children: v.location })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 ml-3 px-3 py-1 rounded-full text-xs font-ui font-semibold bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20", children: v.tag })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-white/60 text-sm leading-relaxed", children: v.desc })
              ]
            },
            v.name
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-20 px-6",
        "data-ocid": "wedding_helicopter.trust_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              className: "text-center mb-12",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3", children: "Our Promise" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl font-bold text-white", children: "Why Couples Trust Sky Charter India" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5", children: TRUST_INDICATORS.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.45, delay: i * 0.08 },
              className: "glass-card p-5 flex items-start gap-4",
              "data-ocid": `wedding_helicopter.trust.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl gold-gradient-bg flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(t.icon, { className: "w-4.5 h-4.5 text-[#070707]" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-ui text-white font-semibold text-sm mb-0.5", children: t.label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-white/50 text-xs", children: t.desc })
                ] })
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
        id: "inquiry",
        className: "py-24 px-6 bg-[#111111]",
        "data-ocid": "wedding_helicopter.inquiry_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              className: "text-center mb-12",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3", children: "Begin Your Royal Journey" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl font-bold text-white mb-4", children: "Book Your Wedding Helicopter" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-white/60 text-sm", children: "Inquiry-based service. Our wedding concierge responds within 15 minutes." })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card p-8 border border-[#D4AF37]/15", children: /* @__PURE__ */ jsxRuntimeExports.jsx(InquiryForm, {}) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-24 px-6",
        "data-ocid": "wedding_helicopter.faq_section",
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
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl font-bold text-white", children: "Wedding Helicopter FAQs" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: FAQS.map((faq, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(FaqItem, { q: faq.q, a: faq.a, index: i }, faq.q)) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-16 px-6 bg-[#111111]",
        "data-ocid": "wedding_helicopter.whatsapp_cta_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-3xl mx-auto text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, scale: 0.97 },
            whileInView: { opacity: 1, scale: 1 },
            viewport: { once: true },
            className: "glass-card p-10 border border-[#D4AF37]/20",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl mb-4", children: "💍" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-2xl md:text-3xl font-bold text-white mb-3", children: [
                "Make Your Wedding",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gold-gradient-text", children: "Unforgettable" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-white/60 text-sm mb-8 max-w-md mx-auto", children: "Speak directly with our wedding aviation concierge on WhatsApp to discuss your dream helicopter entry." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "a",
                {
                  href: WHATSAPP_URL,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  "data-ocid": "wedding_helicopter.whatsapp_cta_button",
                  className: "inline-flex items-center gap-3 btn-gold px-10 py-4 rounded-xl font-ui font-bold text-sm uppercase tracking-widest",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-5 h-5" }),
                    "Speak With Our Wedding Concierge"
                  ]
                }
              )
            ]
          }
        ) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-20 px-6",
        "data-ocid": "wedding_helicopter.related_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 16 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              className: "text-center mb-10",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3", children: "Explore More" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-white", children: "Related Experiences" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap justify-center gap-4", children: RELATED.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 10 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { delay: i * 0.08 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: r.href,
                  "data-ocid": `wedding_helicopter.related.item.${i + 1}`,
                  className: "inline-block glass-card px-6 py-3 font-ui text-sm text-[#D4AF37] hover:border-[#D4AF37]/40 hover:bg-[#D4AF37]/5 transition-smooth rounded-xl",
                  children: r.label
                }
              )
            },
            r.label
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 pb-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-4xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card px-6 py-4 border-l-2 border-[#D4AF37]/40", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-ui text-white/40 text-xs leading-relaxed", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-white/60", children: "Disclaimer:" }),
      " Sky Charter India is a marketplace platform connecting clients with independent DGCA-certified operator partners. We are not an airline, not an aircraft owner, and do not operate any aircraft. Helicopter availability for wedding ceremonies is subject to operator confirmation, venue approvals, and local authority clearances. All bookings are inquiry-based."
    ] }) }) }) })
  ] });
}
export {
  WeddingHelicopterRajasthanPage as default
};
