import { c as createLucideIcon, j as jsxRuntimeExports, b as cn, H as Helmet } from "./index-DfXKYmCk.js";
import { S as Slot } from "./index-vIgsDaOx.js";
import { C as ChevronRight } from "./chevron-right-BZuSxCRJ.js";
import { a as createBreadcrumbSchema } from "./seoSchemas-CzKfVfaT.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]];
const ChevronDown = createLucideIcon("chevron-down", __iconNode);
function Breadcrumb({ ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { "aria-label": "breadcrumb", "data-slot": "breadcrumb", ...props });
}
function BreadcrumbList({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "ol",
    {
      "data-slot": "breadcrumb-list",
      className: cn(
        "text-muted-foreground flex flex-wrap items-center gap-1.5 text-sm break-words sm:gap-2.5",
        className
      ),
      ...props
    }
  );
}
function BreadcrumbItem({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "li",
    {
      "data-slot": "breadcrumb-item",
      className: cn("inline-flex items-center gap-1.5", className),
      ...props
    }
  );
}
function BreadcrumbLink({
  asChild,
  className,
  ...props
}) {
  const Comp = asChild ? Slot : "a";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Comp,
    {
      "data-slot": "breadcrumb-link",
      className: cn("hover:text-foreground transition-colors", className),
      ...props
    }
  );
}
function BreadcrumbPage({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      "data-slot": "breadcrumb-page",
      "aria-disabled": "true",
      "aria-current": "page",
      className: cn("text-foreground font-normal", className),
      ...props
    }
  );
}
function BreadcrumbSeparator({
  children,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "li",
    {
      "data-slot": "breadcrumb-separator",
      role: "presentation",
      "aria-hidden": "true",
      className: cn("[&>svg]:size-3.5", className),
      ...props,
      children: children ?? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, {})
    }
  );
}
const BASE_URL = "https://skycharterindia.com";
function PageBreadcrumb({
  items,
  skipSchema = false
}) {
  const allItems = [{ label: "Home", href: "/" }, ...items];
  const schemaItems = allItems.map((item) => ({
    name: item.label,
    url: item.href ? `${BASE_URL}${item.href === "/" ? "" : item.href}` : BASE_URL
  }));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    !skipSchema && /* @__PURE__ */ jsxRuntimeExports.jsx(Helmet, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("script", { type: "application/ld+json", children: JSON.stringify(createBreadcrumbSchema(schemaItems)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "nav",
      {
        "aria-label": "Breadcrumb",
        className: "px-6 py-3 border-b border-white/5 bg-[#111111]/60",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-6xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(BreadcrumbList, { className: "flex-wrap gap-y-1", children: allItems.map((item, index) => {
          const isLast = index === allItems.length - 1;
          return /* @__PURE__ */ jsxRuntimeExports.jsx(BreadcrumbItem, { children: !isLast ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              BreadcrumbLink,
              {
                href: item.href ?? "/",
                className: "font-ui text-xs text-white/40 hover:text-[#D4AF37] transition-colors duration-200",
                children: item.label
              }
            ),
            index < allItems.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(BreadcrumbSeparator, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3 h-3 text-[#D4AF37]/50" }) })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(BreadcrumbPage, { className: "font-ui text-xs text-[#D4AF37]/80 font-medium", children: item.label }) }, `${item.label}-${index}`);
        }) }) }) })
      }
    )
  ] });
}
export {
  ChevronDown as C,
  PageBreadcrumb as P
};
