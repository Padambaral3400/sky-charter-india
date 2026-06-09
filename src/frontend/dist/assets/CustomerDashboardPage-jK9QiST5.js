import { c as createLucideIcon, V as useInternetIdentity, r as reactExports, W as useGetMyInquiries, X as InquiryStatus, j as jsxRuntimeExports, q as Skeleton, h as Clock, Q as ue, Y as useGetMyQuotes } from "./index-BEKz0ZSZ.js";
import { L as LogOut } from "./log-out-BlQbHPwZ.js";
import { P as Plane } from "./plane-BF_kR-7m.js";
import { S as Star } from "./star-eeCR1SlF.js";
import { H as Heart } from "./heart-2g-Jfs7W.js";
import { U as User } from "./user-DeOB9MBs.js";
import { L as LogIn } from "./log-in-CXnf4CHY.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 15V3", key: "m9g1x1" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
];
const Download = createLucideIcon("download", __iconNode);
const WHATSAPP_URL = `https://wa.me/918000978809?text=${encodeURIComponent("Hello, I need assistance with my Sky Charter booking.")}`;
const STATUS_COLORS = {
  pending: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
  quoted: "bg-blue-500/15 text-blue-400 border-blue-500/30",
  confirmed: "bg-green-500/15 text-green-400 border-green-500/30",
  completed: "bg-luxury-gold/15 text-luxury-gold border-luxury-gold/30",
  cancelled: "bg-red-500/15 text-red-400 border-red-500/30"
};
const DEFAULT_ROUTES = [
  { from: "Delhi", to: "Mumbai", icon: "✈️" },
  { from: "Jaipur", to: "Jaisalmer", icon: "🚁" },
  { from: "Mumbai", to: "Dubai", icon: "✈️" }
];
function StatusBadge({ status }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: `inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-ui font-semibold uppercase tracking-wider border ${STATUS_COLORS[status] ?? "bg-white/10 text-white/60 border-white/20"}`,
      children: status
    }
  );
}
function QuoteRow({ inquiryId }) {
  const { data: quotes = [], isLoading } = useGetMyQuotes(inquiryId);
  if (isLoading)
    return /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 4, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full bg-white/5" }) }) });
  if (!quotes.length) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: quotes.map((q) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-white/5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-white/60 text-xs font-ui", children: q.aircraftType }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-white/60 text-xs font-ui", children: q.notes ?? "—" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-white/60 text-xs font-ui", children: q.validUntil }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => ue.info(
          "Contact us on WhatsApp to receive your quote document."
        ),
        className: "flex items-center gap-1.5 text-luxury-gold text-[10px] font-ui font-semibold uppercase tracking-wider hover:opacity-80 transition-opacity",
        "data-ocid": "customer.download_quote_button",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-3 h-3" }),
          "Download"
        ]
      }
    ) })
  ] }, q.id.toString())) });
}
function LoginPrompt({ onLogin }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "min-h-screen flex items-center justify-center",
      style: { backgroundColor: "#070707" },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-6 max-w-md px-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full gold-gradient-bg flex items-center justify-center mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plane, { className: "w-9 h-9 text-jet-black" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-white mb-2", children: "My Sky Charter" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/50 font-ui text-sm", children: "Sign in with Internet Identity to access your inquiries, quotes, and travel timeline." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: onLogin,
            "data-ocid": "customer.login_button",
            className: "btn-gold w-full py-4 rounded-xl text-sm font-ui font-bold uppercase tracking-widest flex items-center justify-center gap-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "w-4 h-4" }),
              "Sign In with Internet Identity"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/25 text-xs font-ui", children: "Secure · Decentralized · No password required" })
      ] })
    }
  );
}
function CustomerDashboardPage() {
  var _a;
  const { identity, login, clear, loginStatus } = useInternetIdentity();
  const [activeTab, setActiveTab] = reactExports.useState("inquiries");
  const [displayName, setDisplayName] = reactExports.useState("");
  const [editingName, setEditingName] = reactExports.useState(false);
  const principalId = (identity == null ? void 0 : identity.getPrincipal().toText()) ?? "";
  const storageKey = principalId ? `sky_charter_name_${principalId}` : "";
  reactExports.useEffect(() => {
    if (storageKey) {
      const saved = localStorage.getItem(storageKey);
      if (saved) setDisplayName(saved);
    }
  }, [storageKey]);
  const saveName = () => {
    if (storageKey) localStorage.setItem(storageKey, displayName);
    setEditingName(false);
    ue.success("Display name saved!");
  };
  const { data: inquiries = [], isLoading } = useGetMyInquiries();
  const confirmedInquiries = inquiries.filter(
    (i) => i.status === InquiryStatus.confirmed
  );
  if (loginStatus !== "success" || !identity) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(LoginPrompt, { onLogin: login });
  }
  const tabs = [
    {
      id: "inquiries",
      label: "My Inquiries",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Plane, { className: "w-4 h-4" })
    },
    {
      id: "quotes",
      label: "Quote History",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-4 h-4" })
    },
    {
      id: "timeline",
      label: "Travel Timeline",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4" })
    },
    {
      id: "routes",
      label: "Favourite Routes",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "w-4 h-4" })
    },
    { id: "profile", label: "My Profile", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-4 h-4" }) }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen flex",
      style: { backgroundColor: "#070707" },
      "data-ocid": "customer.dashboard",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "aside",
          {
            className: "w-64 shrink-0 hidden md:flex flex-col border-r border-white/10",
            style: { backgroundColor: "#0d0d0d" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6 border-b border-white/10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full gold-gradient-bg flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-jet-black font-display font-bold text-sm", children: (displayName || "U")[0].toUpperCase() }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-sm font-semibold text-white truncate", children: displayName || "Sky Charter Guest" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] font-ui text-white/40 truncate", children: [
                    principalId.slice(0, 12),
                    "…"
                  ] })
                ] })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "flex-1 p-4 space-y-1", children: tabs.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setActiveTab(tab.id),
                  "data-ocid": `customer.nav_${tab.id}`,
                  className: `w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-ui font-medium transition-all ${activeTab === tab.id ? "gold-gradient-bg text-jet-black" : "text-white/60 hover:text-white hover:bg-white/5"}`,
                  children: [
                    tab.icon,
                    tab.label
                  ]
                },
                tab.id
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 border-t border-white/10 space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: WHATSAPP_URL,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    "data-ocid": "customer.whatsapp_support",
                    className: "w-full flex items-center justify-center gap-2 btn-gold-outline py-2.5 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider",
                    children: "24/7 Concierge"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: clear,
                    "data-ocid": "customer.logout_button",
                    className: "w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider border border-[#D4AF37]/30 text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-smooth",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "w-3.5 h-3.5" }),
                      "Sign Out"
                    ]
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md:hidden fixed bottom-0 left-0 right-0 z-30 flex border-t border-white/10 bg-jet-black", children: tabs.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setActiveTab(tab.id),
            "data-ocid": `customer.mobile_nav_${tab.id}`,
            className: `flex-1 flex flex-col items-center py-2.5 text-[9px] font-ui uppercase tracking-wider gap-1 transition-colors ${activeTab === tab.id ? "text-luxury-gold" : "text-white/40"}`,
            children: [
              tab.icon,
              tab.label.split(" ")[0]
            ]
          },
          tab.id
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "flex-1 min-w-0 p-6 md:p-8 pb-20 md:pb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-luxury-gold text-xs font-ui font-semibold uppercase tracking-widest mb-1", children: "Sky Charter India" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-white", children: (_a = tabs.find((t) => t.id === activeTab)) == null ? void 0 : _a.label })
          ] }),
          activeTab === "inquiries" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "customer.inquiries_section", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Skeleton,
            {
              className: "h-16 w-full bg-white/5 rounded-xl"
            },
            n
          )) }) : inquiries.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": "customer.inquiries.empty_state",
              className: "glass-card p-12 text-center",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plane, { className: "w-12 h-12 text-luxury-gold/40 mx-auto mb-4" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xl text-white mb-2", children: "No inquiries yet" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/40 text-sm font-ui mb-6", children: "Submit a charter inquiry and your journey begins here." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: "/contact",
                    "data-ocid": "customer.inquiries.cta_link",
                    className: "inline-flex btn-gold px-6 py-3 rounded-xl text-sm font-ui font-semibold uppercase tracking-wider",
                    children: "Request a Charter"
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full min-w-[600px]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-white/10", children: [
              "Route",
              "Date",
              "Passengers",
              "Aircraft",
              "Status"
            ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "th",
              {
                className: "px-4 py-3 text-left text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/60",
                children: h
              },
              h
            )) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: inquiries.map((inq, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                "data-ocid": `customer.inquiry.item.${idx + 1}`,
                className: "border-t border-white/5 hover:bg-white/[0.02] transition-colors",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-white text-sm font-ui", children: [
                    inq.from,
                    " → ",
                    inq.to
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-white/60 text-xs font-ui", children: inq.departureDate }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-white/60 text-xs font-ui", children: inq.passengers.toString() }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-white/60 text-xs font-ui", children: inq.aircraftType }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: inq.status }) })
                ]
              },
              inq.id.toString()
            )) })
          ] }) }) }),
          activeTab === "quotes" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "customer.quotes_section", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Skeleton,
            {
              className: "h-16 w-full bg-white/5 rounded-xl"
            },
            n
          )) }) : inquiries.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": "customer.quotes.empty_state",
              className: "glass-card p-12 text-center",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-12 h-12 text-luxury-gold/40 mx-auto mb-4" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xl text-white mb-2", children: "No quotes yet" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/40 text-sm font-ui", children: "Once you submit an inquiry, operator quotes will appear here." })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full min-w-[500px]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-white/10", children: ["Aircraft Type", "Notes", "Valid Until", "Action"].map(
              (h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "th",
                {
                  className: "px-4 py-3 text-left text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/60",
                  children: h
                },
                h
              )
            ) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: inquiries.map((inq) => /* @__PURE__ */ jsxRuntimeExports.jsx(QuoteRow, { inquiryId: inq.id }, inq.id.toString())) })
          ] }) }) }),
          activeTab === "timeline" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "customer.timeline_section", children: confirmedInquiries.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": "customer.timeline.empty_state",
              className: "glass-card p-12 text-center",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-12 h-12 text-luxury-gold/40 mx-auto mb-4" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xl text-white mb-2", children: "No upcoming trips" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/40 text-sm font-ui", children: "Confirmed bookings will appear here as a timeline." })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative pl-8 space-y-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-3 top-0 bottom-0 w-px bg-luxury-gold/20" }),
            confirmedInquiries.sort(
              (a, b) => a.departureDate.localeCompare(b.departureDate)
            ).map((inq, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                "data-ocid": `customer.timeline.item.${idx + 1}`,
                className: "relative glass-card p-5",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -left-[1.7rem] top-5 w-3 h-3 rounded-full gold-gradient-bg" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display text-base font-semibold text-white", children: [
                        inq.from,
                        " → ",
                        inq.to
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-white/50 text-xs font-ui mt-1", children: [
                        inq.departureDate,
                        " · ",
                        inq.passengers.toString(),
                        " ",
                        "pax · ",
                        inq.aircraftType
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: inq.status })
                  ] })
                ]
              },
              inq.id.toString()
            ))
          ] }) }),
          activeTab === "routes" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "customer.routes_section", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/40 text-xs font-ui mb-6", children: "Frequently used routes saved for quick access." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: DEFAULT_ROUTES.map((route, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                "data-ocid": `customer.route.item.${idx + 1}`,
                className: "glass-card p-5 hover:border-luxury-gold/30 transition-all group",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: route.icon }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-base font-semibold text-white mt-2", children: route.from }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-luxury-gold/60 text-xs font-ui mt-0.5", children: [
                    "→ ",
                    route.to
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "a",
                    {
                      href: "/contact",
                      "data-ocid": `customer.route.book.${idx + 1}`,
                      className: "mt-3 inline-flex items-center gap-1.5 text-luxury-gold text-[10px] font-ui font-semibold uppercase tracking-wider hover:opacity-80 transition-opacity",
                      children: "Book Again →"
                    }
                  )
                ]
              },
              `${route.from}-${route.to}`
            )) })
          ] }),
          activeTab === "profile" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": "customer.profile_section",
              className: "max-w-lg space-y-6",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-6 space-y-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-semibold text-white", children: "Account Information" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "block text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/80", children: "Principal ID" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white/60 text-xs font-mono break-all", children: principalId })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "label",
                      {
                        htmlFor: "customer-display-name",
                        className: "block text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/80",
                        children: "Display Name"
                      }
                    ),
                    editingName ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "input",
                        {
                          id: "customer-display-name",
                          type: "text",
                          value: displayName,
                          onChange: (e) => setDisplayName(e.target.value),
                          placeholder: "Enter your name",
                          "data-ocid": "customer.profile.name_input",
                          className: "flex-1 px-4 py-2.5 rounded-lg bg-white/5 border border-luxury-gold/40 text-white text-sm focus:outline-none focus:border-luxury-gold transition-colors font-ui"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: saveName,
                          "data-ocid": "customer.profile.save_button",
                          className: "btn-gold px-4 py-2.5 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider",
                          children: "Save"
                        }
                      )
                    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "flex-1 px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm font-ui", children: displayName || "Not set" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => setEditingName(true),
                          "data-ocid": "customer.profile.edit_button",
                          className: "btn-gold-outline px-4 py-2.5 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider",
                          children: "Edit"
                        }
                      )
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-6", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base font-semibold text-white mb-4", children: "Need Help?" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "a",
                    {
                      href: WHATSAPP_URL,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      "data-ocid": "customer.profile.whatsapp_button",
                      className: "btn-gold w-full py-3 rounded-xl text-sm font-ui font-semibold uppercase tracking-wider flex items-center justify-center gap-2",
                      children: "Contact Concierge via WhatsApp"
                    }
                  )
                ] })
              ]
            }
          )
        ] })
      ]
    }
  );
}
export {
  CustomerDashboardPage as default
};
