import { j as jsxRuntimeExports, H as Helmet } from "./index-DfXKYmCk.js";
const DEFAULT_OG_IMAGE = "https://skycharterindia.com/og-image.jpg";
const SITE_NAME = "Sky Charter India";
function SeoHead({
  title,
  description,
  keywords,
  canonicalUrl,
  ogImage = DEFAULT_OG_IMAGE,
  ogType = "website",
  schema
}) {
  const schemaArray = schema ? Array.isArray(schema) ? schema : [schema] : [];
  const absoluteOgImage = ogImage.startsWith("http") ? ogImage : `https://skycharterindia.com${ogImage}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Helmet, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("title", { children: title }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("meta", { name: "description", content: description }),
    keywords && /* @__PURE__ */ jsxRuntimeExports.jsx("meta", { name: "keywords", content: keywords }),
    canonicalUrl && /* @__PURE__ */ jsxRuntimeExports.jsx("link", { rel: "canonical", href: canonicalUrl }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("meta", { name: "robots", content: "index, follow" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("meta", { property: "og:title", content: title }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("meta", { property: "og:description", content: description }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("meta", { property: "og:type", content: ogType }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("meta", { property: "og:image", content: absoluteOgImage }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("meta", { property: "og:image:width", content: "1200" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("meta", { property: "og:image:height", content: "630" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("meta", { property: "og:site_name", content: SITE_NAME }),
    canonicalUrl && /* @__PURE__ */ jsxRuntimeExports.jsx("meta", { property: "og:url", content: canonicalUrl }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("meta", { name: "twitter:card", content: "summary_large_image" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("meta", { name: "twitter:title", content: title }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("meta", { name: "twitter:description", content: description }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("meta", { name: "twitter:image", content: absoluteOgImage }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("meta", { name: "twitter:site", content: "@skychartervip" }),
    schemaArray.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "script",
      {
        type: "application/ld+json",
        children: JSON.stringify(s)
      },
      s["@type"] ?? JSON.stringify(s).slice(0, 40)
    ))
  ] });
}
export {
  SeoHead as S
};
