import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { SeoHead } from "@/components/SeoHead";
import { TestimonialsSection } from "../components/TestimonialsSection";
import { SERVICE_MESSAGES, getWhatsAppUrl } from "../utils/whatsapp";
const WHATSAPP_URL = getWhatsAppUrl(SERVICE_MESSAGES.privateJets);

interface AircraftCategory {
  name: string;
  passengers: string;
  range: string;
  speed: string;
  baggage: string;
  description: string;
  icon: string;
}

const AIRCRAFT_CATEGORIES: AircraftCategory[] = [
  {
    name: "Light Jets",
    passengers: "4–7 Passengers",
    range: "Up to 3,200 km",
    speed: "740–780 km/h",
    baggage: "1.2–1.5 m³",
    description:
      "Ideal for short-haul domestic routes and time-sensitive travel. Light jets offer exceptional efficiency with premium onboard comfort.",
    icon: "✈",
  },
  {
    name: "Midsize Jets",
    passengers: "6–9 Passengers",
    range: "Up to 4,800 km",
    speed: "800–850 km/h",
    baggage: "2.0–2.8 m³",
    description:
      "The perfect balance of range, speed, and cabin luxury. Midsize jets are preferred for domestic and regional international travel.",
    icon: "✈",
  },
  {
    name: "Super Midsize Jets",
    passengers: "8–12 Passengers",
    range: "Up to 6,300 km",
    speed: "850–900 km/h",
    baggage: "3.0–3.5 m³",
    description:
      "Elevated cabins with stand-up height, advanced entertainment systems, and the range to connect India with destinations across Asia and the Middle East.",
    icon: "✈",
  },
  {
    name: "Heavy Jets",
    passengers: "10–16 Passengers",
    range: "Up to 10,000 km",
    speed: "880–920 km/h",
    baggage: "4.5–5.5 m³",
    description:
      "Designed for long-range international travel with spacious cabin configurations, sleeping areas, and full galley service for transcontinental journeys.",
    icon: "✈",
  },
  {
    name: "Ultra Long Range Jets",
    passengers: "12–19 Passengers",
    range: "Up to 14,000+ km",
    speed: "900–956 km/h",
    baggage: "6.0–8.0 m³",
    description:
      "The pinnacle of private aviation. Ultra long range jets connect Delhi to London non-stop, offering bedroom suites, private offices, and the highest levels of inflight luxury.",
    icon: "✈",
  },
];

