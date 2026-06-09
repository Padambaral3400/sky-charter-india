import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { SeoHead } from "@/components/SeoHead";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import { getWhatsAppUrl } from "../utils/whatsapp";

const WHATSAPP = getWhatsAppUrl("I need empty leg deal information");

type AvailabilityStatus = "Available" | "Limited" | "Reserved";

const deals: {
  id: number;
  route: string;
  from: string;
  to: string;
  aircraft: string;
  window: string;
  status: AvailabilityStatus;
  duration: string;
}[] = [
  {
    id: 1,
    route: "Delhi → Mumbai",
    from: "Delhi (DEL)",
    to: "Mumbai (BOM)",
    aircraft: "Light Jet",
    window: "2–4 June 2025, Flexible",
    status: "Available",
    duration: "~1.5 hrs",
  },
  {
    id: 2,
    route: "Mumbai → Goa",
    from: "Mumbai (BOM)",
    to: "Goa (GOI)",
    aircraft: "Midsize Jet",
    window: "5–7 June 2025, Morning",
    status: "Limited",
    duration: "~1 hr",
  },
  {
    id: 3,
    route: "Jaipur → Delhi",
    from: "Jaipur (JAI)",
    to: "Delhi (DEL)",
    aircraft: "Light Jet",
    window: "8–10 June 2025, Flexible",
    status: "Available",
    duration: "~45 min",
  },
  {
    id: 4,
    route: "Delhi → Dubai",
    from: "Delhi (DEL)",
    to: "Dubai (DXB)",
    aircraft: "Heavy Jet",
    window: "12–14 June 2025, Evening",
    status: "Reserved",
    duration: "~3.5 hrs",
  },
  {
    id: 5,
    route: "Hyderabad → Mumbai",
    from: "Hyderabad (HYD)",
    to: "Mumbai (BOM)",
    aircraft: "Midsize Jet",
    window: "15–17 June 2025, Flexible",
    status: "Available",
    duration: "~1.5 hrs",
  },
  {
    id: 6,
    route: "Mumbai → London",
    from: "Mumbai (BOM)",
    to: "London (LHR)",
    aircraft: "Ultra Long Range Jet",
    window: "20–22 June 2025, Night Dep.",
    status: "Limited",
    duration: "~9 hrs",
  },
];

const statusConfig: Record<
  AvailabilityStatus,
  { color: string; bg: string; border: string }
> = {
  Available: {
    color: "#4ade80",
    bg: "rgba(74,222,128,0.1)",
    border: "rgba(74,222,128,0.3)",
  },
  Limited: {
    color: "#D4AF37",
    bg: "rgba(212,175,55,0.1)",
    border: "rgba(212,175,55,0.3)",
  },
  Reserved: {
    color: "#94a3b8",
    bg: "rgba(148,163,184,0.1)",
    border: "rgba(148,163,184,0.3)",
  },
};

