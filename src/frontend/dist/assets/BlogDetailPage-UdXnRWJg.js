import { c as createLucideIcon, u as useParams, j as jsxRuntimeExports, L as Link } from "./index-DfXKYmCk.js";
import { B as Badge } from "./badge-B6slAK_f.js";
import { S as Skeleton } from "./skeleton-TDIouSLq.js";
import { b as useGetBlogPost, a as useGetBlogPosts } from "./useQueries-CiBzo4ND.js";
import { m as motion } from "./proxy-JG9nugDj.js";
import { C as Calendar, A as ArrowRight } from "./calendar-BC7d5Q_n.js";
import { U as User } from "./user-DSKH4ppD.js";
import "./index-vIgsDaOx.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", __iconNode);
const CATEGORY_COLORS = {
  "Private Jet Guides": "#4A90D9",
  "Helicopter Tourism": "#7B68EE",
  "Wedding Aviation": "#E8A0BF",
  "Rajasthan Luxury Travel": "#D4AF37",
  "Aviation Insights": "#5CBA7A"
};
function ArticleSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "blog_detail.loading_state", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-32 bg-white/10" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full bg-white/10" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-3/4 bg-white/10" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-24 bg-white/10" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-24 bg-white/10" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-px w-full bg-white/10" }),
    [
      { id: "sk-a", w: 85 },
      { id: "sk-b", w: 90 },
      { id: "sk-c", w: 95 },
      { id: "sk-d", w: 85 },
      { id: "sk-e", w: 90 }
    ].map(({ id, w }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      Skeleton,
      {
        className: "h-4 bg-white/10",
        style: { width: `${w}%` }
      },
      id
    ))
  ] });
}
function BlogDetailPage() {
  const { id } = useParams({ strict: false });
  const postId = BigInt(id ?? "0");
  const { data: post, isLoading } = useGetBlogPost(postId);
  const { data: allPosts } = useGetBlogPosts();
  const related = (allPosts == null ? void 0 : allPosts.filter((p) => p.id !== postId).slice(0, 3)) ?? [];
  const color = post ? CATEGORY_COLORS[post.category] || "#D4AF37" : "#D4AF37";
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-[#070707]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-6 py-20 max-w-4xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, x: -20 },
        animate: { opacity: 1, x: 0 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: "/blog",
            className: "inline-flex items-center gap-2 text-muted-foreground hover:text-[#D4AF37] transition-smooth text-sm uppercase tracking-wider mb-12",
            "data-ocid": "blog_detail.back_link",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
              " Back to Insights"
            ]
          }
        )
      }
    ),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(ArticleSkeleton, {}) : !post ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        className: "text-center py-32",
        "data-ocid": "blog_detail.error_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xl mb-6", children: "Article not found." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/blog",
              className: "text-[#D4AF37] hover:underline text-sm uppercase tracking-widest",
              children: "Browse all articles"
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.article,
      {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.7 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "inline-block text-xs px-4 py-1.5 rounded-full font-medium uppercase tracking-wider mb-8",
              style: {
                background: `${color}18`,
                color,
                border: `1px solid ${color}30`
              },
              children: post.category
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h1",
            {
              className: "text-4xl md:text-6xl font-bold text-foreground leading-tight mb-8",
              style: { fontFamily: '"Playfair Display", serif' },
              children: post.title
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-6 mb-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-4 h-4 text-[#D4AF37]/60" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: post.publishDate })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-4 h-4 text-[#D4AF37]/60" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Sky Charter India Editorial" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37] text-xs", children: post.category })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-px w-full mb-10",
              style: {
                background: "linear-gradient(90deg, #D4AF37, transparent)"
              }
            }
          ),
          post.excerpt && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg text-foreground/80 leading-relaxed mb-8 font-medium border-l-2 border-[#D4AF37]/50 pl-6", children: post.excerpt }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "prose prose-invert max-w-none", children: post.content.split("\n\n").map((paragraph) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-foreground/80 leading-relaxed mb-6 text-base",
              children: paragraph
            },
            paragraph.slice(0, 30) || Math.random().toString()
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-8 border-[#D4AF37]/20 mt-16 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-4 text-sm uppercase tracking-wider", children: "Interested in our services?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: "https://wa.me/918000978809",
                target: "_blank",
                rel: "noopener noreferrer",
                className: "inline-flex items-center gap-2 px-8 py-3 rounded-full text-sm font-semibold uppercase tracking-widest transition-smooth",
                style: {
                  background: "linear-gradient(135deg, #D4AF37, #F5D37A, #D4AF37)",
                  color: "#070707"
                },
                "data-ocid": "blog_detail.whatsapp_cta",
                children: "WhatsApp Now"
              }
            )
          ] })
        ]
      }
    ),
    related.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mt-24", "data-ocid": "blog_detail.related_section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "h2",
        {
          className: "text-2xl font-bold mb-8",
          style: { fontFamily: '"Playfair Display", serif' },
          children: [
            "Related ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gold-gradient-text", children: "Insights" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: related.map((article, i) => {
        const c = CATEGORY_COLORS[article.category] || "#D4AF37";
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { delay: i * 0.1 },
            className: "glass-card p-6 hover:border-[#D4AF37]/30 transition-smooth group",
            "data-ocid": `blog_detail.related.${i + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "text-xs px-2.5 py-1 rounded-full font-medium uppercase tracking-wider mb-3 inline-block",
                  style: {
                    background: `${c}18`,
                    color: c,
                    border: `1px solid ${c}30`
                  },
                  children: article.category
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "h3",
                {
                  className: "font-bold text-foreground mb-3 leading-snug group-hover:text-[#D4AF37] transition-smooth",
                  style: { fontFamily: '"Playfair Display", serif' },
                  children: article.title
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Link,
                {
                  to: "/blog/$id",
                  params: { id: article.id.toString() },
                  className: "inline-flex items-center gap-1 text-[#D4AF37]/70 text-xs uppercase tracking-widest hover:text-[#D4AF37] transition-smooth",
                  "data-ocid": `blog_detail.related_link.${i + 1}`,
                  children: [
                    "Read ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3 h-3" })
                  ]
                }
              )
            ]
          },
          article.id.toString()
        );
      }) })
    ] })
  ] }) });
}
export {
  BlogDetailPage as default
};
