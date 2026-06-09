import type { Inquiry, InquiryId, Quote } from "@/backend";
import { InquiryStatus } from "@/backend";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetMyInquiries, useGetMyQuotes } from "@/hooks/useQueries";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import {
  Clock,
  Download,
  Heart,
  LogIn,
  LogOut,
  Plane,
  Star,
  User,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const WHATSAPP_URL = `https://wa.me/918000978809?text=${encodeURIComponent("Hello, I need assistance with my Sky Charter booking.")}`;

const STATUS_COLORS: Record<string, string> = {
  pending: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
  quoted: "bg-blue-500/15 text-blue-400 border-blue-500/30",
  confirmed: "bg-green-500/15 text-green-400 border-green-500/30",
  completed: "bg-luxury-gold/15 text-luxury-gold border-luxury-gold/30",
  cancelled: "bg-red-500/15 text-red-400 border-red-500/30",
};

type Tab = "inquiries" | "quotes" | "timeline" | "routes" | "profile";

const DEFAULT_ROUTES = [
  { from: "Delhi", to: "Mumbai", icon: "✈️" },
  { from: "Jaipur", to: "Jaisalmer", icon: "🚁" },
  { from: "Mumbai", to: "Dubai", icon: "✈️" },
];

function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-ui font-semibold uppercase tracking-wider border ${
        STATUS_COLORS[status] ?? "bg-white/10 text-white/60 border-white/20"
      }`}
    >
      {status}
    </span>
  );
}

function QuoteRow({ inquiryId }: { inquiryId: InquiryId }) {
  const { data: quotes = [], isLoading } = useGetMyQuotes(inquiryId);
  if (isLoading)
    return (
      <tr>
        <td colSpan={4}>
          <Skeleton className="h-4 w-full bg-white/5" />
        </td>
      </tr>
    );
  if (!quotes.length) return null;
  return (
    <>
      {quotes.map((q: Quote) => (
        <tr key={q.id.toString()} className="border-t border-white/5">
          <td className="px-4 py-3 text-white/60 text-xs font-ui">
            {q.aircraftType}
          </td>
          <td className="px-4 py-3 text-white/60 text-xs font-ui">
            {q.notes ?? "—"}
          </td>
          <td className="px-4 py-3 text-white/60 text-xs font-ui">
            {q.validUntil}
          </td>
          <td className="px-4 py-3">
            <button
              type="button"
              onClick={() =>
                toast.info(
                  "Contact us on WhatsApp to receive your quote document.",
                )
              }
              className="flex items-center gap-1.5 text-luxury-gold text-[10px] font-ui font-semibold uppercase tracking-wider hover:opacity-80 transition-opacity"
              data-ocid="customer.download_quote_button"
            >
              <Download className="w-3 h-3" />
              Download
            </button>
          </td>
        </tr>
      ))}
    </>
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
          <Plane className="w-9 h-9 text-jet-black" />
        </div>
        <div>
          <h1 className="font-display text-3xl font-bold text-white mb-2">
            My Sky Charter
          </h1>
          <p className="text-white/50 font-ui text-sm">
            Sign in with Internet Identity to access your inquiries, quotes, and
            travel timeline.
          </p>
        </div>
        <button
          type="button"
          onClick={onLogin}
          data-ocid="customer.login_button"
          className="btn-gold w-full py-4 rounded-xl text-sm font-ui font-bold uppercase tracking-widest flex items-center justify-center gap-2"
        >
          <LogIn className="w-4 h-4" />
          Sign In with Internet Identity
        </button>
        <p className="text-white/25 text-xs font-ui">
          Secure · Decentralized · No password required
        </p>
      </div>
    </div>
  );
}

export default function CustomerDashboardPage() {
  const { identity, login, clear, loginStatus } = useInternetIdentity();
  const [activeTab, setActiveTab] = useState<Tab>("inquiries");
  const [displayName, setDisplayName] = useState("");
  const [editingName, setEditingName] = useState(false);

  const principalId = identity?.getPrincipal().toText() ?? "";
  const storageKey = principalId ? `sky_charter_name_${principalId}` : "";

  useEffect(() => {
    if (storageKey) {
      const saved = localStorage.getItem(storageKey);
      if (saved) setDisplayName(saved);
    }
  }, [storageKey]);

  const saveName = () => {
    if (storageKey) localStorage.setItem(storageKey, displayName);
    setEditingName(false);
    toast.success("Display name saved!");
  };

  const { data: inquiries = [], isLoading } = useGetMyInquiries();
  const confirmedInquiries = inquiries.filter(
    (i: Inquiry) => i.status === InquiryStatus.confirmed,
  );

  if (loginStatus !== "success" || !identity) {
    return <LoginPrompt onLogin={login} />;
  }

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    {
      id: "inquiries",
      label: "My Inquiries",
      icon: <Plane className="w-4 h-4" />,
    },
    {
      id: "quotes",
      label: "Quote History",
      icon: <Star className="w-4 h-4" />,
    },
    {
      id: "timeline",
      label: "Travel Timeline",
      icon: <Clock className="w-4 h-4" />,
    },
    {
      id: "routes",
      label: "Favourite Routes",
      icon: <Heart className="w-4 h-4" />,
    },
    { id: "profile", label: "My Profile", icon: <User className="w-4 h-4" /> },
  ];

  return (
    <div
      className="min-h-screen flex"
      style={{ backgroundColor: "#070707" }}
      data-ocid="customer.dashboard"
    >
      {/* Sidebar */}
      <aside
        className="w-64 shrink-0 hidden md:flex flex-col border-r border-white/10"
        style={{ backgroundColor: "#0d0d0d" }}
      >
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full gold-gradient-bg flex items-center justify-center shrink-0">
              <span className="text-jet-black font-display font-bold text-sm">
                {(displayName || "U")[0].toUpperCase()}
              </span>
            </div>
            <div className="min-w-0">
              <p className="font-display text-sm font-semibold text-white truncate">
                {displayName || "Sky Charter Guest"}
              </p>
              <p className="text-[10px] font-ui text-white/40 truncate">
                {principalId.slice(0, 12)}…
              </p>
            </div>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              data-ocid={`customer.nav_${tab.id}`}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-ui font-medium transition-all ${
                activeTab === tab.id
                  ? "gold-gradient-bg text-jet-black"
                  : "text-white/60 hover:text-white hover:bg-white/5"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-white/10 space-y-2">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="customer.whatsapp_support"
            className="w-full flex items-center justify-center gap-2 btn-gold-outline py-2.5 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider"
          >
            24/7 Concierge
          </a>
          <button
            type="button"
            onClick={clear}
            data-ocid="customer.logout_button"
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider border border-[#D4AF37]/30 text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-smooth"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile bottom nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 flex border-t border-white/10 bg-jet-black">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            data-ocid={`customer.mobile_nav_${tab.id}`}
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
            Sky Charter India
          </p>
          <h1 className="font-display text-3xl font-bold text-white">
            {tabs.find((t) => t.id === activeTab)?.label}
          </h1>
        </div>

        {activeTab === "inquiries" && (
          <div data-ocid="customer.inquiries_section">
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
                data-ocid="customer.inquiries.empty_state"
                className="glass-card p-12 text-center"
              >
                <Plane className="w-12 h-12 text-luxury-gold/40 mx-auto mb-4" />
                <p className="font-display text-xl text-white mb-2">
                  No inquiries yet
                </p>
                <p className="text-white/40 text-sm font-ui mb-6">
                  Submit a charter inquiry and your journey begins here.
                </p>
                <a
                  href="/contact"
                  data-ocid="customer.inquiries.cta_link"
                  className="inline-flex btn-gold px-6 py-3 rounded-xl text-sm font-ui font-semibold uppercase tracking-wider"
                >
                  Request a Charter
                </a>
              </div>
            ) : (
              <div className="glass-card overflow-x-auto">
                <table className="w-full min-w-[600px]">
                  <thead>
                    <tr className="border-b border-white/10">
                      {[
                        "Route",
                        "Date",
                        "Passengers",
                        "Aircraft",
                        "Status",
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
                        data-ocid={`customer.inquiry.item.${idx + 1}`}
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
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === "quotes" && (
          <div data-ocid="customer.quotes_section">
            {isLoading ? (
              <div className="space-y-3">
                {[1, 2].map((n) => (
                  <Skeleton
                    key={n}
                    className="h-16 w-full bg-white/5 rounded-xl"
                  />
                ))}
              </div>
            ) : inquiries.length === 0 ? (
              <div
                data-ocid="customer.quotes.empty_state"
                className="glass-card p-12 text-center"
              >
                <Star className="w-12 h-12 text-luxury-gold/40 mx-auto mb-4" />
                <p className="font-display text-xl text-white mb-2">
                  No quotes yet
                </p>
                <p className="text-white/40 text-sm font-ui">
                  Once you submit an inquiry, operator quotes will appear here.
                </p>
              </div>
            ) : (
              <div className="glass-card overflow-x-auto">
                <table className="w-full min-w-[500px]">
                  <thead>
                    <tr className="border-b border-white/10">
                      {["Aircraft Type", "Notes", "Valid Until", "Action"].map(
                        (h) => (
                          <th
                            key={h}
                            className="px-4 py-3 text-left text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/60"
                          >
                            {h}
                          </th>
                        ),
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {inquiries.map((inq: Inquiry) => (
                      <QuoteRow key={inq.id.toString()} inquiryId={inq.id} />
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === "timeline" && (
          <div data-ocid="customer.timeline_section">
            {confirmedInquiries.length === 0 ? (
              <div
                data-ocid="customer.timeline.empty_state"
                className="glass-card p-12 text-center"
              >
                <Clock className="w-12 h-12 text-luxury-gold/40 mx-auto mb-4" />
                <p className="font-display text-xl text-white mb-2">
                  No upcoming trips
                </p>
                <p className="text-white/40 text-sm font-ui">
                  Confirmed bookings will appear here as a timeline.
                </p>
              </div>
            ) : (
              <div className="relative pl-8 space-y-6">
                <div className="absolute left-3 top-0 bottom-0 w-px bg-luxury-gold/20" />
                {confirmedInquiries
                  .sort((a: Inquiry, b: Inquiry) =>
                    a.departureDate.localeCompare(b.departureDate),
                  )
                  .map((inq: Inquiry, idx: number) => (
                    <div
                      key={inq.id.toString()}
                      data-ocid={`customer.timeline.item.${idx + 1}`}
                      className="relative glass-card p-5"
                    >
                      <div className="absolute -left-[1.7rem] top-5 w-3 h-3 rounded-full gold-gradient-bg" />
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="font-display text-base font-semibold text-white">
                            {inq.from} → {inq.to}
                          </p>
                          <p className="text-white/50 text-xs font-ui mt-1">
                            {inq.departureDate} · {inq.passengers.toString()}{" "}
                            pax · {inq.aircraftType}
                          </p>
                        </div>
                        <StatusBadge status={inq.status} />
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "routes" && (
          <div data-ocid="customer.routes_section">
            <p className="text-white/40 text-xs font-ui mb-6">
              Frequently used routes saved for quick access.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {DEFAULT_ROUTES.map((route, idx) => (
                <div
                  key={`${route.from}-${route.to}`}
                  data-ocid={`customer.route.item.${idx + 1}`}
                  className="glass-card p-5 hover:border-luxury-gold/30 transition-all group"
                >
                  <span className="text-2xl">{route.icon}</span>
                  <p className="font-display text-base font-semibold text-white mt-2">
                    {route.from}
                  </p>
                  <p className="text-luxury-gold/60 text-xs font-ui mt-0.5">
                    → {route.to}
                  </p>
                  <a
                    href="/contact"
                    data-ocid={`customer.route.book.${idx + 1}`}
                    className="mt-3 inline-flex items-center gap-1.5 text-luxury-gold text-[10px] font-ui font-semibold uppercase tracking-wider hover:opacity-80 transition-opacity"
                  >
                    Book Again →
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "profile" && (
          <div
            data-ocid="customer.profile_section"
            className="max-w-lg space-y-6"
          >
            <div className="glass-card p-6 space-y-4">
              <h2 className="font-display text-lg font-semibold text-white">
                Account Information
              </h2>
              <div className="space-y-1.5">
                <p className="block text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/80">
                  Principal ID
                </p>
                <p className="px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white/60 text-xs font-mono break-all">
                  {principalId}
                </p>
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="customer-display-name"
                  className="block text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/80"
                >
                  Display Name
                </label>
                {editingName ? (
                  <div className="flex gap-2">
                    <input
                      id="customer-display-name"
                      type="text"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="Enter your name"
                      data-ocid="customer.profile.name_input"
                      className="flex-1 px-4 py-2.5 rounded-lg bg-white/5 border border-luxury-gold/40 text-white text-sm focus:outline-none focus:border-luxury-gold transition-colors font-ui"
                    />
                    <button
                      type="button"
                      onClick={saveName}
                      data-ocid="customer.profile.save_button"
                      className="btn-gold px-4 py-2.5 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider"
                    >
                      Save
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <p className="flex-1 px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm font-ui">
                      {displayName || "Not set"}
                    </p>
                    <button
                      type="button"
                      onClick={() => setEditingName(true)}
                      data-ocid="customer.profile.edit_button"
                      className="btn-gold-outline px-4 py-2.5 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider"
                    >
                      Edit
                    </button>
                  </div>
                )}
              </div>
            </div>
            <div className="glass-card p-6">
              <h3 className="font-display text-base font-semibold text-white mb-4">
                Need Help?
              </h3>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="customer.profile.whatsapp_button"
                className="btn-gold w-full py-3 rounded-xl text-sm font-ui font-semibold uppercase tracking-wider flex items-center justify-center gap-2"
              >
                Contact Concierge via WhatsApp
              </a>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
