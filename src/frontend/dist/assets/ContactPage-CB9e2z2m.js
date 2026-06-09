import { c as createLucideIcon, r as reactExports, z as useSubmitContactForm, j as jsxRuntimeExports, S as SeoHead, P as PageBreadcrumb, m as motion, B as Badge, D as Phone, M as MessageCircle, h as Clock, L as Link, g as getWhatsAppUrl } from "./index-BEKz0ZSZ.js";
import { L as Label, I as Input, T as Textarea, B as Button } from "./textarea-BR09n6CL.js";
import { T as TestimonialsSection } from "./TestimonialsSection-B0abrClr.js";
import { M as MapPin } from "./map-pin-BmpIeaax.js";
import "./star-eeCR1SlF.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
  ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
];
const Mail = createLucideIcon("mail", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M13 2a9 9 0 0 1 9 9", key: "1itnx2" }],
  ["path", { d: "M13 6a5 5 0 0 1 5 5", key: "11nki7" }],
  [
    "path",
    {
      d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
      key: "9njp5v"
    }
  ]
];
const PhoneCall = createLucideIcon("phone-call", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
];
const RefreshCw = createLucideIcon("refresh-cw", __iconNode);
const WHATSAPP_URL = getWhatsAppUrl("I want to contact Sky Charter India");
function ContactPage() {
  const [form, setForm] = reactExports.useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [submitted, setSubmitted] = reactExports.useState(false);
  const { mutate: submitContact, isPending } = useSubmitContactForm();
  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    submitContact(
      {
        name: form.name,
        email: form.email,
        phone: form.phone,
        message: form.message
      },
      { onSuccess: () => setSubmitted(true) }
    );
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-[#070707]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SeoHead,
      {
        title: "Contact Sky Charter India | Aviation Enquiry | 8000978809",
        description: "Contact Sky Charter India for private jet charter, helicopter booking, wedding aviation or air ambulance. Call 8000978809 or WhatsApp us now.",
        keywords: "contact Sky Charter India, aviation inquiry India, private jet booking contact",
        canonicalUrl: "https://skycharterindia.com/contact"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageBreadcrumb,
      {
        items: [{ label: "Home", href: "/" }, { label: "Contact" }]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative py-32 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute inset-0 opacity-20",
          role: "img",
          "aria-label": "Sky Charter India Contact — aviation concierge office in Jodhpur Rajasthan, reach us for private jet and helicopter booking inquiries",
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
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-6 border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37] uppercase tracking-widest text-xs px-4 py-1.5", children: "Get In Touch" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "h1",
              {
                className: "text-5xl md:text-7xl font-bold mb-6 leading-tight",
                style: { fontFamily: '"Playfair Display", serif' },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gold-gradient-text", children: "Connect With" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: "Sky Charter India" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg max-w-xl mx-auto", children: "Our luxury aviation concierge team is available 24/7 to assist with charter inquiries, bookings, and travel planning." })
          ]
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16 bg-[#111111]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.a,
        {
          href: "tel:8000978809",
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: 0 },
          className: "glass-card p-8 text-center hover:border-[#D4AF37]/40 transition-smooth group block",
          "data-ocid": "contact.phone_card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center mx-auto mb-5 group-hover:bg-[#D4AF37]/20 transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-6 h-6 text-[#D4AF37]" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-widest mb-2", children: "Phone" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-xl font-bold text-foreground",
                style: { fontFamily: '"Playfair Display", serif' },
                children: "8000978809"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#D4AF37] text-xs mt-2 uppercase tracking-wider", children: "Tap to Call" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.a,
        {
          href: "mailto:skychartervip@gmail.com",
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: 0.1 },
          className: "glass-card p-8 text-center hover:border-[#D4AF37]/40 transition-smooth group block",
          "data-ocid": "contact.email_card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center mx-auto mb-5 group-hover:bg-[#D4AF37]/20 transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-6 h-6 text-[#D4AF37]" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-widest mb-2", children: "Email" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground break-all", children: "skychartervip@gmail.com" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#D4AF37] text-xs mt-2 uppercase tracking-wider", children: "Send Email" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: 0.2 },
          className: "glass-card p-8 text-center hover:border-[#D4AF37]/40 transition-smooth group",
          "data-ocid": "contact.location_card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center mx-auto mb-5 group-hover:bg-[#D4AF37]/20 transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-6 h-6 text-[#D4AF37]" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-widest mb-2", children: "Location" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-lg font-bold text-foreground",
                style: { fontFamily: '"Playfair Display", serif' },
                children: "Jodhpur, Rajasthan"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mt-2", children: "India" })
          ]
        }
      )
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.a,
        {
          href: "tel:8000978809",
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          className: "glass-card p-7 flex flex-col items-center gap-4 text-center border-[#D4AF37]/20 hover:border-[#D4AF37]/50 transition-smooth group block",
          "data-ocid": "contact.call_now_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(PhoneCall, { className: "w-8 h-8 text-[#D4AF37]" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "font-bold text-foreground mb-1",
                  style: { fontFamily: '"Playfair Display", serif' },
                  children: "Call Now"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs", children: "Speak directly with our concierge" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-[#D4AF37] uppercase tracking-widest group-hover:underline", children: "+91 8000978809" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.a,
        {
          href: WHATSAPP_URL,
          target: "_blank",
          rel: "noopener noreferrer",
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: 0.1 },
          className: "flex flex-col items-center gap-4 text-center p-7 rounded-xl transition-smooth group",
          style: {
            background: "linear-gradient(135deg, rgba(212,175,55,0.12), rgba(212,175,55,0.04))",
            border: "1px solid rgba(212,175,55,0.35)"
          },
          "data-ocid": "contact.whatsapp_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-8 h-8 text-[#D4AF37]" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "font-bold text-foreground mb-1",
                  style: { fontFamily: '"Playfair Display", serif' },
                  children: "WhatsApp Now"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs", children: "Instant messaging with our team" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-[#D4AF37] uppercase tracking-widest", children: "Chat on WhatsApp" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.a,
        {
          href: "#contact-form",
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: 0.2 },
          className: "glass-card p-7 flex flex-col items-center gap-4 text-center border-[#D4AF37]/20 hover:border-[#D4AF37]/50 transition-smooth group block",
          "data-ocid": "contact.callback_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-8 h-8 text-[#D4AF37]" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "font-bold text-foreground mb-1",
                  style: { fontFamily: '"Playfair Display", serif' },
                  children: "Request Callback"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs", children: "We'll reach out within 30 minutes" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-[#D4AF37] uppercase tracking-widest group-hover:underline", children: "Fill Form →" })
          ]
        }
      )
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "contact-form", className: "py-20 bg-[#111111]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-6xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: -30 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true },
          transition: { duration: 0.7 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "h2",
              {
                className: "text-3xl font-bold mb-2",
                style: { fontFamily: '"Playfair Display", serif' },
                children: [
                  "Send Us a ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gold-gradient-text", children: "Message" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-8", children: "Complete the form and we'll respond within 15 minutes." }),
            submitted ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, scale: 0.95 },
                animate: { opacity: 1, scale: 1 },
                className: "glass-card p-10 text-center border-[#D4AF37]/30",
                "data-ocid": "contact.success_state",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-[#D4AF37]/20 flex items-center justify-center mx-auto mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-8 h-8 text-[#D4AF37]" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "h3",
                    {
                      className: "text-xl font-bold mb-2",
                      style: { fontFamily: '"Playfair Display", serif' },
                      children: "Message Received"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground", children: [
                    "Our concierge team will contact you at",
                    " ",
                    form.email || form.phone,
                    " shortly."
                  ] })
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "form",
              {
                onSubmit: handleSubmit,
                className: "glass-card p-8 space-y-6",
                "data-ocid": "contact.form",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Label,
                      {
                        htmlFor: "name",
                        className: "text-foreground/80 uppercase tracking-wider text-xs",
                        children: "Full Name *"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "name",
                        name: "name",
                        value: form.name,
                        onChange: handleChange,
                        required: true,
                        placeholder: "Your Name",
                        className: "bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground focus:border-[#D4AF37]/50",
                        "data-ocid": "contact.name.input"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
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
                          placeholder: "email@example.com",
                          className: "bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground focus:border-[#D4AF37]/50",
                          "data-ocid": "contact.email.input"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Label,
                        {
                          htmlFor: "phone",
                          className: "text-foreground/80 uppercase tracking-wider text-xs",
                          children: "Phone"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          id: "phone",
                          name: "phone",
                          value: form.phone,
                          onChange: handleChange,
                          placeholder: "+91 98765 43210",
                          className: "bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground focus:border-[#D4AF37]/50",
                          "data-ocid": "contact.phone.input"
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Label,
                      {
                        htmlFor: "message",
                        className: "text-foreground/80 uppercase tracking-wider text-xs",
                        children: "Message *"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Textarea,
                      {
                        id: "message",
                        name: "message",
                        value: form.message,
                        onChange: handleChange,
                        required: true,
                        rows: 5,
                        placeholder: "Tell us about your charter requirements...",
                        className: "bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground focus:border-[#D4AF37]/50 resize-none",
                        "data-ocid": "contact.message.textarea"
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
                      "data-ocid": "contact.submit_button",
                      children: isPending ? "Sending..." : "Send Message"
                    }
                  )
                ]
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: 30 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true },
          transition: { duration: 0.7 },
          className: "space-y-6",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "glass-card border-[#D4AF37]/20 overflow-hidden rounded-xl",
                style: { height: "320px" },
                "data-ocid": "contact.map_card",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "h-full flex flex-col items-center justify-center gap-4 relative", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "absolute inset-0 opacity-10",
                      style: {
                        background: "radial-gradient(circle at 50% 50%, #D4AF37 0%, transparent 65%), repeating-linear-gradient(0deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 40px), repeating-linear-gradient(90deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 40px)"
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-12 h-12 text-[#D4AF37] relative z-10" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center relative z-10", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-2xl font-bold text-foreground",
                        style: { fontFamily: '"Playfair Display", serif' },
                        children: "Jodhpur, Rajasthan"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "India's Aviation Capital of Royalty" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "a",
                    {
                      href: "https://maps.google.com/?q=Jodhpur,Rajasthan",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: "text-[#D4AF37] text-xs uppercase tracking-widest hover:underline relative z-10",
                      "data-ocid": "contact.map_link",
                      children: "View on Google Maps →"
                    }
                  )
                ] })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-7", "data-ocid": "contact.hours_card", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-5 h-5 text-[#D4AF37]" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h3",
                  {
                    className: "font-bold text-foreground",
                    style: { fontFamily: '"Playfair Display", serif' },
                    children: "Operating Hours"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [
                { day: "Monday – Friday", hours: "9:00 AM – 8:00 PM IST" },
                {
                  day: "Saturday – Sunday",
                  hours: "10:00 AM – 6:00 PM IST"
                },
                { day: "Emergency / WhatsApp", hours: "24/7 Available" }
              ].map((slot) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex justify-between items-center py-2 border-b border-white/5 last:border-0",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm", children: slot.day }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: `text-sm font-medium ${slot.day.includes("Emergency") ? "text-[#D4AF37]" : "text-foreground"}`,
                        children: slot.hours
                      }
                    )
                  ]
                },
                slot.day
              )) })
            ] })
          ]
        }
      )
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TestimonialsSection, { backgroundColor: "#070707" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-16 bg-[#111111]",
        "data-ocid": "contact.related_services",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "h2",
            {
              className: "text-2xl font-bold mb-8 text-center",
              style: { fontFamily: '"Playfair Display", serif' },
              children: [
                "Explore ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gold-gradient-text", children: "More" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap justify-center gap-4 max-w-3xl mx-auto", children: [
            { label: "Our Services", href: "/services" },
            { label: "About Us", href: "/about" },
            { label: "Popular Routes", href: "/popular-routes" },
            { label: "Back to Home", href: "/" }
          ].map((link) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: link.href,
              className: "px-6 py-2.5 rounded-full border border-[#D4AF37]/30 text-[#D4AF37] text-sm uppercase tracking-widest hover:bg-[#D4AF37]/10 transition-smooth",
              "data-ocid": `contact.related_link.${link.label.toLowerCase().replace(/[^a-z0-9]+/g, "_")}`,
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
      "Sky Charter India works with independent operator partners across India. Aircraft availability, routing, scheduling, and pricing are subject to operator confirmation and operational approvals. We are not an airline and do not operate aircraft directly."
    ] }) }) }) })
  ] });
}
export {
  ContactPage as default
};
