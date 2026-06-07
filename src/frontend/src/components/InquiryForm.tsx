import { createActor } from "@/backend";
import type { CreateInquiryArgs } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation } from "@tanstack/react-query";
import { Info, Loader2, MessageCircle, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const WHATSAPP_URL = `https://wa.me/918000978809?text=${encodeURIComponent("Hello, I'd like to get a charter quote from Sky Charter India.")}`;

const AIRCRAFT_TYPES = [
  "Light Jet",
  "Midsize Jet",
  "Super Midsize Jet",
  "Heavy Jet",
  "Ultra Long Range Jet",
  "Helicopter",
];

const BUDGET_OPTIONS = [
  "Under ₹5L",
  "₹5L – ₹10L",
  "₹10L – ₹25L",
  "₹25L+",
  "Prefer Not to Say",
];

interface FormState {
  name: string;
  email: string;
  from: string;
  to: string;
  departureDate: string;
  returnDate: string;
  passengers: string;
  aircraftType: string;
  budgetPreference: string;
  phone: string;
  whatsapp: string;
}

const initialState: FormState = {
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
  whatsapp: "",
};

function InputField({
  label,
  id,
  ocid,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  id: string;
  ocid: string;
}) {
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="block text-xs font-ui font-semibold uppercase tracking-widest text-luxury-gold/80"
      >
        {label}
      </label>
      <input
        id={id}
        data-ocid={ocid}
        className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-luxury-gold/60 focus:ring-1 focus:ring-luxury-gold/30 transition-all font-ui"
        {...props}
      />
    </div>
  );
}

