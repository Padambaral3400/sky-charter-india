import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { SeoHead } from "@/components/SeoHead";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, ChevronRight } from "lucide-react";
import { motion } from "motion/react";

const WHATSAPP = "https://wa.me/918000978809";

const categories = [
  {
    id: 1,
    name: "Light Jets",
    emoji: "✈️",
    passengerRange: "4 – 7",
    range: "~3,000 km",
    speed: "~750 km/h",
    baggage: "Moderate (softbags preferred)",
    typicalRoutes: ["Delhi → Mumbai", "Mumbai → Goa", "Delhi → Jaipur"],
    advantages: [
      "Most economical charter option",
      "Access to shorter runways",
      "Ideal for domestic point-to-point",
      "Quick boarding & turnaround",
    ],
    examples: "Citation CJ3, Phenom 300, Learjet 45",
    tag: "Domestic",
  },
  {
    id: 2,
    name: "Midsize Jets",
    emoji: "🛫",
    passengerRange: "6 – 9",
    range: "~5,000 km",
    speed: "~850 km/h",
    baggage: "Good — full standing cabin",
    typicalRoutes: ["Delhi → Dubai", "Mumbai → Colombo", "Delhi → Kathmandu"],
    advantages: [
      "Stand-up cabin for comfort",
      "Regional international capability",
      "Full galley and lavatory",
      "Best value for 6-8 passengers",
    ],
    examples: "Citation XLS, Hawker 800, Learjet 60",
    tag: "Regional",
  },
  {
    id: 3,
    name: "Heavy Jets",
    emoji: "🛩️",
    passengerRange: "10 – 16",
    range: "~9,000 km",
    speed: "~900 km/h",
    baggage: "Large — full wardrobe capacity",
    typicalRoutes: ["Mumbai → London", "Delhi → Singapore", "India → Europe"],
    advantages: [
      "Transcontinental range",
      "Luxury cabin with full beds",
      "Conference facilities available",
      "Ideal for large groups",
    ],
    examples: "Gulfstream G450, Global 5000, Falcon 900",
    tag: "International",
  },
  {
    id: 4,
    name: "Helicopters",
    emoji: "🚁",
    passengerRange: "2 – 12",
    range: "~600 km",
    speed: "~250 km/h",
    baggage: "Limited — luggage restrictions apply",
    typicalRoutes: [
      "Jodhpur → Jaisalmer",
      "Delhi → Agra",
      "Kedarnath Transfers",
    ],
    advantages: [
      "Point-to-point without airport",
      "Scenic aerial experiences",
      "Remote destination access",
      "Wedding baraat arrivals",
    ],
    examples: "Bell 407, AgustaWestland AW139, AS350",
    tag: "Regional & Tourism",
  },
];

