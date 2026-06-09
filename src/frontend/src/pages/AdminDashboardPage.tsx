import type { Inquiry, Operator } from "@/backend";
import { InquiryStatus, OperatorStatus, Role } from "@/backend";
import { AdminBlogCMS } from "@/components/AdminBlogCMS";
import { AdminEmptyLegManager } from "@/components/AdminEmptyLegManager";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useGetAllInquiries,
  useGetBlogPosts,
  useGetMyRole,
  useGetOperators,
  useResetAndClaimAdmin,
  useUpdateInquiryStatus,
  useUpdateOperatorStatus,
} from "@/hooks/useQueries";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import {
  BarChart3,
  Briefcase,
  Eye,
  FileText,
  LogIn,
  PenLine,
  Plane,
  Settings,
  Shield,
  Users,
} from "lucide-react";
import type React from "react";
import { useState } from "react";

function BlogTab() {
  const { data: posts = [], isLoading } = useGetBlogPosts();

  const totalPosts = posts.length;
  const published = posts.filter((p) => p.isPublished).length;
  const drafts = posts.filter((p) => !p.isPublished).length;
  const totalViews = posts.reduce((sum, p) => sum + (p.viewCount ?? 0), 0);

  const blogStats = [
    {
      label: "Total Posts",
      value: totalPosts,
      icon: <FileText className="w-4 h-4" />,
    },
    {
      label: "Published",
      value: published,
      icon: <Eye className="w-4 h-4" />,
    },
    {
      label: "Drafts",
      value: drafts,
      icon: <PenLine className="w-4 h-4" />,
    },
    {
      label: "Total Views",
      value: totalViews.toLocaleString(),
      icon: <BarChart3 className="w-4 h-4" />,
    },
  ];

  return (
    <div data-ocid="admin.blog_section" className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {blogStats.map((stat) => (
          <div
            key={stat.label}
            className="glass-card p-6 flex flex-col items-center text-center"
          >
            <div className="w-10 h-10 rounded-full bg-luxury-gold/10 border border-luxury-gold/20 flex items-center justify-center mb-3 text-luxury-gold">
              {stat.icon}
            </div>
            <p className="font-display text-3xl font-bold text-luxury-gold mb-1">
              {isLoading ? (
                <span className="inline-block w-8 h-8 bg-white/10 rounded animate-pulse" />
              ) : (
                stat.value
              )}
            </p>
            <p className="text-white/50 text-[10px] font-ui font-semibold uppercase tracking-widest">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
      <AdminBlogCMS />
    </div>
  );
}

const STATUS_COLORS: Record<string, string> = {
  pending: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
  quoted: "bg-blue-500/15 text-blue-400 border-blue-500/30",
  confirmed: "bg-green-500/15 text-green-400 border-green-500/30",
  completed: "bg-luxury-gold/15 text-luxury-gold border-luxury-gold/30",
  cancelled: "bg-red-500/15 text-red-400 border-red-500/30",
};

type Tab =
  | "analytics"
  | "inquiries"
  | "operators"
  | "customers"
  | "blog"
  | "emptyLegs";

function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-ui font-semibold uppercase tracking-wider border ${
        STATUS_COLORS[status] ?? "bg-white/10 text-white/60 border-white/20"
      }`}
    >
      {status}
    </span>
  );
}

function StatCard({
  label,
  value,
  sub,
}: { label: string; value: string | number; sub?: string }) {
  return (
    <div className="glass-card p-6">
      <p className="text-luxury-gold text-[10px] font-ui font-semibold uppercase tracking-widest mb-1">
        {label}
      </p>
      <p className="font-display text-3xl font-bold text-white">{value}</p>
      {sub && <p className="text-white/40 text-xs font-ui mt-1">{sub}</p>}
    </div>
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
          <Shield className="w-9 h-9 text-jet-black" />
        </div>
        <div>
          <h1 className="font-display text-3xl font-bold text-white mb-2">
            Sky Control
          </h1>
          <p className="text-white/50 font-ui text-sm">
            Admin portal. Sign in to continue.
          </p>
        </div>
        <button
          type="button"
          onClick={onLogin}
          data-ocid="admin.login_button"
          className="btn-gold w-full py-4 rounded-xl text-sm font-ui font-bold uppercase tracking-widest flex items-center justify-center gap-2"
        >
          <LogIn className="w-4 h-4" />
          Sign In with Internet Identity
        </button>
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  const { identity, login, loginStatus } = useInternetIdentity();
  const [activeTab, setActiveTab] = useState<Tab>("analytics");
  const [statusFilter, setStatusFilter] = useState<InquiryStatus | "all">(
    "all",
  );

  const { data: role, isLoading: roleLoading } = useGetMyRole();
  const resetAndClaimAdmin = useResetAndClaimAdmin();
  const { data: inquiries = [], isLoading: inqLoading } = useGetAllInquiries();
  const { data: operators = [], isLoading: opsLoading } = useGetOperators();
  const updateStatus = useUpdateInquiryStatus();
  const updateOpStatus = useUpdateOperatorStatus();

  if (loginStatus !== "success" || !identity) {
    return <LoginPrompt onLogin={login} />;
  }

  // Show claim panel while loading or when role is not admin
  if (roleLoading || role !== Role.admin) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: "#070707" }}
      >
        <div
          className="glass-card p-10 text-center max-w-sm space-y-6"
          data-ocid="admin.bootstrap_panel"
        >
          <div className="w-20 h-20 rounded-full gold-gradient-bg flex items-center justify-center mx-auto">
            <Shield className="w-9 h-9 text-jet-black" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-white mb-2">
              Claim Admin Access
            </h2>
            <p className="text-white/50 text-sm font-ui">
              Click below to claim admin access with your current Internet
              Identity. Only the authorised administrator can proceed.
            </p>
          </div>
          {roleLoading ? (
            <div className="py-4">
              <div className="w-8 h-8 border-2 border-luxury-gold/30 border-t-luxury-gold rounded-full animate-spin mx-auto" />
              <p className="text-white/30 text-xs font-ui mt-3">
                Checking access…
              </p>
            </div>
          ) : (
            <>
              <button
                type="button"
                onClick={() => resetAndClaimAdmin.mutate()}
                disabled={resetAndClaimAdmin.isPending}
                data-ocid="admin.claim_admin_button"
                className="btn-gold w-full py-4 rounded-xl text-sm font-ui font-bold uppercase tracking-widest flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Shield className="w-4 h-4" />
                {resetAndClaimAdmin.isPending
                  ? "Claiming…"
                  : "Claim Admin Access"}
              </button>
              {resetAndClaimAdmin.isError && (
                <p
                  className="text-red-400/70 text-xs font-ui"
                  data-ocid="admin.claim_error_state"
                >
                  Failed to claim. Please try again.
                </p>
              )}
            </>
          )}
        </div>
      </div>
    );
  }

  const filteredInquiries =
    statusFilter === "all"
      ? inquiries
      : inquiries.filter((i: Inquiry) => i.status === statusFilter);

  const customerMap = new Map<string, number>();
  for (const inq of inquiries as Inquiry[]) {
    const id = inq.customerId.toText();
    customerMap.set(id, (customerMap.get(id) ?? 0) + 1);
  }

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    {
      id: "analytics",
      label: "Analytics",
      icon: <BarChart3 className="w-4 h-4" />,
    },
    {
      id: "inquiries",
      label: "Inquiries",
      icon: <Plane className="w-4 h-4" />,
    },
    {
      id: "operators",
      label: "Operators",
      icon: <Briefcase className="w-4 h-4" />,
    },
    {
      id: "customers",
      label: "Customers",
      icon: <Users className="w-4 h-4" />,
    },
    { id: "blog", label: "Blog CMS", icon: <FileText className="w-4 h-4" /> },
    {
      id: "emptyLegs",
      label: "Empty Legs",
      icon: <Settings className="w-4 h-4" />,
    },
  ];

  return (
    <div
      className="min-h-screen flex"
      style={{ backgroundColor: "#070707" }}
      data-ocid="admin.dashboard"
    >
      {/* Sidebar */}
      <aside
        className="w-64 shrink-0 hidden md:flex flex-col border-r border-white/10"
        style={{ backgroundColor: "#0a0a0a" }}
      >
        <div className="p-6 border-b border-luxury-gold/20">
          <div className="flex items-center gap-2 mb-1">
            <Shield className="w-4 h-4 text-luxury-gold" />
            <p className="font-display text-base font-bold gold-gradient-text">
              Sky Control
            </p>
          </div>
          <p className="text-white/30 text-[10px] font-ui uppercase tracking-widest">
            Admin Portal
          </p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              data-ocid={`admin.nav_${tab.id}`}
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
        <div className="p-4 border-t border-white/10">
          <p className="text-white/20 text-[10px] font-ui text-center">
            /admin/sky-control
          </p>
        </div>
      </aside>

      {/* Mobile bottom nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 flex border-t border-white/10 bg-jet-black overflow-x-auto scrollbar-none">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            data-ocid={`admin.mobile_nav_${tab.id}`}
            className={`shrink-0 flex flex-col items-center px-3 py-2.5 text-[9px] font-ui uppercase tracking-wider gap-1 transition-colors ${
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
            Sky Charter Admin
          </p>
          <h1 className="font-display text-3xl font-bold text-white">
            {tabs.find((t) => t.id === activeTab)?.label}
          </h1>
        </div>

        {/* Analytics */}
        {activeTab === "analytics" && (
          <div data-ocid="admin.analytics_section" className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard label="Total Inquiries" value={inquiries.length} />
              <StatCard label="Operators" value={operators.length} />
              <StatCard label="Unique Customers" value={customerMap.size} />
              <StatCard
                label="Pending"
                value={
                  inquiries.filter(
                    (i: Inquiry) => i.status === InquiryStatus.pending,
                  ).length
                }
                sub="awaiting response"
              />
            </div>
            <div className="glass-card p-6">
              <h3 className="font-display text-base font-semibold text-white mb-4">
                Inquiry Status Breakdown
              </h3>
              <div className="space-y-3">
                {Object.values(InquiryStatus).map((s) => {
                  const count = inquiries.filter(
                    (i: Inquiry) => i.status === s,
                  ).length;
                  const pct = inquiries.length
                    ? Math.round((count / inquiries.length) * 100)
                    : 0;
                  return (
                    <div key={s} className="flex items-center gap-3">
                      <StatusBadge status={s} />
                      <div className="flex-1 bg-white/5 rounded-full h-1.5">
                        <div
                          className="h-1.5 rounded-full gold-gradient-bg transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="text-white/60 text-xs font-ui w-8 text-right">
                        {count}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Inquiry Management */}
        {activeTab === "inquiries" && (
          <div data-ocid="admin.inquiries_section" className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {(
                ["all", ...Object.values(InquiryStatus)] as (
                  | InquiryStatus
                  | "all"
                )[]
              ).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStatusFilter(s)}
                  data-ocid={`admin.inquiry.filter_${s}`}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-ui font-semibold uppercase tracking-wider border transition-all ${
                    statusFilter === s
                      ? "gold-gradient-bg text-jet-black border-transparent"
                      : "border-white/10 text-white/50 hover:border-white/20"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            {inqLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((n) => (
                  <Skeleton key={n} className="h-12 bg-white/5 rounded-xl" />
                ))}
              </div>
            ) : filteredInquiries.length === 0 ? (
              <div
                data-ocid="admin.inquiries.empty_state"
                className="glass-card p-10 text-center"
              >
                <Plane className="w-10 h-10 text-luxury-gold/30 mx-auto mb-3" />
                <p className="font-display text-lg text-white">No inquiries</p>
              </div>
            ) : (
              <div className="glass-card overflow-x-auto">
                <table className="w-full min-w-[800px]">
                  <thead>
                    <tr className="border-b border-white/10">
                      {[
                        "Route",
                        "Date",
                        "Aircraft",
                        "Pax",
                        "Phone",
                        "Status",
                        "Update",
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
                    {filteredInquiries.map((inq: Inquiry, idx: number) => (
                      <tr
                        key={inq.id.toString()}
                        data-ocid={`admin.inquiry.item.${idx + 1}`}
                        className="border-t border-white/5 hover:bg-white/[0.02] transition-colors"
                      >
                        <td className="px-4 py-3 text-white text-sm font-ui">
                          {inq.from} → {inq.to}
                        </td>
                        <td className="px-4 py-3 text-white/60 text-xs font-ui">
                          {inq.departureDate}
                        </td>
                        <td className="px-4 py-3 text-white/60 text-xs font-ui">
                          {inq.aircraftType}
                        </td>
                        <td className="px-4 py-3 text-white/60 text-xs font-ui">
                          {inq.passengers.toString()}
                        </td>
                        <td className="px-4 py-3 text-white/60 text-xs font-ui">
                          {inq.phone}
                        </td>
                        <td className="px-4 py-3">
                          <StatusBadge status={inq.status} />
                        </td>
                        <td className="px-4 py-3">
                          <select
                            value={inq.status}
                            onChange={(e) =>
                              updateStatus.mutate({
                                id: inq.id,
                                status: e.target.value as InquiryStatus,
                              })
                            }
                            data-ocid={`admin.inquiry.status_select.${idx + 1}`}
                            className="px-2 py-1 rounded bg-white/5 border border-white/10 text-white/70 text-[10px] font-ui focus:outline-none focus:border-luxury-gold/40"
                            style={{ backgroundColor: "#111111" }}
                          >
                            {Object.values(InquiryStatus).map((s) => (
                              <option
                                key={s}
                                value={s}
                                style={{ backgroundColor: "#111111" }}
                              >
                                {s}
                              </option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Operator Management */}
        {activeTab === "operators" && (
          <div data-ocid="admin.operators_section">
            {opsLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((n) => (
                  <Skeleton key={n} className="h-12 bg-white/5 rounded-xl" />
                ))}
              </div>
            ) : operators.length === 0 ? (
              <div
                data-ocid="admin.operators.empty_state"
                className="glass-card p-10 text-center"
              >
                <Briefcase className="w-10 h-10 text-luxury-gold/30 mx-auto mb-3" />
                <p className="font-display text-lg text-white">
                  No operators registered
                </p>
              </div>
            ) : (
              <div className="glass-card overflow-x-auto">
                <table className="w-full min-w-[700px]">
                  <thead>
                    <tr className="border-b border-white/10">
                      {[
                        "Company",
                        "Contact",
                        "Email",
                        "Phone",
                        "Status",
                        "Actions",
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
                    {(operators as Operator[]).map((op, idx) => (
                      <tr
                        key={op.id.toString()}
                        data-ocid={`admin.operator.item.${idx + 1}`}
                        className="border-t border-white/5 hover:bg-white/[0.02] transition-colors"
                      >
                        <td className="px-4 py-3 text-white text-sm font-ui">
                          {op.companyName}
                        </td>
                        <td className="px-4 py-3 text-white/60 text-xs font-ui">
                          {op.contactPerson}
                        </td>
                        <td className="px-4 py-3 text-white/60 text-xs font-ui">
                          {op.email}
                        </td>
                        <td className="px-4 py-3 text-white/60 text-xs font-ui">
                          {op.phone}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-ui font-semibold border ${
                              op.status === "approved"
                                ? "bg-green-500/15 text-green-400 border-green-500/30"
                                : op.status === "suspended"
                                  ? "bg-red-500/15 text-red-400 border-red-500/30"
                                  : "bg-yellow-500/15 text-yellow-400 border-yellow-500/30"
                            }`}
                          >
                            {op.status}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            {op.status !== OperatorStatus.approved && (
                              <button
                                type="button"
                                onClick={() =>
                                  updateOpStatus.mutate({
                                    id: op.id,
                                    status: OperatorStatus.approved,
                                  })
                                }
                                data-ocid={`admin.operator.approve_button.${idx + 1}`}
                                className="text-green-400 text-[10px] font-ui font-semibold hover:opacity-70 transition-opacity uppercase tracking-wider"
                              >
                                Approve
                              </button>
                            )}
                            {op.status !== OperatorStatus.suspended && (
                              <button
                                type="button"
                                onClick={() =>
                                  updateOpStatus.mutate({
                                    id: op.id,
                                    status: OperatorStatus.suspended,
                                  })
                                }
                                data-ocid={`admin.operator.suspend_button.${idx + 1}`}
                                className="text-red-400 text-[10px] font-ui font-semibold hover:opacity-70 transition-opacity uppercase tracking-wider"
                              >
                                Suspend
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Customer Database */}
        {activeTab === "customers" && (
          <div data-ocid="admin.customers_section">
            {customerMap.size === 0 ? (
              <div
                data-ocid="admin.customers.empty_state"
                className="glass-card p-10 text-center"
              >
                <Users className="w-10 h-10 text-luxury-gold/30 mx-auto mb-3" />
                <p className="font-display text-lg text-white">
                  No customers yet
                </p>
              </div>
            ) : (
              <div className="glass-card overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      {["Principal ID", "Total Inquiries"].map((h) => (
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
                    {Array.from(customerMap.entries()).map(
                      ([principal, count], idx) => (
                        <tr
                          key={principal}
                          data-ocid={`admin.customer.item.${idx + 1}`}
                          className="border-t border-white/5 hover:bg-white/[0.02] transition-colors"
                        >
                          <td className="px-4 py-3 text-white/70 text-xs font-mono">
                            {principal}
                          </td>
                          <td className="px-4 py-3">
                            <span className="px-2.5 py-1 rounded-full bg-luxury-gold/15 text-luxury-gold text-xs font-ui font-semibold border border-luxury-gold/30">
                              {count} {count === 1 ? "inquiry" : "inquiries"}
                            </span>
                          </td>
                        </tr>
                      ),
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Blog CMS */}
        {activeTab === "blog" && <BlogTab />}

        {/* Empty Leg Management */}
        {activeTab === "emptyLegs" && <AdminEmptyLegManager />}
      </main>
    </div>
  );
}
