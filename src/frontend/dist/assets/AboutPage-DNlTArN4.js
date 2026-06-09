import { c as createLucideIcon, i as createBreadcrumbSchema, j as jsxRuntimeExports, S as SeoHead, P as PageBreadcrumb, m as motion, B as Badge, L as Link } from "./index-BEKz0ZSZ.js";
import { T as TestimonialsSection } from "./TestimonialsSection-B0abrClr.js";
import { G as Globe } from "./globe-hV2YG2_5.js";
import { S as Shield } from "./shield-DdY48pRD.js";
import { P as Plane } from "./plane-BF_kR-7m.js";
import { H as Heart } from "./heart-2g-Jfs7W.js";
import { A as Award } from "./award-CPxRsaWe.js";
import { S as Star } from "./star-eeCR1SlF.js";
import { U as Users } from "./users-AoycQp-Z.js";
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
      d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",
      key: "1gvzjb"
    }
  ],
  ["path", { d: "M9 18h6", key: "x1upvd" }],
  ["path", { d: "M10 22h4", key: "ceow96" }]
];
const Lightbulb = createLucideIcon("lightbulb", __iconNode);
const POSITIONING = [
  {
    icon: Globe,
    title: "Luxury Aviation Marketplace",
    desc: "India's curated platform connecting discerning travelers with premium aviation operators across the nation."
  },
  {
    icon: Shield,
    title: "Trusted Operator Network",
    desc: "Every partner operator is verified for compliance, safety standards, and service excellence."
  },
  {
    icon: Plane,
    title: "Rajasthan Aviation Tourism Specialist",
    desc: "Unparalleled expertise in Rajasthan aerial tourism — from desert safaris to palace flybys."
  },
  {
    icon: Heart,
    title: "Wedding Aviation Specialist",
    desc: "Crafting unforgettable royal baraat arrivals and helicopter wedding moments across India."
  }
];
const VALUES = [
  {
    icon: Award,
    title: "Excellence",
    desc: "Every interaction reflects our commitment to the highest standards of luxury aviation service."
  },
  {
    icon: Shield,
    title: "Trust",
    desc: "Transparency and integrity in every partnership, inquiry, and customer relationship."
  },
  {
    icon: Star,
    title: "Reliability",
    desc: "Consistent, dependable coordination that gives our clients complete peace of mind."
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    desc: "Pioneering digital-first aviation marketplace technology for India's luxury travel sector."
  }
];
const TEAM = [
  {
    name: "Founding Team",
    role: "Sky Charter India",
    desc: "Founded by aviation enthusiasts and luxury travel specialists with deep roots in Rajasthan's premium hospitality ecosystem."
  },
  {
    name: "Operations Team",
    role: "Concierge Division",
    desc: "24/7 concierge professionals dedicated to seamless charter coordination, inquiry handling, and premium client experiences."
  },
  {
    name: "Operator Relations",
    role: "Partner Network",
    desc: "Specialists who onboard, verify, and manage our growing network of trusted aviation operator partners across India."
  }
];
function AboutPage() {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Home", url: "https://skycharterindia.com/" },
    { name: "About", url: "https://skycharterindia.com/about" }
  ]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-[#070707]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SeoHead,
      {
        title: "About Sky Charter India | Premium Aviation Marketplace",
        description: "India's premium aviation marketplace connecting discerning travelers with trusted aviation operators. Private jets, helicopters, wedding aviation & luxury tourism.",
        canonicalUrl: "https://skycharterindia.com/about",
        schema: [breadcrumbSchema]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageBreadcrumb,
      {
        items: [{ label: "Home", href: "/" }, { label: "About" }],
        skipSchema: true
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative py-32 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute inset-0 opacity-20",
          role: "img",
          "aria-label": "Sky Charter India About — trusted aviation marketplace and concierge platform connecting travelers with premium jet and helicopter operators across India",
          style: {
            background: "radial-gradient(ellipse 80% 50% at 50% 0%, #D4AF37 0%, transparent 70%)"
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-6 text-center relative z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 30 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-6 border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37] uppercase tracking-widest text-xs px-4 py-1.5", children: "Our Story" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "h1",
              {
                className: "text-5xl md:text-7xl font-bold mb-6 leading-tight",
                style: { fontFamily: '"Playfair Display", serif' },
                children: [
                  "About",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gold-gradient-text", children: "Sky Charter India" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed", children: "India's premier aviation marketplace, built on a foundation of trust, luxury, and an unwavering passion for the skies." })
          ]
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 bg-[#111111]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: -40 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true },
          transition: { duration: 0.8 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#D4AF37] uppercase tracking-widest text-xs font-medium mb-4 block", children: "Our Mission" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "h2",
              {
                className: "text-3xl md:text-4xl font-bold mb-6 leading-tight",
                style: { fontFamily: '"Playfair Display", serif' },
                children: [
                  "India's Premium",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gold-gradient-text", children: "Aviation Marketplace" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg leading-relaxed mb-6", children: "We are India's premium aviation marketplace, connecting discerning travelers with trusted aviation operators. Our platform bridges the gap between luxury travel aspirations and exceptional aviation experiences." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed", children: "From private jet charters to royal wedding helicopter experiences, we curate extraordinary moments in the sky — coordinated through our expert concierge team and our verified operator network." })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, x: 40 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true },
          transition: { duration: 0.8 },
          className: "grid grid-cols-2 gap-4",
          children: [
            { value: "5+", label: "Operator Partners" },
            { value: "Pan India", label: "Aviation Access" },
            { value: "24/7", label: "Concierge Support" },
            { value: "100%", label: "Inquiry Focus" }
          ].map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "glass-card p-6 text-center hover:border-[#D4AF37]/30 transition-smooth",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "text-3xl font-bold gold-gradient-text mb-2",
                    style: { fontFamily: '"Playfair Display", serif' },
                    children: stat.value
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground text-xs uppercase tracking-wider", children: stat.label })
              ]
            },
            stat.label
          ))
        }
      )
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          className: "text-center mb-16",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "h2",
              {
                className: "text-3xl md:text-5xl font-bold mb-4",
                style: { fontFamily: '"Playfair Display", serif' },
                children: [
                  "Our ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gold-gradient-text", children: "Positioning" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-lg mx-auto", children: "Defining excellence across India's luxury aviation landscape." })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto", children: POSITIONING.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 30 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.1 },
          className: "glass-card p-8 hover:border-[#D4AF37]/30 transition-smooth group",
          "data-ocid": `about.positioning.${i + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center mb-5 group-hover:bg-[#D4AF37]/20 transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(item.icon, { className: "w-5 h-5 text-[#D4AF37]" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h3",
              {
                className: "text-lg font-semibold text-foreground mb-3",
                style: { fontFamily: '"Playfair Display", serif' },
                children: item.title
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: item.desc })
          ]
        },
        item.title
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 bg-[#111111]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          className: "text-center mb-16",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "h2",
            {
              className: "text-3xl md:text-5xl font-bold mb-4",
              style: { fontFamily: '"Playfair Display", serif' },
              children: [
                "Our Core ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gold-gradient-text", children: "Values" })
              ]
            }
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6", children: VALUES.map((val, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 30 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.1 },
          className: "glass-card p-8 text-center hover:border-[#D4AF37]/30 transition-smooth group",
          "data-ocid": `about.value.${i + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center mx-auto mb-5 group-hover:bg-[#D4AF37]/20 transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(val.icon, { className: "w-6 h-6 text-[#D4AF37]" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h3",
              {
                className: "text-xl font-bold text-foreground mb-3",
                style: { fontFamily: '"Playfair Display", serif' },
                children: val.title
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: val.desc })
          ]
        },
        val.title
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          className: "text-center mb-16",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "h2",
            {
              className: "text-3xl md:text-5xl font-bold mb-4",
              style: { fontFamily: '"Playfair Display", serif' },
              children: [
                "The ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gold-gradient-text", children: "Team" })
              ]
            }
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto", children: TEAM.map((member, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 30 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.12 },
          className: "glass-card p-8 text-center hover:border-[#D4AF37]/30 transition-smooth",
          "data-ocid": `about.team.${i + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center mx-auto mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-7 h-7 text-[#D4AF37]" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h3",
              {
                className: "text-lg font-bold text-foreground mb-1",
                style: { fontFamily: '"Playfair Display", serif' },
                children: member.name
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#D4AF37] text-xs uppercase tracking-widest mb-4", children: member.role }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: member.desc })
          ]
        },
        member.name
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 bg-[#111111]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-12 text-center border-[#D4AF37]/20 max-w-3xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "h3",
        {
          className: "text-3xl font-bold mb-4",
          style: { fontFamily: '"Playfair Display", serif' },
          children: [
            "Ready to",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gold-gradient-text", children: "Elevate Your Journey?" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-8 max-w-lg mx-auto", children: "Connect with our aviation concierge team today for personalized charter assistance." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-4 justify-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: "https://wa.me/918000978809",
            target: "_blank",
            rel: "noopener noreferrer",
            className: "inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full text-sm font-semibold uppercase tracking-widest transition-smooth",
            style: {
              background: "linear-gradient(135deg, #D4AF37, #F5D37A, #D4AF37)",
              color: "#070707"
            },
            "data-ocid": "about.whatsapp_cta",
            children: "WhatsApp Now"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: "/contact",
            className: "inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full text-sm font-semibold uppercase tracking-widest transition-smooth border border-[#D4AF37]/40 text-[#D4AF37] hover:bg-[#D4AF37]/10",
            "data-ocid": "about.contact_link",
            children: "Contact Us"
          }
        )
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TestimonialsSection, { backgroundColor: "#070707" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-16 bg-[#111111]",
        "data-ocid": "about.related_services",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "h2",
            {
              className: "text-2xl font-bold mb-8 text-center",
              style: { fontFamily: '"Playfair Display", serif' },
              children: [
                "Explore ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gold-gradient-text", children: "Our Services" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap justify-center gap-4 max-w-3xl mx-auto", children: [
            { label: "Our Services", href: "/services" },
            { label: "Contact Us", href: "/contact" },
            { label: "Blog & Insights", href: "/blog" },
            { label: "Back to Home", href: "/" }
          ].map((link) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: link.href,
              className: "px-6 py-2.5 rounded-full border border-[#D4AF37]/30 text-[#D4AF37] text-sm uppercase tracking-widest hover:bg-[#D4AF37]/10 transition-smooth",
              "data-ocid": `about.related_link.${link.label.toLowerCase().replace(/[^a-z0-9]+/g, "_")}`,
              children: link.label
            },
            link.href
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-12 border-t border-white/5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card p-6 border-[#D4AF37]/10 max-w-5xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground leading-relaxed text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-[#D4AF37]/70", children: "Aviation Disclaimer:" }),
      " ",
      "Sky Charter India is a marketplace platform connecting customers with independent aviation operators across India. We are not an airline, not an aircraft owner, and do not operate any aircraft directly. Aircraft availability, routing, scheduling, and pricing are subject to operator confirmation and operational approvals. All services coordinated through trusted third-party operator partners."
    ] }) }) }) })
  ] });
}
export {
  AboutPage as default
};
