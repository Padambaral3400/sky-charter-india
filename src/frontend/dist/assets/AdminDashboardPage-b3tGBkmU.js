import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, A as AvailabilityStatus, i as useInternetIdentity, k as Role, I as InquiryStatus, O as OperatorStatus } from "./index-DfXKYmCk.js";
import { a as useGetBlogPosts, k as useCreateBlogPost, l as useUpdateBlogPost, m as useDeleteBlogPost, n as useGetEmptyLegDeals, o as useCreateEmptyLegDeal, p as useUpdateEmptyLegDeal, q as useDeleteEmptyLegDeal, f as useGetMyRole, r as useResetAndClaimAdmin, g as useGetAllInquiries, s as useGetOperators, t as useUpdateInquiryStatus, v as useUpdateOperatorStatus } from "./useQueries-CiBzo4ND.js";
import { F as FileText } from "./file-text-BSo2gfeA.js";
import { S as Skeleton } from "./skeleton-TDIouSLq.js";
import { S as Shield } from "./shield-BzxCSt1B.js";
import { P as Plane } from "./plane-B74ovgcU.js";
import { B as Briefcase, S as Settings } from "./settings-BvyNNEbi.js";
import { U as Users } from "./users-BjmEbYmk.js";
import { C as ChartColumn } from "./chart-column-DLHIrIGu.js";
import { L as LogIn } from "./log-in-BTamsmry.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
];
const Plus = createLucideIcon("plus", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7", key: "1m0v6g" }],
  [
    "path",
    {
      d: "M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z",
      key: "ohrbg2"
    }
  ]
];
const SquarePen = createLucideIcon("square-pen", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
];
const Trash2 = createLucideIcon("trash-2", __iconNode);
const CATEGORIES = [
  "Private Jet Guides",
  "Helicopter Tourism",
  "Wedding Aviation",
  "Rajasthan Luxury Travel",
  "Aviation Insights"
];
const EMPTY_DRAFT = {
  title: "",
  excerpt: "",
  content: "",
  category: CATEGORIES[0],
  publishDate: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
  isPublished: false,
  seoTitle: "",
  seoDescription: ""
};
function FieldLabel({
  htmlFor,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "label",
    {
      htmlFor,
      className: "block text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/80 mb-1.5",
      children
    }
  );
}
function FieldInput({
  ocid,
  id,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "input",
    {
      id,
      "data-ocid": ocid,
      className: "w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-luxury-gold/60 transition-colors font-ui",
      ...props
    }
  );
}
function AdminBlogCMS() {
  const { data: posts = [], isLoading } = useGetBlogPosts();
  const createMutation = useCreateBlogPost();
  const updateMutation = useUpdateBlogPost();
  const deleteMutation = useDeleteBlogPost();
  const [showForm, setShowForm] = reactExports.useState(false);
  const [editId, setEditId] = reactExports.useState(null);
  const [draft, setDraft] = reactExports.useState(EMPTY_DRAFT);
  const set = (field) => (e) => setDraft((p) => ({ ...p, [field]: e.target.value }));
  const openNew = () => {
    setDraft(EMPTY_DRAFT);
    setEditId(null);
    setShowForm(true);
  };
  const openEdit = (post) => {
    setDraft({
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      category: post.category,
      publishDate: post.publishDate,
      isPublished: post.isPublished,
      seoTitle: post.seoMeta.metaTitle ?? "",
      seoDescription: post.seoMeta.metaDescription ?? ""
    });
    setEditId(post.id);
    setShowForm(true);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const args = {
      title: draft.title,
      excerpt: draft.excerpt,
      content: draft.content,
      category: draft.category,
      publishDate: draft.publishDate,
      isPublished: draft.isPublished,
      seoMeta: {
        metaTitle: draft.seoTitle,
        metaDescription: draft.seoDescription
      }
    };
    if (editId !== null) {
      updateMutation.mutate(
        { id: editId, args },
        { onSuccess: () => setShowForm(false) }
      );
    } else {
      createMutation.mutate(args, { onSuccess: () => setShowForm(false) });
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "admin.blog_section", className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", {}),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: openNew,
          "data-ocid": "admin.blog.new_post_button",
          className: "btn-gold flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3.5 h-3.5" }),
            "New Article"
          ]
        }
      )
    ] }),
    showForm && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-6 space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold text-white", children: editId !== null ? "Edit Article" : "New Article" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FieldLabel, { htmlFor: "blog-title", children: "Title" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              FieldInput,
              {
                id: "blog-title",
                ocid: "admin.blog.title_input",
                type: "text",
                value: draft.title,
                onChange: set("title"),
                required: true
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FieldLabel, { htmlFor: "blog-category", children: "Category" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "select",
              {
                id: "blog-category",
                value: draft.category,
                onChange: set("category"),
                "data-ocid": "admin.blog.category_select",
                className: "w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-luxury-gold/60 transition-colors font-ui",
                style: { backgroundColor: "#111111" },
                children: CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "option",
                  {
                    value: c,
                    style: { backgroundColor: "#111111" },
                    children: c
                  },
                  c
                ))
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FieldLabel, { htmlFor: "blog-publish-date", children: "Publish Date" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              FieldInput,
              {
                id: "blog-publish-date",
                ocid: "admin.blog.date_input",
                type: "date",
                value: draft.publishDate,
                onChange: set("publishDate"),
                required: true
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 pt-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "checkbox",
                id: "isPublished",
                checked: draft.isPublished,
                onChange: (e) => setDraft((p) => ({ ...p, isPublished: e.target.checked })),
                "data-ocid": "admin.blog.published_toggle",
                className: "w-4 h-4 accent-luxury-gold"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "isPublished",
                className: "text-white/70 text-sm font-ui",
                children: "Published"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FieldLabel, { htmlFor: "blog-excerpt", children: "Excerpt" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "textarea",
            {
              id: "blog-excerpt",
              value: draft.excerpt,
              onChange: set("excerpt"),
              rows: 2,
              "data-ocid": "admin.blog.excerpt_textarea",
              className: "w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-luxury-gold/60 transition-colors font-ui resize-none",
              required: true
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FieldLabel, { htmlFor: "blog-content", children: "Content" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "textarea",
            {
              id: "blog-content",
              value: draft.content,
              onChange: set("content"),
              rows: 8,
              "data-ocid": "admin.blog.content_textarea",
              className: "w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-luxury-gold/60 transition-colors font-ui resize-none",
              required: true
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FieldLabel, { htmlFor: "blog-seo-title", children: "SEO Meta Title" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              FieldInput,
              {
                id: "blog-seo-title",
                ocid: "admin.blog.seo_title_input",
                type: "text",
                value: draft.seoTitle,
                onChange: set("seoTitle")
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FieldLabel, { htmlFor: "blog-seo-desc", children: "SEO Meta Description" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              FieldInput,
              {
                id: "blog-seo-desc",
                ocid: "admin.blog.seo_desc_input",
                type: "text",
                value: draft.seoDescription,
                onChange: set("seoDescription")
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setShowForm(false),
              "data-ocid": "admin.blog.cancel_button",
              className: "flex-1 btn-gold-outline py-2.5 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "submit",
              disabled: createMutation.isPending || updateMutation.isPending,
              "data-ocid": "admin.blog.save_button",
              className: "flex-1 btn-gold py-2.5 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider disabled:opacity-50",
              children: createMutation.isPending || updateMutation.isPending ? "Saving…" : editId !== null ? "Update" : "Publish"
            }
          )
        ] })
      ] })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-14 bg-white/5 rounded-xl animate-pulse" }, n)) }) : posts.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "admin.blog.empty_state",
        className: "glass-card p-10 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-10 h-10 text-luxury-gold/40 mx-auto mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-lg text-white", children: "No articles yet" })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full min-w-[600px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-white/10", children: ["Title", "Category", "Date", "Status", "Actions"].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "th",
        {
          className: "px-4 py-3 text-left text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/60",
          children: h
        },
        h
      )) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: posts.map((post, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "tr",
        {
          "data-ocid": `admin.blog.post.item.${idx + 1}`,
          className: "border-t border-white/5 hover:bg-white/[0.02] transition-colors",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-white text-sm font-ui max-w-[200px] truncate", children: post.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-white/60 text-xs font-ui", children: post.category }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-white/60 text-xs font-ui", children: post.publishDate }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `px-2 py-0.5 rounded-full text-[10px] font-ui font-semibold border ${post.isPublished ? "bg-green-500/15 text-green-400 border-green-500/30" : "bg-white/5 text-white/40 border-white/10"}`,
                children: post.isPublished ? "Published" : "Draft"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => openEdit(post),
                  "data-ocid": `admin.blog.edit_button.${idx + 1}`,
                  className: "text-luxury-gold hover:opacity-70 transition-opacity",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SquarePen, { className: "w-3.5 h-3.5" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => updateMutation.mutate({
                    id: post.id,
                    args: { isPublished: !post.isPublished }
                  }),
                  "data-ocid": `admin.blog.toggle_publish.${idx + 1}`,
                  className: "text-white/40 hover:text-white transition-colors text-[10px] font-ui",
                  children: post.isPublished ? "Unpublish" : "Publish"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => deleteMutation.mutate(post.id),
                  "data-ocid": `admin.blog.delete_button.${idx + 1}`,
                  className: "text-red-400/60 hover:text-red-400 transition-colors",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
                }
              )
            ] }) })
          ]
        },
        post.id.toString()
      )) })
    ] }) })
  ] });
}
const EMPTY_FORM = {
  route: "",
  aircraftCategory: "Midsize Jet",
  departureWindow: "",
  availabilityStatus: AvailabilityStatus.available
};
const STATUS_OPTS = [
  AvailabilityStatus.available,
  AvailabilityStatus.reserved,
  AvailabilityStatus.sold
];
const STATUS_COLORS$1 = {
  available: "bg-green-500/15 text-green-400 border-green-500/30",
  reserved: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
  sold: "bg-red-500/15 text-red-400 border-red-500/30"
};
function AdminEmptyLegManager() {
  const { data: deals = [], isLoading } = useGetEmptyLegDeals();
  const createMutation = useCreateEmptyLegDeal();
  const updateMutation = useUpdateEmptyLegDeal();
  const deleteMutation = useDeleteEmptyLegDeal();
  const [showForm, setShowForm] = reactExports.useState(false);
  const [editId, setEditId] = reactExports.useState(null);
  const [form, setForm] = reactExports.useState(EMPTY_FORM);
  const set = (field) => (e) => setForm((p) => ({ ...p, [field]: e.target.value }));
  const openEdit = (deal) => {
    setForm({
      route: deal.route,
      aircraftCategory: deal.aircraftCategory,
      departureWindow: deal.departureWindow,
      availabilityStatus: deal.availabilityStatus
    });
    setEditId(deal.id);
    setShowForm(true);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (editId !== null) {
      updateMutation.mutate(
        { id: editId, args: form },
        {
          onSuccess: () => {
            setShowForm(false);
            setEditId(null);
          }
        }
      );
    } else {
      createMutation.mutate(form, { onSuccess: () => setShowForm(false) });
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "admin.empty_legs_section", className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", {}),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => {
            setForm(EMPTY_FORM);
            setEditId(null);
            setShowForm(true);
          },
          "data-ocid": "admin.empty_legs.new_button",
          className: "btn-gold flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3.5 h-3.5" }),
            "Add Deal"
          ]
        }
      )
    ] }),
    showForm && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold text-white mb-4", children: editId !== null ? "Edit Deal" : "New Empty Leg Deal" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "form",
        {
          onSubmit: handleSubmit,
          className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "el-route",
                  className: "block text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/80 mb-1.5",
                  children: "Route"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "el-route",
                  type: "text",
                  value: form.route,
                  onChange: set("route"),
                  placeholder: "Delhi → Mumbai",
                  "data-ocid": "admin.empty_legs.route_input",
                  className: "w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-luxury-gold/60 transition-colors font-ui",
                  required: true
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "el-aircraft",
                  className: "block text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/80 mb-1.5",
                  children: "Aircraft Category"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "el-aircraft",
                  type: "text",
                  value: form.aircraftCategory,
                  onChange: set("aircraftCategory"),
                  "data-ocid": "admin.empty_legs.aircraft_input",
                  className: "w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-luxury-gold/60 transition-colors font-ui",
                  required: true
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "el-departure-window",
                  className: "block text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/80 mb-1.5",
                  children: "Departure Window"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "el-departure-window",
                  type: "text",
                  value: form.departureWindow,
                  onChange: set("departureWindow"),
                  placeholder: "Jun 15 – Jun 20, 2026",
                  "data-ocid": "admin.empty_legs.window_input",
                  className: "w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-luxury-gold/60 transition-colors font-ui",
                  required: true
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "el-status",
                  className: "block text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/80 mb-1.5",
                  children: "Availability Status"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "select",
                {
                  id: "el-status",
                  value: form.availabilityStatus,
                  onChange: set("availabilityStatus"),
                  "data-ocid": "admin.empty_legs.status_select",
                  className: "w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-luxury-gold/60 transition-colors font-ui",
                  style: { backgroundColor: "#111111" },
                  children: STATUS_OPTS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "option",
                    {
                      value: s,
                      style: { backgroundColor: "#111111" },
                      children: s
                    },
                    s
                  ))
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sm:col-span-2 flex gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setShowForm(false),
                  "data-ocid": "admin.empty_legs.cancel_button",
                  className: "flex-1 btn-gold-outline py-2.5 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider",
                  children: "Cancel"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "submit",
                  disabled: createMutation.isPending || updateMutation.isPending,
                  "data-ocid": "admin.empty_legs.save_button",
                  className: "flex-1 btn-gold py-2.5 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider disabled:opacity-50",
                  children: createMutation.isPending || updateMutation.isPending ? "Saving…" : "Save Deal"
                }
              )
            ] })
          ]
        }
      )
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-14 bg-white/5 rounded-xl animate-pulse" }, n)) }) : deals.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "admin.empty_legs.empty_state",
        className: "glass-card p-10 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-lg text-white", children: "No empty leg deals" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/40 text-sm font-ui mt-2", children: "Create deals to display on the public Empty Leg Deals page." })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full min-w-[600px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-white/10", children: [
        "Route",
        "Aircraft",
        "Departure Window",
        "Status",
        "Actions"
      ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "th",
        {
          className: "px-4 py-3 text-left text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/60",
          children: h
        },
        h
      )) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: deals.map((deal, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "tr",
        {
          "data-ocid": `admin.empty_leg.item.${idx + 1}`,
          className: "border-t border-white/5 hover:bg-white/[0.02] transition-colors",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-white text-sm font-ui", children: deal.route }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-white/60 text-xs font-ui", children: deal.aircraftCategory }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-white/60 text-xs font-ui", children: deal.departureWindow }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `px-2.5 py-0.5 rounded-full text-[10px] font-ui font-semibold border ${STATUS_COLORS$1[deal.availabilityStatus] ?? "bg-white/5 text-white/40 border-white/10"}`,
                children: deal.availabilityStatus
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => openEdit(deal),
                  "data-ocid": `admin.empty_leg.edit_button.${idx + 1}`,
                  className: "text-luxury-gold hover:opacity-70 transition-opacity",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SquarePen, { className: "w-3.5 h-3.5" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => deleteMutation.mutate(deal.id),
                  "data-ocid": `admin.empty_leg.delete_button.${idx + 1}`,
                  className: "text-red-400/60 hover:text-red-400 transition-colors",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
                }
              )
            ] }) })
          ]
        },
        deal.id.toString()
      )) })
    ] }) })
  ] });
}
const STATUS_COLORS = {
  pending: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
  quoted: "bg-blue-500/15 text-blue-400 border-blue-500/30",
  confirmed: "bg-green-500/15 text-green-400 border-green-500/30",
  completed: "bg-luxury-gold/15 text-luxury-gold border-luxury-gold/30",
  cancelled: "bg-red-500/15 text-red-400 border-red-500/30"
};
function StatusBadge({ status }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: `inline-flex px-2 py-0.5 rounded-full text-[10px] font-ui font-semibold uppercase tracking-wider border ${STATUS_COLORS[status] ?? "bg-white/10 text-white/60 border-white/20"}`,
      children: status
    }
  );
}
function StatCard({
  label,
  value,
  sub
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-luxury-gold text-[10px] font-ui font-semibold uppercase tracking-widest mb-1", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-3xl font-bold text-white", children: value }),
    sub && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/40 text-xs font-ui mt-1", children: sub })
  ] });
}
function LoginPrompt({ onLogin }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "min-h-screen flex items-center justify-center",
      style: { backgroundColor: "#070707" },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-6 max-w-md px-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full gold-gradient-bg flex items-center justify-center mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-9 h-9 text-jet-black" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-white mb-2", children: "Sky Control" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/50 font-ui text-sm", children: "Admin portal. Sign in to continue." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: onLogin,
            "data-ocid": "admin.login_button",
            className: "btn-gold w-full py-4 rounded-xl text-sm font-ui font-bold uppercase tracking-widest flex items-center justify-center gap-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "w-4 h-4" }),
              "Sign In with Internet Identity"
            ]
          }
        )
      ] })
    }
  );
}
function AdminDashboardPage() {
  var _a;
  const { identity, login, loginStatus } = useInternetIdentity();
  const [activeTab, setActiveTab] = reactExports.useState("analytics");
  const [statusFilter, setStatusFilter] = reactExports.useState(
    "all"
  );
  const { data: role, isLoading: roleLoading } = useGetMyRole();
  const resetAndClaimAdmin = useResetAndClaimAdmin();
  const { data: inquiries = [], isLoading: inqLoading } = useGetAllInquiries();
  const { data: operators = [], isLoading: opsLoading } = useGetOperators();
  const updateStatus = useUpdateInquiryStatus();
  const updateOpStatus = useUpdateOperatorStatus();
  if (loginStatus !== "success" || !identity) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(LoginPrompt, { onLogin: login });
  }
  if (roleLoading || role !== Role.admin) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "min-h-screen flex items-center justify-center",
        style: { backgroundColor: "#070707" },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "glass-card p-10 text-center max-w-sm space-y-6",
            "data-ocid": "admin.bootstrap_panel",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full gold-gradient-bg flex items-center justify-center mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-9 h-9 text-jet-black" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-white mb-2", children: "Claim Admin Access" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/50 text-sm font-ui", children: "Click below to claim admin access with your current Internet Identity. Only the authorised administrator can proceed." })
              ] }),
              roleLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 border-2 border-luxury-gold/30 border-t-luxury-gold rounded-full animate-spin mx-auto" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/30 text-xs font-ui mt-3", children: "Checking access…" })
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => resetAndClaimAdmin.mutate(),
                    disabled: resetAndClaimAdmin.isPending,
                    "data-ocid": "admin.claim_admin_button",
                    className: "btn-gold w-full py-4 rounded-xl text-sm font-ui font-bold uppercase tracking-widest flex items-center justify-center gap-2 disabled:opacity-50",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-4 h-4" }),
                      resetAndClaimAdmin.isPending ? "Claiming…" : "Claim Admin Access"
                    ]
                  }
                ),
                resetAndClaimAdmin.isError && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-red-400/70 text-xs font-ui",
                    "data-ocid": "admin.claim_error_state",
                    children: "Failed to claim. Please try again."
                  }
                )
              ] })
            ]
          }
        )
      }
    );
  }
  const filteredInquiries = statusFilter === "all" ? inquiries : inquiries.filter((i) => i.status === statusFilter);
  const customerMap = /* @__PURE__ */ new Map();
  for (const inq of inquiries) {
    const id = inq.customerId.toText();
    customerMap.set(id, (customerMap.get(id) ?? 0) + 1);
  }
  const tabs = [
    {
      id: "analytics",
      label: "Analytics",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "w-4 h-4" })
    },
    {
      id: "inquiries",
      label: "Inquiries",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Plane, { className: "w-4 h-4" })
    },
    {
      id: "operators",
      label: "Operators",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Briefcase, { className: "w-4 h-4" })
    },
    {
      id: "customers",
      label: "Customers",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-4 h-4" })
    },
    { id: "blog", label: "Blog CMS", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-4 h-4" }) },
    {
      id: "emptyLegs",
      label: "Empty Legs",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, { className: "w-4 h-4" })
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen flex",
      style: { backgroundColor: "#070707" },
      "data-ocid": "admin.dashboard",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "aside",
          {
            className: "w-64 shrink-0 hidden md:flex flex-col border-r border-white/10",
            style: { backgroundColor: "#0a0a0a" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 border-b border-luxury-gold/20", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-4 h-4 text-luxury-gold" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-base font-bold gold-gradient-text", children: "Sky Control" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/30 text-[10px] font-ui uppercase tracking-widest", children: "Admin Portal" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "flex-1 p-4 space-y-1", children: tabs.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setActiveTab(tab.id),
                  "data-ocid": `admin.nav_${tab.id}`,
                  className: `w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-ui font-medium transition-all ${activeTab === tab.id ? "gold-gradient-bg text-jet-black" : "text-white/60 hover:text-white hover:bg-white/5"}`,
                  children: [
                    tab.icon,
                    tab.label
                  ]
                },
                tab.id
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 border-t border-white/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/20 text-[10px] font-ui text-center", children: "/admin/sky-control" }) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md:hidden fixed bottom-0 left-0 right-0 z-30 flex border-t border-white/10 bg-jet-black overflow-x-auto scrollbar-none", children: tabs.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setActiveTab(tab.id),
            "data-ocid": `admin.mobile_nav_${tab.id}`,
            className: `shrink-0 flex flex-col items-center px-3 py-2.5 text-[9px] font-ui uppercase tracking-wider gap-1 transition-colors ${activeTab === tab.id ? "text-luxury-gold" : "text-white/40"}`,
            children: [
              tab.icon,
              tab.label.split(" ")[0]
            ]
          },
          tab.id
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "flex-1 min-w-0 p-6 md:p-8 pb-20 md:pb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-luxury-gold text-xs font-ui font-semibold uppercase tracking-widest mb-1", children: "Sky Charter Admin" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-white", children: (_a = tabs.find((t) => t.id === activeTab)) == null ? void 0 : _a.label })
          ] }),
          activeTab === "analytics" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "admin.analytics_section", className: "space-y-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Total Inquiries", value: inquiries.length }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Operators", value: operators.length }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Unique Customers", value: customerMap.size }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatCard,
                {
                  label: "Pending",
                  value: inquiries.filter(
                    (i) => i.status === InquiryStatus.pending
                  ).length,
                  sub: "awaiting response"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base font-semibold text-white mb-4", children: "Inquiry Status Breakdown" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: Object.values(InquiryStatus).map((s) => {
                const count = inquiries.filter(
                  (i) => i.status === s
                ).length;
                const pct = inquiries.length ? Math.round(count / inquiries.length * 100) : 0;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: s }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 bg-white/5 rounded-full h-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "h-1.5 rounded-full gold-gradient-bg transition-all",
                      style: { width: `${pct}%` }
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/60 text-xs font-ui w-8 text-right", children: count })
                ] }, s);
              }) })
            ] })
          ] }),
          activeTab === "inquiries" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "admin.inquiries_section", className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: ["all", ...Object.values(InquiryStatus)].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setStatusFilter(s),
                "data-ocid": `admin.inquiry.filter_${s}`,
                className: `px-3 py-1.5 rounded-lg text-[10px] font-ui font-semibold uppercase tracking-wider border transition-all ${statusFilter === s ? "gold-gradient-bg text-jet-black border-transparent" : "border-white/10 text-white/50 hover:border-white/20"}`,
                children: s
              },
              s
            )) }),
            inqLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 bg-white/5 rounded-xl" }, n)) }) : filteredInquiries.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                "data-ocid": "admin.inquiries.empty_state",
                className: "glass-card p-10 text-center",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plane, { className: "w-10 h-10 text-luxury-gold/30 mx-auto mb-3" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-lg text-white", children: "No inquiries" })
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full min-w-[800px]", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-white/10", children: [
                "Route",
                "Date",
                "Aircraft",
                "Pax",
                "Phone",
                "Status",
                "Update"
              ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "th",
                {
                  className: "px-4 py-3 text-left text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/60",
                  children: h
                },
                h
              )) }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: filteredInquiries.map((inq, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "tr",
                {
                  "data-ocid": `admin.inquiry.item.${idx + 1}`,
                  className: "border-t border-white/5 hover:bg-white/[0.02] transition-colors",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-white text-sm font-ui", children: [
                      inq.from,
                      " → ",
                      inq.to
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-white/60 text-xs font-ui", children: inq.departureDate }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-white/60 text-xs font-ui", children: inq.aircraftType }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-white/60 text-xs font-ui", children: inq.passengers.toString() }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-white/60 text-xs font-ui", children: inq.phone }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: inq.status }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "select",
                      {
                        value: inq.status,
                        onChange: (e) => updateStatus.mutate({
                          id: inq.id,
                          status: e.target.value
                        }),
                        "data-ocid": `admin.inquiry.status_select.${idx + 1}`,
                        className: "px-2 py-1 rounded bg-white/5 border border-white/10 text-white/70 text-[10px] font-ui focus:outline-none focus:border-luxury-gold/40",
                        style: { backgroundColor: "#111111" },
                        children: Object.values(InquiryStatus).map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "option",
                          {
                            value: s,
                            style: { backgroundColor: "#111111" },
                            children: s
                          },
                          s
                        ))
                      }
                    ) })
                  ]
                },
                inq.id.toString()
              )) })
            ] }) })
          ] }),
          activeTab === "operators" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "admin.operators_section", children: opsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 bg-white/5 rounded-xl" }, n)) }) : operators.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": "admin.operators.empty_state",
              className: "glass-card p-10 text-center",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Briefcase, { className: "w-10 h-10 text-luxury-gold/30 mx-auto mb-3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-lg text-white", children: "No operators registered" })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full min-w-[700px]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-white/10", children: [
              "Company",
              "Contact",
              "Email",
              "Phone",
              "Status",
              "Actions"
            ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "th",
              {
                className: "px-4 py-3 text-left text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/60",
                children: h
              },
              h
            )) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: operators.map((op, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                "data-ocid": `admin.operator.item.${idx + 1}`,
                className: "border-t border-white/5 hover:bg-white/[0.02] transition-colors",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-white text-sm font-ui", children: op.companyName }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-white/60 text-xs font-ui", children: op.contactPerson }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-white/60 text-xs font-ui", children: op.email }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-white/60 text-xs font-ui", children: op.phone }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `px-2 py-0.5 rounded-full text-[10px] font-ui font-semibold border ${op.status === "approved" ? "bg-green-500/15 text-green-400 border-green-500/30" : op.status === "suspended" ? "bg-red-500/15 text-red-400 border-red-500/30" : "bg-yellow-500/15 text-yellow-400 border-yellow-500/30"}`,
                      children: op.status
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    op.status !== OperatorStatus.approved && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => updateOpStatus.mutate({
                          id: op.id,
                          status: OperatorStatus.approved
                        }),
                        "data-ocid": `admin.operator.approve_button.${idx + 1}`,
                        className: "text-green-400 text-[10px] font-ui font-semibold hover:opacity-70 transition-opacity uppercase tracking-wider",
                        children: "Approve"
                      }
                    ),
                    op.status !== OperatorStatus.suspended && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => updateOpStatus.mutate({
                          id: op.id,
                          status: OperatorStatus.suspended
                        }),
                        "data-ocid": `admin.operator.suspend_button.${idx + 1}`,
                        className: "text-red-400 text-[10px] font-ui font-semibold hover:opacity-70 transition-opacity uppercase tracking-wider",
                        children: "Suspend"
                      }
                    )
                  ] }) })
                ]
              },
              op.id.toString()
            )) })
          ] }) }) }),
          activeTab === "customers" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "admin.customers_section", children: customerMap.size === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": "admin.customers.empty_state",
              className: "glass-card p-10 text-center",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-10 h-10 text-luxury-gold/30 mx-auto mb-3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-lg text-white", children: "No customers yet" })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-white/10", children: ["Principal ID", "Total Inquiries"].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "th",
              {
                className: "px-4 py-3 text-left text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/60",
                children: h
              },
              h
            )) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: Array.from(customerMap.entries()).map(
              ([principal, count], idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "tr",
                {
                  "data-ocid": `admin.customer.item.${idx + 1}`,
                  className: "border-t border-white/5 hover:bg-white/[0.02] transition-colors",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-white/70 text-xs font-mono", children: principal }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "px-2.5 py-1 rounded-full bg-luxury-gold/15 text-luxury-gold text-xs font-ui font-semibold border border-luxury-gold/30", children: [
                      count,
                      " ",
                      count === 1 ? "inquiry" : "inquiries"
                    ] }) })
                  ]
                },
                principal
              )
            ) })
          ] }) }) }),
          activeTab === "blog" && /* @__PURE__ */ jsxRuntimeExports.jsx(AdminBlogCMS, {}),
          activeTab === "emptyLegs" && /* @__PURE__ */ jsxRuntimeExports.jsx(AdminEmptyLegManager, {})
        ] })
      ]
    }
  );
}
export {
  AdminDashboardPage as default
};
