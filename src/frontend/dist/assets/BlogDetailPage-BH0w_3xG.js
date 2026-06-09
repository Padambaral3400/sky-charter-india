import { c as createLucideIcon, t as useParams, v as useGetBlogPost, w as useRelatedPosts, x as useIncrementViewCount, r as reactExports, i as createBreadcrumbSchema, y as generateArticleSchema, j as jsxRuntimeExports, S as SeoHead, m as motion, L as Link, P as PageBreadcrumb, s as Calendar, h as Clock, B as Badge, T as Tag, A as ArrowRight, q as Skeleton } from "./index-BEKz0ZSZ.js";
import { U as User } from "./user-DeOB9MBs.js";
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
  const { data: relatedPosts } = useRelatedPosts(postId, 3);
  const incrementView = useIncrementViewCount();
  reactExports.useEffect(() => {
    if (postId > 0n) {
      incrementView.mutate(postId);
    }
  }, [postId, incrementView]);
  const related = relatedPosts ?? [];
  const color = post ? CATEGORY_COLORS[post.category] || "#D4AF37" : "#D4AF37";
  const canonicalUrl = post ? `https://skycharterindia.com/blog/${post.id.toString()}` : "https://skycharterindia.com/blog";
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Home", url: "https://skycharterindia.com/" },
    { name: "Blog", url: "https://skycharterindia.com/blog" },
    ...post ? [
      {
        name: post.title,
        url: canonicalUrl
      }
    ] : []
  ]);
  const articleSchema = post ? generateArticleSchema(
    {
      title: post.title,
      authorName: post.authorName,
      publishDate: post.publishDate,
      updatedAt: post.updatedAt,
      imageUrl: post.imageUrl,
      excerpt: post.excerpt,
      slug: post.slug
    },
    "https://skycharterindia.com"
  ) : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-[#070707]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SeoHead,
      {
        title: post ? `${post.title} | Sky Charter India Blog` : "Blog | Sky Charter India",
        description: (post == null ? void 0 : post.excerpt) || "Aviation insights, luxury travel guides, and charter expertise from Sky Charter India.",
        canonicalUrl,
        schema: articleSchema ? [breadcrumbSchema, articleSchema] : [breadcrumbSchema],
        ogImage: post == null ? void 0 : post.imageUrl
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-6 py-20 max-w-4xl", children: [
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
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        PageBreadcrumb,
        {
          items: [
            { label: "Home", href: "/" },
            { label: "Blog", href: "/blog" },
            ...post ? [{ label: post.title }] : []
          ],
          skipSchema: true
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
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: post.authorName || "Sky Charter India Editorial" })
              ] }),
              post.readingTimeMinutes > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-[#D4AF37] text-xs uppercase tracking-wider px-3 py-1 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  post.readingTimeMinutes,
                  " min read"
                ] })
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
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "prose prose-invert max-w-none", children: post.content.split("\n\n").map((paragraph, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-foreground/80 leading-relaxed mb-6 text-base",
                children: paragraph
              },
              `para-${idx}-${paragraph.slice(0, 10)}`
            )) }),
            post.tags.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 flex flex-wrap items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "w-4 h-4 text-[#D4AF37]/60 mr-1" }),
              post.tags.map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "text-xs px-3 py-1 rounded-full border border-[#D4AF37]/30 text-[#D4AF37] bg-[#D4AF37]/10 uppercase tracking-wider",
                  children: tag
                },
                tag
              ))
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-12 pt-8 border-t border-[#D4AF37]/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-5 h-5 text-[#D4AF37]" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-semibold text-sm", children: post.authorName || "Sky Charter India Editorial" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1 leading-relaxed", children: post.authorBio || "Aviation insights and luxury travel expertise from India's premium private jet and helicopter booking marketplace." })
              ] })
            ] }) }),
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
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "section",
        {
          className: "mt-16 py-10 border-t border-white/5",
          "data-ocid": "blog_detail.quick_links",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "h2",
              {
                className: "text-xl font-bold mb-6 text-center",
                style: { fontFamily: '"Playfair Display", serif' },
                children: [
                  "Explore ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gold-gradient-text", children: "More" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap justify-center gap-3", children: [
              { label: "All Insights", href: "/blog" },
              { label: "Our Services", href: "/private-jets" },
              { label: "Back to Home", href: "/" }
            ].map((link) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: link.href,
                className: "px-5 py-2 rounded-full border border-[#D4AF37]/30 text-[#D4AF37] text-xs uppercase tracking-widest hover:bg-[#D4AF37]/10 transition-smooth",
                "data-ocid": `blog_detail.quick_link.${link.label.toLowerCase().replace(/[^a-z0-9]+/g, "_")}`,
                children: link.label
              },
              link.href
            )) })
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
    ] })
  ] });
}
export {
  BlogDetailPage as default
};