export default function EmptyLegDealsPage() {
  return (
    <div className="min-h-screen" style={{ background: "#070707" }}>
      <SeoHead
        title="Empty Leg Flights India | Discounted Charter Deals | Sky Charter India"
        description="Request empty leg flight deals across India. Luxury private jet and helicopter charter at reduced rates. Limited availability — inquire now."
        keywords="empty leg flights India, cheap private jet India, discounted charter flights"
        canonicalUrl="https://skycharterindia.com/empty-leg-deals"
      />
      <PageBreadcrumb
        items={[{ label: "Home", href: "/" }, { label: "Empty Leg Deals" }]}
      />
      {/* Hero */}
      <section className="relative min-h-[65vh] flex items-center justify-center overflow-hidden">
        {/* CSS background image — candidate for <picture> conversion for improved lazy loading */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          role="img"
          aria-label="Empty leg private jet deals available for luxury charter flights"
          style={{
            backgroundImage:
              "url('/assets/generated/empty-leg-hero.dim_1600x900.jpg')",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(7,7,7,0.5), rgba(7,7,7,0.4) 40%, rgba(7,7,7,0.9))",
          }}
        />
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge className="mb-6 bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/30 font-ui text-xs tracking-widest uppercase px-4 py-1.5">
              Exclusive Availability
            </Badge>
            <h1 className="font-display text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Empty Leg
              <br />
              <span className="gold-gradient-text">Flight Deals</span>
            </h1>
            <p className="text-white/70 font-body text-lg md:text-xl max-w-2xl mx-auto mb-6 leading-relaxed">
              Premium aircraft repositioning flights — an opportunity to
              experience luxury charter aviation on select routes through our
              operator network.
            </p>
          </motion.div>
        </div>
      </section>

      {/* What Are Empty Legs */}
      <section
        style={{
          background: "rgba(212,175,55,0.04)",
          borderTop: "1px solid rgba(212,175,55,0.1)",
          borderBottom: "1px solid rgba(212,175,55,0.1)",
        }}
      >
        <div className="max-w-4xl mx-auto px-6 py-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="font-display text-3xl font-bold text-white mb-4">
              What Are{" "}
              <span className="gold-gradient-text">Empty Leg Flights?</span>
            </h2>
            <p className="text-white/60 font-body leading-relaxed max-w-2xl mx-auto">
              When a private aircraft is booked for a one-way journey, the
              return or repositioning flight may be offered with limited
              availability. These empty leg slots provide an opportunity to
              experience luxury charter travel on these specific routes.
              Availability is strictly subject to operator schedules and can
              change at any time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Deal Cards */}
      <section className="py-24 px-6" style={{ background: "#0a0a0a" }}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
              Current <span className="gold-gradient-text">Availability</span>
            </h2>
            <p className="text-white/50 font-body text-lg">
              Inquire directly — no pricing displayed. Subject to operator
              confirmation.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {deals.map((deal, i) => {
              const st = statusConfig[deal.status];
              return (
                <motion.div
                  key={deal.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  data-ocid={`empty-leg.deal.item.${deal.id}`}
                  className="glass-card p-8 group hover:border-[#D4AF37]/30 transition-smooth flex flex-col"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-white mb-1">
                        {deal.route}
                      </h3>
                      <span className="text-white/40 font-body text-sm">
                        {deal.duration}
                      </span>
                    </div>
                    <span
                      className="text-xs font-ui font-semibold tracking-wider uppercase px-3 py-1.5 rounded-full flex-shrink-0 ml-4"
                      style={{
                        color: st.color,
                        background: st.bg,
                        border: `1px solid ${st.border}`,
                      }}
                    >
                      {deal.status}
                    </span>
                  </div>

                  <div className="space-y-3 mb-8 flex-1">
                    {[
                      { label: "From", value: deal.from },
                      { label: "To", value: deal.to },
                    ].map((row) => (
                      <div key={row.label}>
                        <div className="flex justify-between items-center">
                          <span className="text-white/40 font-ui text-xs tracking-wide uppercase">
                            {row.label}
                          </span>
                          <span className="text-white/80 font-body text-sm">
                            {row.value}
                          </span>
                        </div>
                        <div
                          className="h-px mt-3"
                          style={{ background: "rgba(255,255,255,0.06)" }}
                        />
                      </div>
                    ))}
                    <div className="flex justify-between items-center">
                      <span className="text-white/40 font-ui text-xs tracking-wide uppercase">
                        Aircraft
                      </span>
                      <Badge className="bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 text-xs">
                        {deal.aircraft}
                      </Badge>
                    </div>
                    <div
                      className="h-px"
                      style={{ background: "rgba(255,255,255,0.06)" }}
                    />
                    <div className="flex justify-between items-center">
                      <span className="text-white/40 font-ui text-xs tracking-wide uppercase">
                        Window
                      </span>
                      <span className="text-white/80 font-body text-sm">
                        {deal.window}
                      </span>
                    </div>
                  </div>

                  <a
                    href={WHATSAPP}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-ocid={`empty-leg.request_button.${deal.id}`}
                    className="btn-gold-outline px-5 py-3 rounded-lg text-xs font-semibold tracking-wider uppercase flex items-center justify-center gap-2 w-full"
                  >
                    Request Deal Information
                    <ChevronRight className="w-3.5 h-3.5" />
                  </a>
                </motion.div>
              );
            })}
          </div>

          {/* Disclaimer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 glass-card border border-[#D4AF37]/10 p-6 flex items-start gap-4"
            data-ocid="empty-leg.disclaimer"
          >
            <AlertCircle className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
            <p className="text-white/50 font-body text-sm leading-relaxed">
              <span className="text-[#D4AF37] font-semibold">
                Important Notice:
              </span>{" "}
              All empty leg deals displayed are subject to operator
              confirmation. Aircraft availability can change at any time due to
              primary booking commitments, weather, or operational requirements.
              Sky Charter India acts as a marketplace platform and does not
              operate any aircraft. Final availability confirmation rests solely
              with the operator.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-20 px-6" style={{ background: "#0a0a0a" }}>
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <p className="font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3">
              Explore More
            </p>
            <h2 className="font-display text-2xl font-bold text-white">
              Related Services
            </h2>
          </motion.div>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { label: "Private Jets", href: "/private-jets" },
              { label: "Popular Routes", href: "/popular-routes" },
              { label: "Fleet Categories", href: "/fleet-categories" },
            ].map((r, i) => (
              <motion.a
                key={r.href}
                href={r.href}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                data-ocid={`empty-leg.related.item.${i + 1}`}
                className="inline-block glass-card px-6 py-3 font-ui text-sm text-[#D4AF37] hover:border-[#D4AF37]/40 hover:bg-[#D4AF37]/5 transition-smooth rounded-xl"
              >
                {r.label}
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection />

      {/* CTA */}
      <section className="py-20 px-6" style={{ background: "#070707" }}>
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl font-bold text-white mb-4">
              Interested in an
              <br />
              <span className="gold-gradient-text">Empty Leg Route?</span>
            </h2>
            <p className="text-white/50 font-body mb-8">
              Contact our team directly for the latest availability. No pricing
              — inquiry based only.
            </p>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="empty-leg.whatsapp_cta"
              className="btn-gold px-10 py-4 rounded-lg text-sm font-semibold tracking-wider uppercase inline-flex items-center gap-3"
            >
              <span>💬</span> WhatsApp for Availability
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