function SelectField({
  label,
  id,
  ocid,
  options,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  id: string;
  ocid: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}) {
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="block text-xs font-ui font-semibold uppercase tracking-widest text-luxury-gold/80"
      >
        {label}
      </label>
      <select
        id={id}
        data-ocid={ocid}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-luxury-gold/60 focus:ring-1 focus:ring-luxury-gold/30 transition-all font-ui appearance-none cursor-pointer"
        style={{ backgroundColor: "rgba(7,7,7,0.8)" }}
      >
        <option value="" disabled style={{ backgroundColor: "#111111" }}>
          {placeholder}
        </option>
        {options.map((opt) => (
          <option key={opt} value={opt} style={{ backgroundColor: "#111111" }}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

interface InquiryFormProps {
  defaultFrom?: string;
  defaultAircraftType?: string;
}

export function InquiryForm({
  defaultFrom,
  defaultAircraftType,
}: InquiryFormProps = {}) {
  const { actor, isFetching } = useActor(createActor);
  const [form, setForm] = useState<FormState>({
    ...initialState,
    from: defaultFrom ?? "",
    aircraftType: defaultAircraftType ?? "",
  });
  const [submitted, setSubmitted] = useState(false);

  const mutation = useMutation({
    mutationFn: async (data: FormState) => {
      if (!actor) throw new Error("Not connected");
      const args: CreateInquiryArgs = {
        name: data.name,
        email: data.email,
        from: data.from,
        to: data.to,
        departureDate: data.departureDate,
        returnDate: data.returnDate || undefined,
        passengers: BigInt(data.passengers),
        aircraftType: data.aircraftType,
        budgetPreference: data.budgetPreference || undefined,
        phone: data.phone,
        whatsapp: data.whatsapp || undefined,
      };
      return actor.submitInquiry(args);
    },
    onSuccess: () => {
      setSubmitted(true);
      setForm(initialState);
      toast.success(
        "Inquiry submitted! Our team will contact you within 15 minutes.",
      );
    },
    onError: () => {
      toast.error(
        "Failed to submit inquiry. Please try WhatsApp for immediate assistance.",
      );
    },
  });

  const update =
    (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate(form);
  };

  if (submitted) {
    return (
      <div
        data-ocid="inquiry_form.success_state"
        className="text-center py-12 px-6 space-y-4"
      >
        <div className="w-16 h-16 rounded-full gold-gradient-bg flex items-center justify-center mx-auto">
          <Send className="w-7 h-7 text-jet-black" />
        </div>
        <h3 className="font-display text-2xl font-bold text-white">
          Inquiry Received!
        </h3>
        <p className="text-white/60 font-ui text-sm max-w-md mx-auto">
          Our aviation concierge team will contact you within 15 minutes with
          charter options.
        </p>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-ocid="inquiry_form.whatsapp_followup"
          className="inline-flex items-center gap-2 btn-gold px-6 py-3 rounded-xl text-sm font-ui font-semibold uppercase tracking-wider mt-2"
        >
          <MessageCircle className="w-4 h-4" />
          WhatsApp Us Now
        </a>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      data-ocid="inquiry_form"
      className="space-y-5"
    >
      {/* Name + Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <InputField
          label="Your Name"
          id="name"
          ocid="inquiry_form.name_input"
          placeholder="Full Name"
          value={form.name}
          onChange={update("name")}
          required
        />
        <InputField
          label="Email Address"
          id="email"
          ocid="inquiry_form.email_input"
          type="email"
          placeholder="your@email.com"
          value={form.email}
          onChange={update("email")}
          required
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <InputField
          label="From"
          id="from"
          ocid="inquiry_form.from_input"
          placeholder="Departure city / airport"
          value={form.from}
          onChange={update("from")}
          required
        />
        <InputField
          label="To"
          id="to"
          ocid="inquiry_form.to_input"
          placeholder="Destination city / airport"
          value={form.to}
          onChange={update("to")}
          required
        />
        <InputField
          label="Departure Date"
          id="departureDate"
          ocid="inquiry_form.departure_date_input"
          type="date"
          value={form.departureDate}
          onChange={update("departureDate")}
          required
        />
        <InputField
          label="Return Date (Optional)"
          id="returnDate"
          ocid="inquiry_form.return_date_input"
          type="date"
          value={form.returnDate}
          onChange={update("returnDate")}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="space-y-1.5">
          <label
            htmlFor="passengers"
            className="block text-xs font-ui font-semibold uppercase tracking-widest text-luxury-gold/80"
          >
            Passengers
          </label>
          <input
            id="passengers"
            data-ocid="inquiry_form.passengers_input"
            type="number"
            min="1"
            max="20"
            value={form.passengers}
            onChange={update("passengers")}
            className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-luxury-gold/60 focus:ring-1 focus:ring-luxury-gold/30 transition-all font-ui"
            required
          />
        </div>
        <SelectField
          label="Aircraft Type"
          id="aircraftType"
          ocid="inquiry_form.aircraft_type_select"
          options={AIRCRAFT_TYPES}
          value={form.aircraftType}
          onChange={(v) => setForm((p) => ({ ...p, aircraftType: v }))}
          placeholder="Select aircraft"
        />
        <SelectField
          label="Budget Preference"
          id="budgetPreference"
          ocid="inquiry_form.budget_select"
          options={BUDGET_OPTIONS}
          value={form.budgetPreference}
          onChange={(v) => setForm((p) => ({ ...p, budgetPreference: v }))}
          placeholder="Select budget"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <InputField
          label="Phone"
          id="phone"
          ocid="inquiry_form.phone_input"
          type="tel"
          placeholder="+91 XXXXX XXXXX"
          value={form.phone}
          onChange={update("phone")}
          required
        />
        <InputField
          label="WhatsApp Number"
          id="whatsapp"
          ocid="inquiry_form.whatsapp_input"
          type="tel"
          placeholder="+91 XXXXX XXXXX (if different)"
          value={form.whatsapp}
          onChange={update("whatsapp")}
        />
      </div>

      {/* Disclaimer */}
      <div className="flex items-start gap-2.5 p-3 rounded-lg bg-luxury-gold/5 border border-luxury-gold/15">
        <Info className="w-4 h-4 text-luxury-gold/60 mt-0.5 shrink-0" />
        <p className="text-white/50 text-xs font-ui leading-relaxed">
          Inquiry-based service only. Final availability subject to operator
          confirmation.
        </p>
      </div>

      <button
        type="submit"
        data-ocid="inquiry_form.submit_button"
        disabled={mutation.isPending || isFetching}
        className="w-full btn-gold py-4 rounded-xl text-sm font-ui font-bold uppercase tracking-widest flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {mutation.isPending ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" /> Submitting Inquiry...
          </>
        ) : (
          <>
            <Send className="w-4 h-4" /> Get Quote Within 15 Minutes
          </>
        )}
      </button>

      {mutation.isError && (
        <div
          data-ocid="inquiry_form.error_state"
          className="text-center space-y-2"
        >
          <p className="text-red-400 text-xs font-ui">
            Submission failed. Reach us instantly via WhatsApp:
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="inquiry_form.whatsapp_fallback"
            className="inline-flex items-center gap-1.5 btn-gold-outline px-5 py-2.5 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider"
          >
            <MessageCircle className="w-3.5 h-3.5" /> WhatsApp Now
          </a>
        </div>
      )}
    </form>
  );
}
