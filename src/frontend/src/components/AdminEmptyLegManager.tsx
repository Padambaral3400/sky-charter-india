import type { EmptyLegDeal, EmptyLegDealId } from "@/backend";
import { AvailabilityStatus } from "@/backend";
import {
  useCreateEmptyLegDeal,
  useDeleteEmptyLegDeal,
  useGetEmptyLegDeals,
  useUpdateEmptyLegDeal,
} from "@/hooks/useQueries";
import { Edit, Plus, Trash2 } from "lucide-react";
import { useState } from "react";

type DealForm = {
  route: string;
  aircraftCategory: string;
  departureWindow: string;
  availabilityStatus: AvailabilityStatus;
};

const EMPTY_FORM: DealForm = {
  route: "",
  aircraftCategory: "Midsize Jet",
  departureWindow: "",
  availabilityStatus: AvailabilityStatus.available,
};

const STATUS_OPTS: AvailabilityStatus[] = [
  AvailabilityStatus.available,
  AvailabilityStatus.reserved,
  AvailabilityStatus.sold,
];

const STATUS_COLORS: Record<AvailabilityStatus, string> = {
  available: "bg-green-500/15 text-green-400 border-green-500/30",
  reserved: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
  sold: "bg-red-500/15 text-red-400 border-red-500/30",
};

export function AdminEmptyLegManager() {
  const { data: deals = [], isLoading } = useGetEmptyLegDeals();
  const createMutation = useCreateEmptyLegDeal();
  const updateMutation = useUpdateEmptyLegDeal();
  const deleteMutation = useDeleteEmptyLegDeal();

  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<EmptyLegDealId | null>(null);
  const [form, setForm] = useState<DealForm>(EMPTY_FORM);

  const set =
    (field: keyof DealForm) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm((p) => ({ ...p, [field]: e.target.value }));

  const openEdit = (deal: EmptyLegDeal) => {
    setForm({
      route: deal.route,
      aircraftCategory: deal.aircraftCategory,
      departureWindow: deal.departureWindow,
      availabilityStatus: deal.availabilityStatus,
    });
    setEditId(deal.id);
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editId !== null) {
      updateMutation.mutate(
        { id: editId, args: form },
        {
          onSuccess: () => {
            setShowForm(false);
            setEditId(null);
          },
        },
      );
    } else {
      createMutation.mutate(form, { onSuccess: () => setShowForm(false) });
    }
  };

  return (
    <div data-ocid="admin.empty_legs_section" className="space-y-6">
      <div className="flex items-center justify-between">
        <div />
        <button
          type="button"
          onClick={() => {
            setForm(EMPTY_FORM);
            setEditId(null);
            setShowForm(true);
          }}
          data-ocid="admin.empty_legs.new_button"
          className="btn-gold flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Deal
        </button>
      </div>

      {showForm && (
        <div className="glass-card p-6">
          <h3 className="font-display text-lg font-semibold text-white mb-4">
            {editId !== null ? "Edit Deal" : "New Empty Leg Deal"}
          </h3>
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <div>
              <label
                htmlFor="el-route"
                className="block text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/80 mb-1.5"
              >
                Route
              </label>
              <input
                id="el-route"
                type="text"
                value={form.route}
                onChange={set("route")}
                placeholder="Delhi → Mumbai"
                data-ocid="admin.empty_legs.route_input"
                className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-luxury-gold/60 transition-colors font-ui"
                required
              />
            </div>
            <div>
              <label
                htmlFor="el-aircraft"
                className="block text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/80 mb-1.5"
              >
                Aircraft Category
              </label>
              <input
                id="el-aircraft"
                type="text"
                value={form.aircraftCategory}
                onChange={set("aircraftCategory")}
                data-ocid="admin.empty_legs.aircraft_input"
                className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-luxury-gold/60 transition-colors font-ui"
                required
              />
            </div>
            <div>
              <label
                htmlFor="el-departure-window"
                className="block text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/80 mb-1.5"
              >
                Departure Window
              </label>
              <input
                id="el-departure-window"
                type="text"
                value={form.departureWindow}
                onChange={set("departureWindow")}
                placeholder="Jun 15 – Jun 20, 2026"
                data-ocid="admin.empty_legs.window_input"
                className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-luxury-gold/60 transition-colors font-ui"
                required
              />
            </div>
            <div>
              <label
                htmlFor="el-status"
                className="block text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/80 mb-1.5"
              >
                Availability Status
              </label>
              <select
                id="el-status"
                value={form.availabilityStatus}
                onChange={set("availabilityStatus")}
                data-ocid="admin.empty_legs.status_select"
                className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-luxury-gold/60 transition-colors font-ui"
                style={{ backgroundColor: "#111111" }}
              >
                {STATUS_OPTS.map((s) => (
                  <option
                    key={s}
                    value={s}
                    style={{ backgroundColor: "#111111" }}
                  >
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2 flex gap-3">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                data-ocid="admin.empty_legs.cancel_button"
                className="flex-1 btn-gold-outline py-2.5 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={createMutation.isPending || updateMutation.isPending}
                data-ocid="admin.empty_legs.save_button"
                className="flex-1 btn-gold py-2.5 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider disabled:opacity-50"
              >
                {createMutation.isPending || updateMutation.isPending
                  ? "Saving…"
                  : "Save Deal"}
              </button>
            </div>
          </form>
        </div>
      )}

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-14 bg-white/5 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : deals.length === 0 ? (
        <div
          data-ocid="admin.empty_legs.empty_state"
          className="glass-card p-10 text-center"
        >
          <p className="font-display text-lg text-white">No empty leg deals</p>
          <p className="text-white/40 text-sm font-ui mt-2">
            Create deals to display on the public Empty Leg Deals page.
          </p>
        </div>
      ) : (
        <div className="glass-card overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="border-b border-white/10">
                {[
                  "Route",
                  "Aircraft",
                  "Departure Window",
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
              {(deals as EmptyLegDeal[]).map((deal, idx) => (
                <tr
                  key={deal.id.toString()}
                  data-ocid={`admin.empty_leg.item.${idx + 1}`}
                  className="border-t border-white/5 hover:bg-white/[0.02] transition-colors"
                >
                  <td className="px-4 py-3 text-white text-sm font-ui">
                    {deal.route}
                  </td>
                  <td className="px-4 py-3 text-white/60 text-xs font-ui">
                    {deal.aircraftCategory}
                  </td>
                  <td className="px-4 py-3 text-white/60 text-xs font-ui">
                    {deal.departureWindow}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-ui font-semibold border ${
                        STATUS_COLORS[deal.availabilityStatus] ??
                        "bg-white/5 text-white/40 border-white/10"
                      }`}
                    >
                      {deal.availabilityStatus}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(deal)}
                        data-ocid={`admin.empty_leg.edit_button.${idx + 1}`}
                        className="text-luxury-gold hover:opacity-70 transition-opacity"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteMutation.mutate(deal.id)}
                        data-ocid={`admin.empty_leg.delete_button.${idx + 1}`}
                        className="text-red-400/60 hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
