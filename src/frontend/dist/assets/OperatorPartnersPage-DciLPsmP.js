import { c as createLucideIcon, r as reactExports, k as useRegisterOperator, j as jsxRuntimeExports, S as SeoHead, P as PageBreadcrumb, m as motion, B as Badge } from "./index-BEKz0ZSZ.js";
import { T as TestimonialsSection } from "./TestimonialsSection-B0abrClr.js";
import { L as Label, I as Input, T as Textarea, B as Button } from "./textarea-BR09n6CL.js";
import { U as Users } from "./users-AoycQp-Z.js";
import { G as Globe } from "./globe-hV2YG2_5.js";
import { P as Plane } from "./plane-BF_kR-7m.js";
import { C as ChartColumn } from "./chart-column-Bi-eVRTC.js";
import { S as Shield } from "./shield-DdY48pRD.js";
import { A as Award } from "./award-CPxRsaWe.js";
import { S as Star } from "./star-eeCR1SlF.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z", key: "1b4qmf" }],
  ["path", { d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2", key: "i71pzd" }],
  ["path", { d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2", key: "10jefs" }],
  ["path", { d: "M10 6h4", key: "1itunk" }],
  ["path", { d: "M10 10h4", key: "tcdvrf" }],
  ["path", { d: "M10 14h4", key: "kelpxr" }],
  ["path", { d: "M10 18h4", key: "1ulq68" }]
];
const Building2 = createLucideIcon("building-2", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
      key: "zw3jo"
    }
  ],
  [
    "path",
    {
      d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
      key: "1wduqc"
    }
  ],
  [
    "path",
    {
      d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
      key: "kqbvx6"
    }
  ]
];
const Layers = createLucideIcon("layers", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }]
];
const MessageSquare = createLucideIcon("message-square", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 7h6v6", key: "box55l" }],
  ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
];
const TrendingUp = createLucideIcon("trending-up", __iconNode);
const BENEFITS = [
  {
    icon: Users,
    title: "Lead Sharing",
    desc: "Direct inquiry leads from high-value customers seeking premium aviation services across India."
  },
  {
    icon: Globe,
    title: "Marketplace Visibility",
    desc: "Featured on India's premier luxury aviation platform, reaching discerning travelers and corporates."
  },
  {
    icon: Plane,
    title: "Fleet Exposure",
    desc: "Showcase your aircraft to VIP clientele actively seeking charter solutions nationwide."
  },
  {
    icon: MessageSquare,
    title: "Inquiry Management",
    desc: "Streamlined lead and booking coordination through our concierge-grade operations dashboard."
  },
  {
    icon: TrendingUp,
    title: "Business Growth",
    desc: "Expand your revenue with a digital-first approach, tapping into a curated luxury market."
  }
];
const TRUST_BADGES = [
  { label: "Verified Aviation Operator", icon: Shield },
  { label: "DGCA Compliance Partner", icon: Award },
  { label: "Pan India Network", icon: Globe },
  { label: "Premium Platform Member", icon: Star },
  { label: "Fleet Excellence Partner", icon: Layers },
  { label: "Trusted Since 2024", icon: Building2 }
];
function OperatorPartnersPage() {
  const [form, setForm] = reactExports.useState({
    companyName: "",
    contactPerson: "",
    phone: "",
    email: "",
    fleetDescription: "",
    licenseRef: ""
  });
  const [submitted, setSubmitted] = reactExports.useState(false);
  const { mutate: registerOperator, isPending } = useRegisterOperator();
  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.companyName || !form.contactPerson || !form.phone || !form.email)
      return;
    registerOperator(
      {
        companyName: form.companyName,
        contactPerson: form.contactPerson,
        phone: form.phone,
        email: form.email,
        fleetDescription: form.fleetDescription,
        licenseRef: form.licenseRef
      },
      {
        onSuccess: () => setSubmitted(true)
      }
    );
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-[#070707]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SeoHead,
      {
        title: "Operator Partner Network | Join Sky Charter India",
        description: "Join Sky Charter India's trusted operator network. Get leads, marketplace visibility and fleet exposure across India's premium aviation marketplace.",
        keywords: "aviation operator partner India, helicopter charter operator, private jet operator network",
        canonicalUrl: "https://skycharterindia.com/operator-partners"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageBreadcrumb,
      {
        items: [{ label: "Home", href: "/" }, { label: "Operator Partners" }]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative py-32 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute inset-0 opacity-20",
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
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-6 border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37] uppercase tracking-widest text-xs px-4 py-1.5", children: "Partner Programme" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "h1",
              {
                className: "text-5xl md:text-7xl font-bold mb-6 leading-tight",
                style: { fontFamily: '"Playfair Display", serif' },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gold-gradient-text", children: "Join Our" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: "Operator Network" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed", children: "Partner with India's premium aviation marketplace. Connect your fleet with high-value clients seeking luxury charter experiences." })
          ]
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-10 border-y border-[#D4AF37]/15", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-6", children: [
      { value: "5+", label: "Active Operators" },
      { value: "Pan India", label: "Coverage" },
      { value: "24/7", label: "Concierge Support" },
      { value: "VIP", label: "Clientele" }
    ].map((stat, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { delay: i * 0.1 },
        className: "text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "text-2xl font-bold gold-gradient-text",
              style: { fontFamily: '"Playfair Display", serif' },
              children: stat.value
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground text-sm mt-1 uppercase tracking-wider", children: stat.label })
        ]
      },
      stat.label
    )) }) }) }),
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
                  "Why Partner With",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gold-gradient-text", children: "Sky Charter India" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-xl mx-auto", children: "Exclusive benefits designed for India's premium aviation operators." })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", children: [
        BENEFITS.map((b, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 30 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { delay: i * 0.1 },
            className: "glass-card p-8 group hover:border-[#D4AF37]/30 transition-smooth",
            "data-ocid": `benefits.item.${i + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center mb-6 group-hover:bg-[#D4AF37]/20 transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(b.icon, { className: "w-6 h-6 text-[#D4AF37]" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "h3",
                {
                  className: "text-xl font-semibold text-foreground mb-3",
                  style: { fontFamily: '"Playfair Display", serif' },
                  children: b.title
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed", children: b.desc })
            ]
          },
          b.title
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 30 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { delay: 0.5 },
            className: "glass-card p-8 flex flex-col items-center justify-center text-center border-[#D4AF37]/20 group hover:border-[#D4AF37]/40 transition-smooth",
            style: {
              background: "linear-gradient(135deg, rgba(212,175,55,0.08), rgba(212,175,55,0.03))"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "w-10 h-10 text-[#D4AF37] mb-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "h3",
                {
                  className: "text-xl font-semibold mb-2",
                  style: { fontFamily: '"Playfair Display", serif' },
                  children: "Ready to Grow?"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-4", children: "Register now to start receiving premium leads." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: "#register-form",
                  className: "text-[#D4AF37] text-sm uppercase tracking-widest hover:underline transition-smooth",
                  children: "Apply Now →"
                }
              )
            ]
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "register-form", className: "py-24 bg-[#111111]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          className: "text-center mb-12",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "h2",
              {
                className: "text-3xl md:text-4xl font-bold mb-4",
                style: { fontFamily: '"Playfair Display", serif' },
                children: [
                  "Become an",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gold-gradient-text", children: "Operator Partner" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Complete the form below and our team will reach out within 24 hours." })
          ]
        }
      ),
      submitted ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, scale: 0.95 },
          animate: { opacity: 1, scale: 1 },
          className: "glass-card p-12 text-center border-[#D4AF37]/30",
          "data-ocid": "operator.success_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-[#D4AF37]/20 flex items-center justify-center mx-auto mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-8 h-8 text-[#D4AF37]" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h3",
              {
                className: "text-2xl font-bold mb-3",
                style: { fontFamily: '"Playfair Display", serif' },
                children: "Application Received"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Thank you for your interest. Our partnerships team will review your application and contact you shortly." })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.form,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          onSubmit: handleSubmit,
          className: "glass-card p-8 space-y-6",
          "data-ocid": "operator.form",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "companyName",
                    className: "text-foreground/80 uppercase tracking-wider text-xs",
                    children: "Company Name *"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "companyName",
                    name: "companyName",
                    value: form.companyName,
                    onChange: handleChange,
                    required: true,
                    placeholder: "Aviation Pvt. Ltd.",
                    className: "bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground focus:border-[#D4AF37]/50",
                    "data-ocid": "operator.company_name.input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "contactPerson",
                    className: "text-foreground/80 uppercase tracking-wider text-xs",
                    children: "Contact Person *"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "contactPerson",
                    name: "contactPerson",
                    value: form.contactPerson,
                    onChange: handleChange,
                    required: true,
                    placeholder: "Full Name",
                    className: "bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground focus:border-[#D4AF37]/50",
                    "data-ocid": "operator.contact_person.input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "phone",
                    className: "text-foreground/80 uppercase tracking-wider text-xs",
                    children: "Phone *"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "phone",
                    name: "phone",
                    value: form.phone,
                    onChange: handleChange,
                    required: true,
                    placeholder: "+91 98765 43210",
                    className: "bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground focus:border-[#D4AF37]/50",
                    "data-ocid": "operator.phone.input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "email",
                    className: "text-foreground/80 uppercase tracking-wider text-xs",
                    children: "Email *"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "email",
                    name: "email",
                    type: "email",
                    value: form.email,
                    onChange: handleChange,
                    required: true,
                    placeholder: "info@operator.com",
                    className: "bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground focus:border-[#D4AF37]/50",
                    "data-ocid": "operator.email.input"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "fleetDescription",
                  className: "text-foreground/80 uppercase tracking-wider text-xs",
                  children: "Fleet Description"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Textarea,
                {
                  id: "fleetDescription",
                  name: "fleetDescription",
                  value: form.fleetDescription,
                  onChange: handleChange,
                  rows: 4,
                  placeholder: "Describe your aircraft fleet — types, capacity, operational bases...",
                  className: "bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground focus:border-[#D4AF37]/50 resize-none",
                  "data-ocid": "operator.fleet_description.textarea"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "licenseRef",
                  className: "text-foreground/80 uppercase tracking-wider text-xs",
                  children: "Operator License Reference"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "licenseRef",
                  name: "licenseRef",
                  value: form.licenseRef,
                  onChange: handleChange,
                  placeholder: "DGCA License / NOC Reference",
                  className: "bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground focus:border-[#D4AF37]/50",
                  "data-ocid": "operator.license_ref.input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                disabled: isPending,
                className: "w-full py-4 text-base font-semibold uppercase tracking-widest transition-smooth",
                style: {
                  background: "linear-gradient(135deg, #D4AF37, #F5D37A, #D4AF37)",
                  color: "#070707"
                },
                "data-ocid": "operator.submit_button",
                children: isPending ? "Submitting..." : "Become an Operator Partner"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-xs text-muted-foreground", children: "By submitting, you agree to our operator terms. All applications are reviewed within 24 hours." })
          ]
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
          className: "text-center mb-12",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "h2",
              {
                className: "text-3xl font-bold mb-3",
                style: { fontFamily: '"Playfair Display", serif' },
                children: [
                  "Our ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gold-gradient-text", children: "Operator Standards" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-xl mx-auto", children: "Every partner on Sky Charter India is verified for quality, compliance, and service excellence." })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4", children: TRUST_BADGES.map((badge, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, scale: 0.9 },
          whileInView: { opacity: 1, scale: 1 },
          viewport: { once: true },
          transition: { delay: i * 0.08 },
          className: "glass-card p-5 flex flex-col items-center text-center gap-3 hover:border-[#D4AF37]/30 transition-smooth",
          "data-ocid": `operator.trust_badge.${i + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(badge.icon, { className: "w-7 h-7 text-[#D4AF37]" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground leading-tight", children: badge.label })
          ]
        },
        badge.label
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#D4AF37] text-xs uppercase tracking-widest mb-3", children: "Explore More" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "h2",
          {
            className: "font-bold text-2xl text-foreground",
            style: { fontFamily: '"Playfair Display", serif' },
            children: "Related Pages"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap justify-center gap-4", children: [
        { label: "Home", href: "/" },
        { label: "Contact Us", href: "/contact" },
        { label: "About Sky Charter India", href: "/about" }
      ].map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: r.href,
          "data-ocid": `operator.related.item.${i + 1}`,
          className: "glass-card px-6 py-3 text-sm text-[#D4AF37] font-ui hover:border-[#D4AF37]/40 hover:bg-[#D4AF37]/5 transition-smooth rounded-xl",
          children: r.label
        },
        r.href
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TestimonialsSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-12 border-t border-white/5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card p-6 border-[#D4AF37]/10 max-w-4xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground leading-relaxed text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-[#D4AF37]/70", children: "Aviation Disclaimer:" }),
      " ",
      "Sky Charter India is a marketplace platform connecting customers with independent aviation operators. We are not an airline, not an aircraft owner, and do not operate aircraft directly. All operator applications are subject to verification. Aircraft availability, routing, and operations are subject to operator confirmation and applicable regulatory approvals."
    ] }) }) }) })
  ] });
}
export {
  OperatorPartnersPage as default
};
