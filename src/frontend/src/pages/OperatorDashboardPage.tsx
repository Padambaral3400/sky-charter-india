import type { Inquiry, Operator } from "@/backend";
import { InquiryStatus, Role } from "@/backend";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useCreateQuote,
  useGetAllInquiries,
  useGetMyOperatorProfile,
  useGetMyRole,
  useRegisterOperator,
  useUpdateOperatorProfile,
} from "@/hooks/useQueries";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import {
  Bell,
  Briefcase,
  FileText,
  LogIn,
  LogOut,
  MessageCircle,
  Plane,
  Settings,
} from "lucide-react";
import type React from "react";
import { useState } from "react";

const WHATSAPP_BASE = "https://wa.me/91";

const STATUS_COLORS: Record<string, string> = {
  pending: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
  quoted: "bg-blue-500/15 text-blue-400 border-blue-500/30",
  confirmed: "bg-green-500/15 text-green-400 border-green-500/30",
  completed: "bg-luxury-gold/15 text-luxury-gold border-luxury-gold/30",
  cancelled: "bg-red-500/15 text-red-400 border-red-500/30",
};

type Tab = "inquiries" | "leads" | "fleet" | "quotes" | "messaging";

function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-ui font-semibold uppercase tracking-wider border ${
        STATUS_COLORS[status] ?? "bg-white/10 text-white/60 border-white/20"
      }`}
    >
      {status}
    </span>
  );
}

function LoginPrompt({ onLogin }: { onLogin: () => void }) {
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ backgroundColor: "#070707" }}
    >
      <div className="text-center space-y-6 max-w-md px-6">
        <div className="w-20 h-20 rounded-full gold-gradient-bg flex items-center justify-center mx-auto">
          <Briefcase className="w-9 h-9 text-jet-black" />
        </div>
        <div>
          <h1 className="font-display text-3xl font-bold text-white mb-2">
            Operator Portal
          </h1>
          <p className="text-white/50 font-ui text-sm">
            Sign in to manage inquiries, submit quotes, and update your fleet
            availability.
          </p>
        </div>
        <button
          type="button"
          onClick={onLogin}
          data-ocid="operator.login_button"
          className="btn-gold w-full py-4 rounded-xl text-sm font-ui font-bold uppercase tracking-widest flex items-center justify-center gap-2"
        >
          <LogIn className="w-4 h-4" />
          Sign In with Internet Identity
        </button>
      </div>
    </div>
  );
}

function QuoteForm({
  inquiry,
  onClose,
}: {
  inquiry: Inquiry;
  onClose: () => void;
}) {
  const createQuote = useCreateQuote();
  const profile = useGetMyOperatorProfile();
  const [aircraftType, setAircraftType] = useState(inquiry.aircraftType);
  const [notes, setNotes] = useState("");
  const [validUntil, setValidUntil] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const operatorId = profile.data?.id;
    if (!operatorId) return;
    createQuote.mutate(
      {
        inquiryId: inquiry.id,
        operatorId,
        aircraftType,
        notes: notes || undefined,
        validUntil,
      },
      { onSuccess: onClose },
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-jet-black/80 backdrop-blur-sm p-4">
      <div
        className="glass-card w-full max-w-md p-6"
        data-ocid="operator.quote_dialog"
      >
        <h3 className="font-display text-xl font-bold text-white mb-1">
          Create Quote
        </h3>
        <p className="text-white/40 text-xs font-ui mb-5">
          {inquiry.from} → {inquiry.to} · {inquiry.departureDate}
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="quote-aircraft-type"
              className="block text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/80"
            >
              Aircraft Type
            </label>
            <input
              id="quote-aircraft-type"
              type="text"
              value={aircraftType}
              onChange={(e) => setAircraftType(e.target.value)}
              data-ocid="operator.quote.aircraft_input"
              className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-luxury-gold/60 transition-colors font-ui"
              required
            />
          </div>
          <div className="space-y-1.5">
            <label
              htmlFor="quote-valid-until"
              className="block text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/80"
            >
              Valid Until
            </label>
            <input
              id="quote-valid-until"
              type="date"
              value={validUntil}
              onChange={(e) => setValidUntil(e.target.value)}
              data-ocid="operator.quote.valid_until_input"
              className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-luxury-gold/60 transition-colors font-ui"
              required
            />
          </div>
          <div className="space-y-1.5">
            <label
              htmlFor="quote-notes"
              className="block text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/80"
            >
              Notes (Optional)
            </label>
            <textarea
              id="quote-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              data-ocid="operator.quote.notes_textarea"
              className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-luxury-gold/60 transition-colors font-ui resize-none"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              data-ocid="operator.quote.cancel_button"
              className="flex-1 btn-gold-outline py-2.5 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={createQuote.isPending}
              data-ocid="operator.quote.submit_button"
              className="flex-1 btn-gold py-2.5 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider disabled:opacity-50"
            >
              {createQuote.isPending ? "Submitting…" : "Submit Quote"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function FleetSection() {
  const profileQuery = useGetMyOperatorProfile();
  const registerMutation = useRegisterOperator();
  const updateMutation = useUpdateOperatorProfile();
  const profile = profileQuery.data as Operator | null | undefined;

  const [form, setForm] = useState({
    companyName: "",
    contactPerson: "",
    email: "",
    phone: "",
    fleetDescription: "",
    licenseRef: "",
  });
  const [editMode, setEditMode] = useState(false);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    registerMutation.mutate(form);
  };

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    updateMutation.mutate(
      {
        fleetDescription: form.fleetDescription,
        contactPerson: form.contactPerson,
      },
      { onSuccess: () => setEditMode(false) },
    );
  };

  if (profileQuery.isLoading)
    return <Skeleton className="h-32 w-full bg-white/5 rounded-xl" />;

  if (!profile) {
    return (
      <div className="glass-card p-6">
        <h3 className="font-display text-lg font-semibold text-white mb-4">
          Register as Operator
        </h3>
        <form onSubmit={handleRegister} className="space-y-4">
          {(
            [
              ["companyName", "Company Name"],
              ["contactPerson", "Contact Person"],
              ["email", "Email"],
              ["phone", "Phone"],
              ["licenseRef", "License Reference"],
              ["fleetDescription", "Fleet Description"],
            ] as [keyof typeof form, string][]
          ).map(([field, label]) => (
            <div key={field} className="space-y-1.5">
              <label
                htmlFor={`fleet-register-${field}`}
                className="block text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/80"
              >
                {label}
              </label>
              <input
                id={`fleet-register-${field}`}
                type="text"
                value={form[field]}
                onChange={(e) =>
                  setForm((p) => ({ ...p, [field]: e.target.value }))
                }
                data-ocid={`operator.fleet.${field}_input`}
                className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-luxury-gold/60 transition-colors font-ui"
                required
              />
            </div>
          ))}
          <button
            type="submit"
            disabled={registerMutation.isPending}
            data-ocid="operator.fleet.register_button"
            className="btn-gold w-full py-3 rounded-xl text-sm font-ui font-semibold uppercase tracking-widest disabled:opacity-50"
          >
            {registerMutation.isPending
              ? "Submitting…"
              : "Register as Operator Partner"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="glass-card p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg font-semibold text-white">
          Fleet Profile
        </h3>
        <span
          className={`px-3 py-1 rounded-full text-[10px] font-ui font-semibold uppercase tracking-wider border ${
            profile.status === "approved"
              ? "bg-green-500/15 text-green-400 border-green-500/30"
              : profile.status === "suspended"
                ? "bg-red-500/15 text-red-400 border-red-500/30"
                : "bg-yellow-500/15 text-yellow-400 border-yellow-500/30"
          }`}
        >
          {profile.status}
        </span>
      </div>
      {editMode ? (
        <form onSubmit={handleUpdate} className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="fleet-edit-contact"
              className="block text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/80"
            >
              Contact Person
            </label>
            <input
              id="fleet-edit-contact"
              type="text"
              defaultValue={profile.contactPerson}
              onChange={(e) =>
                setForm((p) => ({ ...p, contactPerson: e.target.value }))
              }
              data-ocid="operator.fleet.edit_contact_input"
              className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-luxury-gold/60 transition-colors font-ui"
            />
          </div>
          <div className="space-y-1.5">
            <label
              htmlFor="fleet-edit-description"
              className="block text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/80"
            >
              Fleet Description
            </label>
            <textarea
              id="fleet-edit-description"
              defaultValue={profile.fleetDescription}
              onChange={(e) =>
                setForm((p) => ({ ...p, fleetDescription: e.target.value }))
              }
              rows={4}
              data-ocid="operator.fleet.edit_description_textarea"
              className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-luxury-gold/60 transition-colors font-ui resize-none"
            />
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setEditMode(false)}
              data-ocid="operator.fleet.cancel_edit_button"
              className="flex-1 btn-gold-outline py-2.5 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={updateMutation.isPending}
              data-ocid="operator.fleet.save_button"
              className="flex-1 btn-gold py-2.5 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider disabled:opacity-50"
            >
              {updateMutation.isPending ? "Saving…" : "Save Changes"}
            </button>
          </div>
        </form>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3">
            {(
              [
                ["Company", profile.companyName],
                ["Contact", profile.contactPerson],
                ["Email", profile.email],
                ["Phone", profile.phone],
              ] as [string, string][]
            ).map(([label, value]) => (
              <div key={label}>
                <p className="text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/60 mb-1">
                  {label}
                </p>
                <p className="text-white/70 text-sm font-ui">{value}</p>
              </div>
            ))}
          </div>
          <div>
            <p className="text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/60 mb-1">
              Fleet Description
            </p>
            <p className="text-white/70 text-sm font-ui">
              {profile.fleetDescription}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setEditMode(true)}
            data-ocid="operator.fleet.edit_button"
            className="btn-gold-outline py-2.5 px-5 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider"
          >
            Edit Profile
          </button>
        </>
      )}
    </div>
  );
}

export default function OperatorDashboardPage() {
  const { identity, login, clear, loginStatus } = useInternetIdentity();
  const [activeTab, setActiveTab] = useState<Tab>("inquiries");
  const [quotingInquiry, setQuotingInquiry] = useState<Inquiry | null>(null);

  const { data: role } = useGetMyRole();
  const { data: inquiries = [], isLoading } = useGetAllInquiries();

  const now = Date.now();
  const oneDayAgo = BigInt(now - 86400000) * BigInt(1_000_000);
  const newInquiriesCount = inquiries.filter(
    (i: Inquiry) => i.createdAt > oneDayAgo,
  ).length;
  const pendingInquiries = inquiries.filter(
    (i: Inquiry) => i.status === InquiryStatus.pending,
  );

  if (loginStatus !== "success" || !identity) {
    return <LoginPrompt onLogin={login} />;
  }

  if (role !== null && role !== undefined && role !== Role.operator) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: "#070707" }}
      >
        <div
          className="glass-card p-10 text-center max-w-sm"
          data-ocid="operator.access_restricted"
        >
          <Briefcase className="w-12 h-12 text-luxury-gold/40 mx-auto mb-4" />
          <h2 className="font-display text-2xl font-bold text-white mb-2">
            Access Restricted
          </h2>
          <p className="text-white/50 text-sm font-ui">
            Access restricted to operator accounts only.
          </p>
        </div>
      </div>
    );
  }

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    {
      id: "inquiries",
      label: "Inquiry Feed",
      icon: <Plane className="w-4 h-4" />,
    },
    {
      id: "leads",
      label: "Lead Notifications",
      icon: <Bell className="w-4 h-4" />,
    },
    {
      id: "fleet",
      label: "Fleet Availability",
      icon: <Settings className="w-4 h-4" />,
    },
    {
      id: "quotes",
      label: "Quote Management",
      icon: <FileText className="w-4 h-4" />,
    },
    {
      id: "messaging",
      label: "Customer Messaging",
      icon: <MessageCircle className="w-4 h-4" />,
    },
  ];

  return (
    <div
      className="min-h-screen flex"
      style={{ backgroundColor: "#070707" }}
      data-ocid="operator.dashboard"
    >
      {quotingInquiry && (
        <QuoteForm
          inquiry={quotingInquiry}
          onClose={() => setQuotingInquiry(null)}
        />
      )}

      {/* Sidebar */}
      <aside
        className="w-64 shrink-0 hidden md:flex flex-col border-r border-white/10"
        style={{ backgroundColor: "#0d0d0d" }}
      >
        <div className="p-6 border-b border-white/10">
          <p className="font-display text-base font-bold gold-gradient-text">
            Sky Charter India
          </p>
          <p className="text-white/40 text-[10px] font-ui mt-1 uppercase tracking-wider">
            Operator Portal
          </p>
          <button
            type="button"
            onClick={clear}
            data-ocid="operator.logout_button"
            className="mt-4 w-full flex items-center justify-center gap-2 py-2 rounded-lg text-[10px] font-ui font-semibold uppercase tracking-wider border border-[#D4AF37]/30 text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-smooth"
          >
            <LogOut className="w-3 h-3" />
            Sign Out
          </button>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              data-ocid={`operator.nav_${tab.id}`}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-ui font-medium transition-all ${
                activeTab === tab.id
                  ? "gold-gradient-bg text-jet-black"
                  : "text-white/60 hover:text-white hover:bg-white/5"
              }`}
            >
              {tab.icon}
              {tab.label}
              {tab.id === "leads" && newInquiriesCount > 0 && (
                <span className="ml-auto bg-luxury-gold text-jet-black text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {newInquiriesCount}
                </span>
              )}
            </button>
          ))}
        </nav>
      </aside>

      {/* Mobile bottom nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 flex border-t border-white/10 bg-jet-black">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            data-ocid={`operator.mobile_nav_${tab.id}`}
            className={`flex-1 flex flex-col items-center py-2.5 text-[9px] font-ui uppercase tracking-wider gap-1 transition-colors ${
              activeTab === tab.id ? "text-luxury-gold" : "text-white/40"
            }`}
          >
            {tab.icon}
            {tab.label.split(" ")[0]}
          </button>
        ))}
      </div>

      {/* Main */}
      <main className="flex-1 min-w-0 p-6 md:p-8 pb-20 md:pb-8">
        <div className="mb-8">
          <p className="text-luxury-gold text-xs font-ui font-semibold uppercase tracking-widest mb-1">
            Operator Dashboard
          </p>
          <h1 className="font-display text-3xl font-bold text-white">
            {tabs.find((t) => t.id === activeTab)?.label}
          </h1>
        </div>

        {/* Inquiry Feed */}
        {activeTab === "inquiries" && (
          <div data-ocid="operator.inquiries_section">
            {isLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((n) => (
                  <Skeleton
                    key={n}
                    className="h-16 w-full bg-white/5 rounded-xl"
                  />
                ))}
              </div>
            ) : inquiries.length === 0 ? (
              <div
                data-ocid="operator.inquiries.empty_state"
                className="glass-card p-12 text-center"
              >
                <Plane className="w-12 h-12 text-luxury-gold/40 mx-auto mb-4" />
                <p className="font-display text-xl text-white">
                  No inquiries yet
                </p>
                <p className="text-white/40 text-sm font-ui mt-2">
                  New charter inquiries will appear here.
                </p>
              </div>
            ) : (
              <div className="glass-card overflow-x-auto">
                <table className="w-full min-w-[700px]">
                  <thead>
                    <tr className="border-b border-white/10">
                      {[
                        "Route",
                        "Date",
                        "Passengers",
                        "Aircraft",
                        "Status",
                        "Action",
                      ].map((h) => (
                        <th
                          key={h}
                          className="px-4 py-3 text-left text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/60"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {inquiries.map((inq: Inquiry, idx: number) => (
                      <tr
                        key={inq.id.toString()}
                        data-ocid={`operator.inquiry.item.${idx + 1}`}
                        className="border-t border-white/5 hover:bg-white/[0.02] transition-colors"
                      >
                        <td className="px-4 py-3 text-white text-sm font-ui">
                          {inq.from} → {inq.to}
                        </td>
                        <td className="px-4 py-3 text-white/60 text-xs font-ui">
                          {inq.departureDate}
                        </td>
                        <td className="px-4 py-3 text-white/60 text-xs font-ui">
                          {inq.passengers.toString()}
                        </td>
                        <td className="px-4 py-3 text-white/60 text-xs font-ui">
                          {inq.aircraftType}
                        </td>
                        <td className="px-4 py-3">
                          <StatusBadge status={inq.status} />
                        </td>
                        <td className="px-4 py-3">
                          {inq.whatsapp && (
                            <a
                              href={`${WHATSAPP_BASE}${inq.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent("Hi, I'm calling about your Sky Charter inquiry.")}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              data-ocid={`operator.inquiry.contact.${idx + 1}`}
                              className="text-luxury-gold text-[10px] font-ui font-semibold uppercase tracking-wider hover:opacity-80 transition-opacity"
                            >
                              WhatsApp
                            </a>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Lead Notifications */}
        {activeTab === "leads" && (
          <div data-ocid="operator.leads_section">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="glass-card p-6 text-center">
                <p className="font-display text-4xl font-bold gold-gradient-text">
                  {newInquiriesCount}
                </p>
                <p className="text-white/50 text-sm font-ui mt-1">
                  New Inquiries (Last 24h)
                </p>
              </div>
              <div className="glass-card p-6 text-center">
                <p className="font-display text-4xl font-bold text-white">
                  {inquiries.length}
                </p>
                <p className="text-white/50 text-sm font-ui mt-1">
                  Total Inquiries
                </p>
              </div>
            </div>
            <div className="glass-card p-6">
              <h3 className="font-display text-base font-semibold text-white mb-4">
                Recent Inquiries (24h)
              </h3>
              {newInquiriesCount === 0 ? (
                <div data-ocid="operator.leads.empty_state">
                  <Bell className="w-10 h-10 text-luxury-gold/30 mx-auto mb-3" />
                  <p className="text-white/40 text-sm font-ui text-center">
                    No new inquiries in the last 24 hours.
                  </p>
                </div>
              ) : (
                <ul className="space-y-3">
                  {inquiries
                    .filter((i: Inquiry) => i.createdAt > oneDayAgo)
                    .map((inq: Inquiry, idx: number) => (
                      <li
                        key={inq.id.toString()}
                        data-ocid={`operator.lead.item.${idx + 1}`}
                        className="flex items-center justify-between py-3 border-b border-white/5"
                      >
                        <div>
                          <p className="text-white text-sm font-ui">
                            {inq.from} → {inq.to}
                          </p>
                          <p className="text-white/40 text-xs font-ui mt-0.5">
                            {inq.aircraftType} · {inq.passengers.toString()} pax
                          </p>
                        </div>
                        <StatusBadge status={inq.status} />
                      </li>
                    ))}
                </ul>
              )}
            </div>
          </div>
        )}

        {/* Fleet Availability */}
        {activeTab === "fleet" && (
          <div data-ocid="operator.fleet_section">
            <FleetSection />
          </div>
        )}

        {/* Quote Management */}
        {activeTab === "quotes" && (
          <div data-ocid="operator.quotes_section">
            {isLoading ? (
              <div className="space-y-3">
                {[1, 2].map((n) => (
                  <Skeleton
                    key={n}
                    className="h-16 w-full bg-white/5 rounded-xl"
                  />
                ))}
              </div>
            ) : pendingInquiries.length === 0 ? (
              <div
                data-ocid="operator.quotes.empty_state"
                className="glass-card p-12 text-center"
              >
                <FileText className="w-12 h-12 text-luxury-gold/40 mx-auto mb-4" />
                <p className="font-display text-xl text-white mb-2">
                  No pending inquiries
                </p>
                <p className="text-white/40 text-sm font-ui">
                  Pending inquiries awaiting quotes will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {pendingInquiries.map((inq: Inquiry, idx: number) => (
                  <div
                    key={inq.id.toString()}
                    data-ocid={`operator.pending_inquiry.item.${idx + 1}`}
                    className="glass-card p-5 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-ui text-white text-sm">
                        {inq.from} → {inq.to}
                      </p>
                      <p className="text-white/40 text-xs font-ui mt-0.5">
                        {inq.departureDate} · {inq.passengers.toString()} pax ·{" "}
                        {inq.aircraftType}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setQuotingInquiry(inq)}
                      data-ocid={`operator.create_quote.${idx + 1}`}
                      className="btn-gold px-5 py-2 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider whitespace-nowrap"
                    >
                      Create Quote
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Customer Messaging */}
        {activeTab === "messaging" && (
          <div data-ocid="operator.messaging_section">
            <p className="text-white/40 text-xs font-ui mb-6">
              Connect with customers directly via WhatsApp for each inquiry.
            </p>
            {inquiries.length === 0 ? (
              <div
                data-ocid="operator.messaging.empty_state"
                className="glass-card p-12 text-center"
              >
                <MessageCircle className="w-12 h-12 text-luxury-gold/40 mx-auto mb-4" />
                <p className="font-display text-xl text-white">
                  No inquiries to message
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {inquiries
                  .filter((i: Inquiry) => i.whatsapp || i.phone)
                  .map((inq: Inquiry, idx: number) => (
                    <div
                      key={inq.id.toString()}
                      data-ocid={`operator.message.item.${idx + 1}`}
                      className="glass-card p-5 flex items-center justify-between gap-4"
                    >
                      <div>
                        <p className="font-ui text-white text-sm">
                          {inq.from} → {inq.to}
                        </p>
                        <p className="text-white/40 text-xs font-ui mt-0.5">
                          {inq.aircraftType} · {inq.departureDate}
                        </p>
                      </div>
                      <a
                        href={`${WHATSAPP_BASE}${(
                          inq.whatsapp || inq.phone
                        ).replace(
                          /\D/g,
                          "",
                        )}?text=${encodeURIComponent("Hello, I'm an operator from Sky Charter India network and I'm reaching out about your inquiry.")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-ocid={`operator.message.whatsapp.${idx + 1}`}
                        className="btn-gold flex items-center gap-1.5 px-5 py-2 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider whitespace-nowrap"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        WhatsApp
                      </a>
                    </div>
                  ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
