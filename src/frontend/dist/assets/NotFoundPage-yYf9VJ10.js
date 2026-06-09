import { c as createLucideIcon, j as jsxRuntimeExports, S as SeoHead, L as Link, A as ArrowRight } from "./index-BEKz0ZSZ.js";
import { P as Plane } from "./plane-BF_kR-7m.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
  [
    "path",
    {
      d: "M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
      key: "1d0kgt"
    }
  ]
];
const House = createLucideIcon("house", __iconNode);
const GOLD = "#D4AF37";
const quickLinks = [
  { label: "Home", path: "/" },
  { label: "Private Jets", path: "/private-jets" },
  { label: "Services", path: "/services" },
  { label: "Helicopters", path: "/helicopters" },
  { label: "Contact", path: "/contact" }
];
function NotFoundPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SeoHead,
      {
        title: "Page Not Found | Sky Charter India",
        description: "The page you are looking for does not exist. Explore Sky Charter India's premium aviation services.",
        canonicalUrl: "https://skycharterindia.com/404"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("meta", { name: "robots", content: "noindex, nofollow" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative min-h-[80vh] flex items-center justify-center bg-[#070707] overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10 pointer-events-none",
          role: "img",
          "aria-label": "Sky Charter India — page not found, return to India's premium private jet and helicopter booking marketplace",
          style: {
            background: `radial-gradient(circle, ${GOLD} 0%, transparent 70%)`
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 text-center px-6 max-w-2xl mx-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center mb-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-20 h-20 rounded-full flex items-center justify-center border",
            style: { borderColor: `${GOLD}40` },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plane, { className: "w-10 h-10", style: { color: GOLD } })
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "h1",
          {
            className: "font-display text-8xl md:text-9xl font-bold tracking-tight mb-4",
            style: { color: GOLD },
            children: "404"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl md:text-3xl text-white mb-4", children: "Page Not Found" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 font-body text-base md:text-lg max-w-md mx-auto mb-10 leading-relaxed", children: "The page you are looking for may have been moved or no longer exists. Let us guide you back to luxury aviation." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: "/",
            className: "inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-body text-sm font-semibold tracking-wide uppercase transition-all duration-300 hover:scale-105",
            style: {
              background: `linear-gradient(135deg, ${GOLD}, #F5D37A, ${GOLD})`,
              color: "#070707"
            },
            "data-ocid": "notfound.home_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(House, { className: "w-4 h-4" }),
              "Back to Home"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-12 flex flex-wrap items-center justify-center gap-4", children: quickLinks.map((link) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: link.path,
            className: "group inline-flex items-center gap-1.5 text-sm font-body text-white/50 hover:text-white transition-colors duration-200",
            "data-ocid": `notfound.link.${link.label.toLowerCase().replace(/\s+/g, "_")}`,
            children: [
              link.label,
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" })
            ]
          },
          link.path
        )) })
      ] })
    ] })
  ] });
}
export {
  NotFoundPage as default
};
