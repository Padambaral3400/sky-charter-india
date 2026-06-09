import { c as createLucideIcon, V as useInternetIdentity, r as reactExports, Z as useGetMyRole, _ as useGetAllInquiries, X as InquiryStatus, j as jsxRuntimeExports, $ as Role, q as Skeleton, M as MessageCircle, a0 as useCreateQuote, a1 as useGetMyOperatorProfile, k as useRegisterOperator, a2 as useUpdateOperatorProfile } from "./index-BEKz0ZSZ.js";
import { B as Briefcase, S as Settings } from "./settings-i2dRS0SB.js";
import { L as LogOut } from "./log-out-BlQbHPwZ.js";
import { P as Plane } from "./plane-BF_kR-7m.js";
import { F as FileText } from "./file-text-BtvmTD1-.js";
import { L as LogIn } from "./log-in-CXnf4CHY.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
  [
    "path",
    {
      d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
      key: "11g9vi"
    }
  ]
];
const Bell = createLucideIcon("bell", __iconNode);
const WHATSAPP_BASE = "https://wa.me/91";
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
      className: `inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-ui font-semibold uppercase tracking-wider border ${STATUS_COLORS[status] ?? "bg-white/10 text-white/60 border-white/20"}`,
      children: status
    }
  );
}
function LoginPrompt({ onLogin }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "min-h-screen flex items-center justify-center",
      style: { backgroundColor: "#070707" },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-6 max-w-md px-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full gold-gradient-bg flex items-center justify-center mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Briefcase, { className: "w-9 h-9 text-jet-black" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-white mb-2", children: "Operator Portal" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/50 font-ui text-sm", children: "Sign in to manage inquiries, submit quotes, and update your fleet availability." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: onLogin,
            "data-ocid": "operator.login_button",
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
function QuoteForm({
  inquiry,
  onClose
}) {
  const createQuote = useCreateQuote();
  const profile = useGetMyOperatorProfile();
  const [aircraftType, setAircraftType] = reactExports.useState(inquiry.aircraftType);
  const [notes, setNotes] = reactExports.useState("");
  const [validUntil, setValidUntil] = reactExports.useState("");
  const handleSubmit = (e) => {
    var _a;
    e.preventDefault();
    const operatorId = (_a = profile.data) == null ? void 0 : _a.id;
    if (!operatorId) return;
    createQuote.mutate(
      {
        inquiryId: inquiry.id,
        operatorId,
        aircraftType,
        notes: notes || void 0,
        validUntil
      },
      { onSuccess: onClose }
    );
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-jet-black/80 backdrop-blur-sm p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "glass-card w-full max-w-md p-6",
      "data-ocid": "operator.quote_dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-bold text-white mb-1", children: "Create Quote" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-white/40 text-xs font-ui mb-5", children: [
          inquiry.from,
          " → ",
          inquiry.to,
          " · ",
          inquiry.departureDate
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "quote-aircraft-type",
                className: "block text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/80",
                children: "Aircraft Type"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "quote-aircraft-type",
                type: "text",
                value: aircraftType,
                onChange: (e) => setAircraftType(e.target.value),
                "data-ocid": "operator.quote.aircraft_input",
                className: "w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-luxury-gold/60 transition-colors font-ui",
                required: true
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "quote-valid-until",
                className: "block text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/80",
                children: "Valid Until"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "quote-valid-until",
                type: "date",
                value: validUntil,
                onChange: (e) => setValidUntil(e.target.value),
                "data-ocid": "operator.quote.valid_until_input",
                className: "w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-luxury-gold/60 transition-colors font-ui",
                required: true
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "quote-notes",
                className: "block text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/80",
                children: "Notes (Optional)"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "textarea",
              {
                id: "quote-notes",
                value: notes,
                onChange: (e) => setNotes(e.target.value),
                rows: 3,
                "data-ocid": "operator.quote.notes_textarea",
                className: "w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-luxury-gold/60 transition-colors font-ui resize-none"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: onClose,
                "data-ocid": "operator.quote.cancel_button",
                className: "flex-1 btn-gold-outline py-2.5 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "submit",
                disabled: createQuote.isPending,
                "data-ocid": "operator.quote.submit_button",
                className: "flex-1 btn-gold py-2.5 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider disabled:opacity-50",
                children: createQuote.isPending ? "Submitting…" : "Submit Quote"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
function FleetSection() {
  const profileQuery = useGetMyOperatorProfile();
  const registerMutation = useRegisterOperator();
  const updateMutation = useUpdateOperatorProfile();
  const profile = profileQuery.data;
  const [form, setForm] = reactExports.useState({
    companyName: "",
    contactPerson: "",
    email: "",
    phone: "",
    fleetDescription: "",
    licenseRef: ""
  });
  const [editMode, setEditMode] = reactExports.useState(false);
  const handleRegister = (e) => {
    e.preventDefault();
    registerMutation.mutate(form);
  };
  const handleUpdate = (e) => {
    e.preventDefault();
    updateMutation.mutate(
      {
        fleetDescription: form.fleetDescription,
        contactPerson: form.contactPerson
      },
      { onSuccess: () => setEditMode(false) }
    );
  };
  if (profileQuery.isLoading)
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 w-full bg-white/5 rounded-xl" });
  if (!profile) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold text-white mb-4", children: "Register as Operator" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleRegister, className: "space-y-4", children: [
        [
          ["companyName", "Company Name"],
          ["contactPerson", "Contact Person"],
          ["email", "Email"],
          ["phone", "Phone"],
          ["licenseRef", "License Reference"],
          ["fleetDescription", "Fleet Description"]
        ].map(([field, label]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: `fleet-register-${field}`,
              className: "block text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/80",
              children: label
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: `fleet-register-${field}`,
              type: "text",
              value: form[field],
              onChange: (e) => setForm((p) => ({ ...p, [field]: e.target.value })),
              "data-ocid": `operator.fleet.${field}_input`,
              className: "w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-luxury-gold/60 transition-colors font-ui",
              required: true
            }
          )
        ] }, field)),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "submit",
            disabled: registerMutation.isPending,
            "data-ocid": "operator.fleet.register_button",
            className: "btn-gold w-full py-3 rounded-xl text-sm font-ui font-semibold uppercase tracking-widest disabled:opacity-50",
            children: registerMutation.isPending ? "Submitting…" : "Register as Operator Partner"
          }
        )
      ] })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-6 space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold text-white", children: "Fleet Profile" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: `px-3 py-1 rounded-full text-[10px] font-ui font-semibold uppercase tracking-wider border ${profile.status === "approved" ? "bg-green-500/15 text-green-400 border-green-500/30" : profile.status === "suspended" ? "bg-red-500/15 text-red-400 border-red-500/30" : "bg-yellow-500/15 text-yellow-400 border-yellow-500/30"}`,
          children: profile.status
        }
      )
    ] }),
    editMode ? /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleUpdate, className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            htmlFor: "fleet-edit-contact",
            className: "block text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/80",
            children: "Contact Person"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            id: "fleet-edit-contact",
            type: "text",
            defaultValue: profile.contactPerson,
            onChange: (e) => setForm((p) => ({ ...p, contactPerson: e.target.value })),
            "data-ocid": "operator.fleet.edit_contact_input",
            className: "w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-luxury-gold/60 transition-colors font-ui"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            htmlFor: "fleet-edit-description",
            className: "block text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/80",
            children: "Fleet Description"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "textarea",
          {
            id: "fleet-edit-description",
            defaultValue: profile.fleetDescription,
            onChange: (e) => setForm((p) => ({ ...p, fleetDescription: e.target.value })),
            rows: 4,
            "data-ocid": "operator.fleet.edit_description_textarea",
            className: "w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-luxury-gold/60 transition-colors font-ui resize-none"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setEditMode(false),
            "data-ocid": "operator.fleet.cancel_edit_button",
            className: "flex-1 btn-gold-outline py-2.5 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "submit",
            disabled: updateMutation.isPending,
            "data-ocid": "operator.fleet.save_button",
            className: "flex-1 btn-gold py-2.5 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider disabled:opacity-50",
            children: updateMutation.isPending ? "Saving…" : "Save Changes"
          }
        )
      ] })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3", children: [
        ["Company", profile.companyName],
        ["Contact", profile.contactPerson],
        ["Email", profile.email],
        ["Phone", profile.phone]
      ].map(([label, value]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/60 mb-1", children: label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/70 text-sm font-ui", children: value })
      ] }, label)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/60 mb-1", children: "Fleet Description" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/70 text-sm font-ui", children: profile.fleetDescription })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => setEditMode(true),
          "data-ocid": "operator.fleet.edit_button",
          className: "btn-gold-outline py-2.5 px-5 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider",
          children: "Edit Profile"
        }
      )
    ] })
  ] });
}
function OperatorDashboardPage() {
  var _a;
  const { identity, login, clear, loginStatus } = useInternetIdentity();
  const [activeTab, setActiveTab] = reactExports.useState("inquiries");
  const [quotingInquiry, setQuotingInquiry] = reactExports.useState(null);
  const { data: role } = useGetMyRole();
  const { data: inquiries = [], isLoading } = useGetAllInquiries();
  const now = Date.now();
  const oneDayAgo = BigInt(now - 864e5) * BigInt(1e6);
  const newInquiriesCount = inquiries.filter(
    (i) => i.createdAt > oneDayAgo
  ).length;
  const pendingInquiries = inquiries.filter(
    (i) => i.status === InquiryStatus.pending
  );
  if (loginStatus !== "success" || !identity) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(LoginPrompt, { onLogin: login });
  }
  if (role !== null && role !== void 0 && role !== Role.operator) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "min-h-screen flex items-center justify-center",
        style: { backgroundColor: "#070707" },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "glass-card p-10 text-center max-w-sm",
            "data-ocid": "operator.access_restricted",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Briefcase, { className: "w-12 h-12 text-luxury-gold/40 mx-auto mb-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-white mb-2", children: "Access Restricted" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/50 text-sm font-ui", children: "Access restricted to operator accounts only." })
            ]
          }
        )
      }
    );
  }
  const tabs = [
    {
      id: "inquiries",
      label: "Inquiry Feed",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Plane, { className: "w-4 h-4" })
    },
    {
      id: "leads",
      label: "Lead Notifications",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-4 h-4" })
    },
    {
      id: "fleet",
      label: "Fleet Availability",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, { className: "w-4 h-4" })
    },
    {
      id: "quotes",
      label: "Quote Management",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-4 h-4" })
    },
    {
      id: "messaging",
      label: "Customer Messaging",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4" })
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen flex",
      style: { backgroundColor: "#070707" },
      "data-ocid": "operator.dashboard",
      children: [
        quotingInquiry && /* @__PURE__ */ jsxRuntimeExports.jsx(
          QuoteForm,
          {
            inquiry: quotingInquiry,
            onClose: () => setQuotingInquiry(null)
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "aside",
          {
            className: "w-64 shrink-0 hidden md:flex flex-col border-r border-white/10",
            style: { backgroundColor: "#0d0d0d" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 border-b border-white/10", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-base font-bold gold-gradient-text", children: "Sky Charter India" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/40 text-[10px] font-ui mt-1 uppercase tracking-wider", children: "Operator Portal" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: clear,
                    "data-ocid": "operator.logout_button",
                    className: "mt-4 w-full flex items-center justify-center gap-2 py-2 rounded-lg text-[10px] font-ui font-semibold uppercase tracking-wider border border-[#D4AF37]/30 text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-smooth",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "w-3 h-3" }),
                      "Sign Out"
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "flex-1 p-4 space-y-1", children: tabs.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setActiveTab(tab.id),
                  "data-ocid": `operator.nav_${tab.id}`,
                  className: `w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-ui font-medium transition-all ${activeTab === tab.id ? "gold-gradient-bg text-jet-black" : "text-white/60 hover:text-white hover:bg-white/5"}`,
                  children: [
                    tab.icon,
                    tab.label,
                    tab.id === "leads" && newInquiriesCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto bg-luxury-gold text-jet-black text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center", children: newInquiriesCount })
                  ]
                },
                tab.id
              )) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md:hidden fixed bottom-0 left-0 right-0 z-30 flex border-t border-white/10 bg-jet-black", children: tabs.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setActiveTab(tab.id),
            "data-ocid": `operator.mobile_nav_${tab.id}`,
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
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-luxury-gold text-xs font-ui font-semibold uppercase tracking-widest mb-1", children: "Operator Dashboard" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-white", children: (_a = tabs.find((t) => t.id === activeTab)) == null ? void 0 : _a.label })
          ] }),
          activeTab === "inquiries" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "operator.inquiries_section", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Skeleton,
            {
              className: "h-16 w-full bg-white/5 rounded-xl"
            },
            n
          )) }) : inquiries.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": "operator.inquiries.empty_state",
              className: "glass-card p-12 text-center",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plane, { className: "w-12 h-12 text-luxury-gold/40 mx-auto mb-4" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xl text-white", children: "No inquiries yet" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/40 text-sm font-ui mt-2", children: "New charter inquiries will appear here." })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full min-w-[700px]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-white/10", children: [
              "Route",
              "Date",
              "Passengers",
              "Aircraft",
              "Status",
              "Action"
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
                "data-ocid": `operator.inquiry.item.${idx + 1}`,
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
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: inq.status }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: inq.whatsapp && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "a",
                    {
                      href: `${WHATSAPP_BASE}${inq.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent("Hi, I'm calling about your Sky Charter inquiry.")}`,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      "data-ocid": `operator.inquiry.contact.${idx + 1}`,
                      className: "text-luxury-gold text-[10px] font-ui font-semibold uppercase tracking-wider hover:opacity-80 transition-opacity",
                      children: "WhatsApp"
                    }
                  ) })
                ]
              },
              inq.id.toString()
            )) })
          ] }) }) }),
          activeTab === "leads" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "operator.leads_section", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-6 text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-4xl font-bold gold-gradient-text", children: newInquiriesCount }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/50 text-sm font-ui mt-1", children: "New Inquiries (Last 24h)" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-6 text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-4xl font-bold text-white", children: inquiries.length }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/50 text-sm font-ui mt-1", children: "Total Inquiries" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base font-semibold text-white mb-4", children: "Recent Inquiries (24h)" }),
              newInquiriesCount === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "operator.leads.empty_state", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-10 h-10 text-luxury-gold/30 mx-auto mb-3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/40 text-sm font-ui text-center", children: "No new inquiries in the last 24 hours." })
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3", children: inquiries.filter((i) => i.createdAt > oneDayAgo).map((inq, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "li",
                {
                  "data-ocid": `operator.lead.item.${idx + 1}`,
                  className: "flex items-center justify-between py-3 border-b border-white/5",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-white text-sm font-ui", children: [
                        inq.from,
                        " → ",
                        inq.to
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-white/40 text-xs font-ui mt-0.5", children: [
                        inq.aircraftType,
                        " · ",
                        inq.passengers.toString(),
                        " pax"
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: inq.status })
                  ]
                },
                inq.id.toString()
              )) })
            ] })
          ] }),
          activeTab === "fleet" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "operator.fleet_section", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FleetSection, {}) }),
          activeTab === "quotes" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "operator.quotes_section", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Skeleton,
            {
              className: "h-16 w-full bg-white/5 rounded-xl"
            },
            n
          )) }) : pendingInquiries.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": "operator.quotes.empty_state",
              className: "glass-card p-12 text-center",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-12 h-12 text-luxury-gold/40 mx-auto mb-4" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xl text-white mb-2", children: "No pending inquiries" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/40 text-sm font-ui", children: "Pending inquiries awaiting quotes will appear here." })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: pendingInquiries.map((inq, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": `operator.pending_inquiry.item.${idx + 1}`,
              className: "glass-card p-5 flex items-center justify-between gap-4",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-ui text-white text-sm", children: [
                    inq.from,
                    " → ",
                    inq.to
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-white/40 text-xs font-ui mt-0.5", children: [
                    inq.departureDate,
                    " · ",
                    inq.passengers.toString(),
                    " pax ·",
                    " ",
                    inq.aircraftType
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setQuotingInquiry(inq),
                    "data-ocid": `operator.create_quote.${idx + 1}`,
                    className: "btn-gold px-5 py-2 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider whitespace-nowrap",
                    children: "Create Quote"
                  }
                )
              ]
            },
            inq.id.toString()
          )) }) }),
          activeTab === "messaging" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "operator.messaging_section", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/40 text-xs font-ui mb-6", children: "Connect with customers directly via WhatsApp for each inquiry." }),
            inquiries.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                "data-ocid": "operator.messaging.empty_state",
                className: "glass-card p-12 text-center",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-12 h-12 text-luxury-gold/40 mx-auto mb-4" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xl text-white", children: "No inquiries to message" })
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: inquiries.filter((i) => i.whatsapp || i.phone).map((inq, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                "data-ocid": `operator.message.item.${idx + 1}`,
                className: "glass-card p-5 flex items-center justify-between gap-4",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-ui text-white text-sm", children: [
                      inq.from,
                      " → ",
                      inq.to
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-white/40 text-xs font-ui mt-0.5", children: [
                      inq.aircraftType,
                      " · ",
                      inq.departureDate
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "a",
                    {
                      href: `${WHATSAPP_BASE}${(inq.whatsapp || inq.phone).replace(
                        /\D/g,
                        ""
                      )}?text=${encodeURIComponent("Hello, I'm an operator from Sky Charter India network and I'm reaching out about your inquiry.")}`,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      "data-ocid": `operator.message.whatsapp.${idx + 1}`,
                      className: "btn-gold flex items-center gap-1.5 px-5 py-2 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider whitespace-nowrap",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-3.5 h-3.5" }),
                        "WhatsApp"
                      ]
                    }
                  )
                ]
              },
              inq.id.toString()
            )) })
          ] })
        ] })
      ]
    }
  );
}
export {
  OperatorDashboardPage as default
};