export default function FleetCategoriesPage() {
  return (
    <div className="min-h-screen" style={{ background: "#070707" }}>
      <SeoHead
        title="Aircraft Fleet Categories | Jets & Helicopters | Sky Charter India"
        description="Browse light jets, midsize jets, heavy jets, ultra-long-range jets and helicopters available through our trusted operator network."
        keywords="aircraft categories India, private jet types India, helicopter charter categories"
        canonicalUrl="https://skycharterindia.com/fleet-categories"
      />
      <PageBreadcrumb
        items={[{ label: "Home", href: "/" }, { label: "Fleet Categories" }]}
      />
      {/* Hero */}
      <section className="relative min-h-[65vh] flex items-center justify-center overflow-hidden">
        {/* CSS background image — candidate for <picture> conversion for improved lazy loading */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          role="img"
          aria-label="Aircraft fleet categories including light jets midsize and heavy jets"
          style={{
            backgroundImage:
              "url('/assets/generated/fleet-categories-hero.dim_1600x900.jpg')",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(7,7,7,0.55) 0%, rgba(7,7,7,0.3) 40%, rgba(7,7,7,0.92) 100%)",
          }}
        />
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge className="mb-6 bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/30 font-ui text-xs tracking-widest uppercase px-4 py-1.5">
              Trusted Operator Network
            </Badge>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Aircraft Categories
              <br />
              <span className="gold-gradient-text">Available Through Our</span>
              <br />
              Operator Network
            </h1>
            <p className="text-white/70 font-body text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              From nimble light jets to ultra-long-range heavies, our operator
              partners provide access to every category of luxury charter
              aircraft across India and beyond.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Cards */}
      <section className="py-24 px-6" style={{ background: "#0a0a0a" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                data-ocid={`fleet.category.item.${cat.id}`}
                className="glass-card p-8 hover:border-[#D4AF37]/30 transition-smooth"
              >
                {/* Card Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="text-5xl">{cat.emoji}</div>
                    <div>
                      <h3 className="font-display text-2xl font-bold text-white">
                        {cat.name}
                      </h3>
                      <span className="text-[#D4AF37] font-ui text-xs tracking-widest uppercase">
                        {cat.passengerRange} Passengers
                      </span>
                    </div>
                  </div>
                  <Badge className="bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 text-xs flex-shrink-0">
                    {cat.tag}
                  </Badge>
                </div>

                {/* Specs Table */}
                <div className="space-y-2 mb-6">
                  {[
                    { label: "Passengers", value: cat.passengerRange },
                    { label: "Range", value: cat.range },
                    { label: "Cruise Speed", value: cat.speed },
                    { label: "Baggage", value: cat.baggage },
                  ].map((spec) => (
                    <div
                      key={spec.label}
                      className="flex justify-between items-center py-2"
                      style={{
                        borderBottom: "1px solid rgba(255,255,255,0.06)",
                      }}
                    >
                      <span className="text-white/40 font-ui text-xs tracking-wide uppercase">
                        {spec.label}
                      </span>
                      <span className="text-white/80 font-body text-sm">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Typical Routes */}
                <div className="mb-6">
                  <div className="text-white/40 font-ui text-xs tracking-wide uppercase mb-3">
                    Common Routes
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {cat.typicalRoutes.map((r) => (
                      <span
                        key={r}
                        className="px-3 py-1 rounded-full text-xs font-body text-white/60"
                        style={{
                          background: "rgba(255,255,255,0.05)",
                          border: "1px solid rgba(255,255,255,0.08)",
                        }}
                      >
                        {r}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Key Advantages */}
                <div className="mb-6">
                  <div className="text-white/40 font-ui text-xs tracking-wide uppercase mb-3">
                    Key Advantages
                  </div>
                  <ul className="space-y-1.5">
                    {cat.advantages.map((adv) => (
                      <li key={adv} className="flex items-start gap-2">
                        <span className="text-[#D4AF37] text-xs mt-0.5">◆</span>
                        <span className="text-white/60 font-body text-sm">
                          {adv}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="text-white/30 font-body text-xs mb-6 italic">
                  e.g. {cat.examples}
                </div>

                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid={`fleet.request_button.${cat.id}`}
                  className="btn-gold-outline px-6 py-3 rounded-lg text-xs font-semibold tracking-wider uppercase flex items-center justify-center gap-2 w-full"
                >
                  Request Availability
                  <ChevronRight className="w-3.5 h-3.5" />
                </a>
              </motion.div>
            ))}
          </div>

          {/* Disclaimer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 glass-card border border-[#D4AF37]/10 p-6 flex items-start gap-4"
            data-ocid="fleet.disclaimer"
          >
            <AlertCircle className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
            <p className="text-white/50 font-body text-sm leading-relaxed">
              <span className="text-[#D4AF37] font-semibold">Disclaimer:</span>{" "}
              Aircraft available through our operator network. Actual aircraft
              type and specifications are subject to operator availability and
              confirmation. Sky Charter India does not own or operate any
              aircraft — we coordinate with trusted operator partners on your
              behalf.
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
              { label: "Empty Leg Deals", href: "/empty-leg-deals" },
              { label: "Popular Routes", href: "/popular-routes" },
            ].map((r, i) => (
              <motion.a
                key={r.href}
                href={r.href}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                data-ocid={`fleet.related.item.${i + 1}`}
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
              Not Sure Which
              <br />
              <span className="gold-gradient-text">Aircraft to Choose?</span>
            </h2>
            <p className="text-white/50 font-body mb-8">
              Our aviation concierge will recommend the ideal aircraft category
              for your route, group size, and travel requirements.
            </p>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="fleet.whatsapp_cta"
              className="btn-gold px-10 py-4 rounded-lg text-sm font-semibold tracking-wider uppercase inline-flex items-center gap-3"
            >
              <span>💬</span> Get Expert Guidance
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
