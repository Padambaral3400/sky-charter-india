import { c as createLucideIcon, e as useActor, r as reactExports, f as useMutation, j as jsxRuntimeExports, M as MessageCircle, g as ue, h as createActor } from "./index-DfXKYmCk.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }]
];
const Info = createLucideIcon("info", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]];
const LoaderCircle = createLucideIcon("loader-circle", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
];
const Send = createLucideIcon("send", __iconNode);
const WHATSAPP_URL = `https://wa.me/918000978809?text=${encodeURIComponent("Hello, I'd like to get a charter quote from Sky Charter India.")}`;
const AIRCRAFT_TYPES = [
  "Light Jet",
  "Midsize Jet",
  "Super Midsize Jet",
  "Heavy Jet",
  "Ultra Long Range Jet",
  "Helicopter"
];
const BUDGET_OPTIONS = [
  "Under ₹5L",
  "₹5L – ₹10L",
  "₹10L – ₹25L",
  "₹25L+",
  "Prefer Not to Say"
];
const initialState = {
  name: "",
  email: "",
  from: "",
  to: "",
  departureDate: "",
  returnDate: "",
  passengers: "1",
  aircraftType: "",
  budgetPreference: "",
  phone: "",
  whatsapp: ""
};
function InputField({
  label,
  id,
  ocid,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "label",
      {
        htmlFor: id,
        className: "block text-xs font-ui font-semibold uppercase tracking-widest text-luxury-gold/80",
        children: label
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        id,
        "data-ocid": ocid,
        className: "w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-luxury-gold/60 focus:ring-1 focus:ring-luxury-gold/30 transition-all font-ui",
        ...props
      }
    )
  ] });
}
function SelectField({
  label,
  id,
  ocid,
  options,
  value,
  onChange,
  placeholder
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "label",
      {
        htmlFor: id,
        className: "block text-xs font-ui font-semibold uppercase tracking-widest text-luxury-gold/80",
        children: label
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "select",
      {
        id,
        "data-ocid": ocid,
        value,
        onChange: (e) => onChange(e.target.value),
        className: "w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-luxury-gold/60 focus:ring-1 focus:ring-luxury-gold/30 transition-all font-ui appearance-none cursor-pointer",
        style: { backgroundColor: "rgba(7,7,7,0.8)" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", disabled: true, style: { backgroundColor: "#111111" }, children: placeholder }),
          options.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: opt, style: { backgroundColor: "#111111" }, children: opt }, opt))
        ]
      }
    )
  ] });
}
function InquiryForm({
  defaultFrom,
  defaultAircraftType
} = {}) {
  const { actor, isFetching } = useActor(createActor);
  const [form, setForm] = reactExports.useState({
    ...initialState,
    from: defaultFrom ?? "",
    aircraftType: defaultAircraftType ?? ""
  });
  const [submitted, setSubmitted] = reactExports.useState(false);
  const mutation = useMutation({
    mutationFn: async (data) => {
      if (!actor) throw new Error("Not connected");
      const args = {
        name: data.name,
        email: data.email,
        from: data.from,
        to: data.to,
        departureDate: data.departureDate,
        returnDate: data.returnDate || void 0,
        passengers: BigInt(data.passengers),
        aircraftType: data.aircraftType,
        budgetPreference: data.budgetPreference || void 0,
        phone: data.phone,
        whatsapp: data.whatsapp || void 0
      };
      return actor.submitInquiry(args);
    },
    onSuccess: () => {
      setSubmitted(true);
      setForm(initialState);
      ue.success(
        "Inquiry submitted! Our team will contact you within 15 minutes."
      );
    },
    onError: () => {
      ue.error(
        "Failed to submit inquiry. Please try WhatsApp for immediate assistance."
      );
    }
  });
  const update = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));
  const handleSubmit = (e) => {
    e.preventDefault();
    mutation.mutate(form);
  };
  if (submitted) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "inquiry_form.success_state",
        className: "text-center py-12 px-6 space-y-4",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full gold-gradient-bg flex items-center justify-center mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "w-7 h-7 text-jet-black" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl font-bold text-white", children: "Inquiry Received!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 font-ui text-sm max-w-md mx-auto", children: "Our aviation concierge team will contact you within 15 minutes with charter options." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: WHATSAPP_URL,
              target: "_blank",
              rel: "noopener noreferrer",
              "data-ocid": "inquiry_form.whatsapp_followup",
              className: "inline-flex items-center gap-2 btn-gold px-6 py-3 rounded-xl text-sm font-ui font-semibold uppercase tracking-wider mt-2",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4" }),
                "WhatsApp Us Now"
              ]
            }
          )
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "form",
    {
      onSubmit: handleSubmit,
      "data-ocid": "inquiry_form",
      className: "space-y-5",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            InputField,
            {
              label: "Your Name",
              id: "name",
              ocid: "inquiry_form.name_input",
              placeholder: "Full Name",
              value: form.name,
              onChange: update("name"),
              required: true
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            InputField,
            {
              label: "Email Address",
              id: "email",
              ocid: "inquiry_form.email_input",
              type: "email",
              placeholder: "your@email.com",
              value: form.email,
              onChange: update("email"),
              required: true
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            InputField,
            {
              label: "From",
              id: "from",
              ocid: "inquiry_form.from_input",
              placeholder: "Departure city / airport",
              value: form.from,
              onChange: update("from"),
              required: true
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            InputField,
            {
              label: "To",
              id: "to",
              ocid: "inquiry_form.to_input",
              placeholder: "Destination city / airport",
              value: form.to,
              onChange: update("to"),
              required: true
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            InputField,
            {
              label: "Departure Date",
              id: "departureDate",
              ocid: "inquiry_form.departure_date_input",
              type: "date",
              value: form.departureDate,
              onChange: update("departureDate"),
              required: true
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            InputField,
            {
              label: "Return Date (Optional)",
              id: "returnDate",
              ocid: "inquiry_form.return_date_input",
              type: "date",
              value: form.returnDate,
              onChange: update("returnDate")
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "passengers",
                className: "block text-xs font-ui font-semibold uppercase tracking-widest text-luxury-gold/80",
                children: "Passengers"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "passengers",
                "data-ocid": "inquiry_form.passengers_input",
                type: "number",
                min: "1",
                max: "20",
                value: form.passengers,
                onChange: update("passengers"),
                className: "w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-luxury-gold/60 focus:ring-1 focus:ring-luxury-gold/30 transition-all font-ui",
                required: true
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SelectField,
            {
              label: "Aircraft Type",
              id: "aircraftType",
              ocid: "inquiry_form.aircraft_type_select",
              options: AIRCRAFT_TYPES,
              value: form.aircraftType,
              onChange: (v) => setForm((p) => ({ ...p, aircraftType: v })),
              placeholder: "Select aircraft"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SelectField,
            {
              label: "Budget Preference",
              id: "budgetPreference",
              ocid: "inquiry_form.budget_select",
              options: BUDGET_OPTIONS,
              value: form.budgetPreference,
              onChange: (v) => setForm((p) => ({ ...p, budgetPreference: v })),
              placeholder: "Select budget"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            InputField,
            {
              label: "Phone",
              id: "phone",
              ocid: "inquiry_form.phone_input",
              type: "tel",
              placeholder: "+91 XXXXX XXXXX",
              value: form.phone,
              onChange: update("phone"),
              required: true
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            InputField,
            {
              label: "WhatsApp Number",
              id: "whatsapp",
              ocid: "inquiry_form.whatsapp_input",
              type: "tel",
              placeholder: "+91 XXXXX XXXXX (if different)",
              value: form.whatsapp,
              onChange: update("whatsapp")
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5 p-3 rounded-lg bg-luxury-gold/5 border border-luxury-gold/15", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { className: "w-4 h-4 text-luxury-gold/60 mt-0.5 shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/50 text-xs font-ui leading-relaxed", children: "Inquiry-based service only. Final availability subject to operator confirmation." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "submit",
            "data-ocid": "inquiry_form.submit_button",
            disabled: mutation.isPending || isFetching,
            className: "w-full btn-gold py-4 rounded-xl text-sm font-ui font-bold uppercase tracking-widest flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed",
            children: mutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }),
              " Submitting Inquiry..."
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "w-4 h-4" }),
              " Get Quote Within 15 Minutes"
            ] })
          }
        ),
        mutation.isError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": "inquiry_form.error_state",
            className: "text-center space-y-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-red-400 text-xs font-ui", children: "Submission failed. Reach us instantly via WhatsApp:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "a",
                {
                  href: WHATSAPP_URL,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  "data-ocid": "inquiry_form.whatsapp_fallback",
                  className: "inline-flex items-center gap-1.5 btn-gold-outline px-5 py-2.5 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-3.5 h-3.5" }),
                    " WhatsApp Now"
                  ]
                }
              )
            ]
          }
        )
      ]
    }
  );
}
export {
  InquiryForm as I
};