export default function PrivateJetsPage() {
  return (
    <>
      <SeoHead
        title="Private Jet Charter India | Luxury Business Aviation | Sky Charter India"
        description="Charter light jets, midsize jets, heavy jets and ultra-long-range jets across India. Trusted operators, 24/7 concierge. Request availability today."
        keywords="private jet charter India, luxury jet rental India, business aviation India"
        canonicalUrl="https://skycharterindia.com/private-jets"
      />
      <PageBreadcrumb
        items={[{ label: "Home", href: "/" }, { label: "Private Jets" }]}
      />
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          role="img"
          aria-label="Premium private jet charter aircraft on runway ready for departure"
          style={{
            backgroundImage:
              "url('/assets/generated/private-jets-hero.dim_1400x600.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070707]/60 via-[#070707]/40 to-[#070707]" />
        <div className="relative z-10 text-center max-w-4xl mx-auto px-6 py-24">
          <div className="inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full mb-6">
            <span className="text-xs font-ui tracking-[0.2em] uppercase text-[#D4AF37]">
              Trusted Operator Network
            </span>
          </div>
          <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6">
            <span className="gold-gradient-text">Private Jet Charter</span>
            <br />
            <span className="text-white">Services India</span>
          </h1>
          <p className="font-body text-[#ccc] text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
            Access India's most exclusive charter aircraft through our curated
            network of trusted operator partners. From short domestic hops to
            transcontinental journeys — we coordinate every detail.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold px-8 py-4 rounded-lg text-sm font-ui tracking-wider uppercase inline-flex items-center gap-2"
              data-ocid="private-jets.hero_whatsapp_button"
            >
              <span>💬</span> WhatsApp Now
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-outline px-8 py-4 rounded-lg text-sm font-ui tracking-wider uppercase"
              data-ocid="private-jets.hero_quote_button"
            >
              Request Availability
            </a>
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <div className="section-divider" />

      {/* Aircraft Categories */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="font-ui text-xs tracking-[0.25em] uppercase text-[#D4AF37] mb-3">
              Aircraft Categories
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
              Choose Your Category
            </h2>
            <p className="font-body text-muted-foreground text-lg max-w-2xl mx-auto">
              Each aircraft category is available through our verified operator
              network. Final availability is subject to operator confirmation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {AIRCRAFT_CATEGORIES.map((cat, idx) => (
              <div
                key={cat.name}
                className="glass-card p-8 hover:border-[rgba(212,175,55,0.3)] transition-smooth group"
                data-ocid={`private-jets.category-card.${idx + 1}`}
              >
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center mb-4"
                      style={{
                        background: "rgba(212,175,55,0.12)",
                        border: "1px solid rgba(212,175,55,0.25)",
                      }}
                    >
                      <span className="text-xl text-[#D4AF37]">{cat.icon}</span>
                    </div>
                    <h3 className="font-display text-2xl md:text-3xl font-bold text-white group-hover:text-[#D4AF37] transition-smooth">
                      {cat.name}
                    </h3>
                    <p className="font-ui text-[#D4AF37] text-sm tracking-wide mt-1">
                      {cat.passengers}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="glass-card px-3 py-1 text-xs font-ui tracking-wider text-[#D4AF37] uppercase">
                      Category {idx + 1}
                    </span>
                  </div>
                </div>

                <p className="font-body text-muted-foreground leading-relaxed mb-6">
                  {cat.description}
                </p>

                {/* Specs Grid */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {[
                    { label: "Flight Range", value: cat.range },
                    { label: "Cruise Speed", value: cat.speed },
                    { label: "Baggage", value: cat.baggage },
                  ].map((spec) => (
                    <div
                      key={spec.label}
                      className="text-center p-3 rounded-lg"
                      style={{ background: "rgba(255,255,255,0.03)" }}
                    >
                      <p className="font-display text-sm font-semibold text-white">
                        {spec.value}
                      </p>
                      <p className="font-ui text-xs text-muted-foreground mt-1">
                        {spec.label}
                      </p>
                    </div>
                  ))}
                </div>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold w-full py-3 rounded-lg text-sm font-ui tracking-wider uppercase text-center block"
                  data-ocid={`private-jets.request-availability-button.${idx + 1}`}
                >
                  Request Availability
                </a>
              </div>
            ))}

            {/* Ultra Long Range spans full width on large */}
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <div className="section-divider" />

      {/* Why Choose Section */}
      <section
        className="py-20 px-6"
        style={{ background: "rgba(255,255,255,0.02)" }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              {
                icon: "🛡",
                title: "Verified Operators",
                desc: "Every partner in our network is verified for safety standards and operational excellence.",
              },
              {
                icon: "⚡",
                title: "Rapid Response",
                desc: "Receive charter options and availability within 15 minutes of your inquiry.",
              },
              {
                icon: "🎯",
                title: "Pan India Access",
                desc: "Charter coordination across all major airports and private airstrips in India.",
              },
            ].map((item) => (
              <div key={item.title} className="glass-card p-8">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h4 className="font-display text-xl text-white font-semibold mb-3">
                  {item.title}
                </h4>
                <p className="font-body text-muted-foreground text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section
        className="py-16 px-6"
        style={{ background: "rgba(255,255,255,0.015)" }}
      >
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display text-2xl font-bold text-white mb-8 text-center">
            Related <span className="gold-gradient-text">Services</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                label: "Empty Leg Deals",
                href: "/empty-leg-deals",
                icon: "💺",
                desc: "Discounted availability flights",
              },
              {
                label: "VIP Concierge",
                href: "/vip-concierge",
                icon: "👑",
                desc: "End-to-end luxury coordination",
              },
              {
                label: "Popular Routes",
                href: "/popular-routes",
                icon: "🗺️",
                desc: "Most-requested charter routes",
              },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="glass-card p-6 hover:border-[rgba(212,175,55,0.35)] transition-smooth flex items-center gap-4 group"
                data-ocid={`private-jets.related-service.${link.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <span className="text-2xl">{link.icon}</span>
                <div>
                  <p className="font-display text-sm font-bold text-white group-hover:text-[#D4AF37] transition-smooth">
                    {link.label}
                  </p>
                  <p className="font-body text-xs text-muted-foreground mt-0.5">
                    {link.desc}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection />

      {/* Disclaimer */}
      <section className="py-10 px-6">
        <div className="max-w-4xl mx-auto">
          <div
            className="glass-card p-6 border-[rgba(212,175,55,0.2)]"
            style={{ borderColor: "rgba(212,175,55,0.2)" }}
          >
            <p className="font-ui text-xs tracking-[0.15em] uppercase text-[#D4AF37] mb-2">
              Aviation Disclaimer
            </p>
            <p className="font-body text-muted-foreground text-sm leading-relaxed">
              Aircraft availability subject to operator confirmation. Sky
              Charter India is a marketplace platform and acts as a coordination
              intermediary between clients and independent aircraft operators.
              We are not an airline, aircraft owner, or aircraft operator. All
              charter arrangements are subject to operator confirmation,
              regulatory approvals, and operational feasibility.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
