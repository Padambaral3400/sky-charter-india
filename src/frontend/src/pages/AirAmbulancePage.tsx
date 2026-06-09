import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { SeoHead } from "@/components/SeoHead";
import { TestimonialsSection } from "../components/TestimonialsSection";
import { SERVICE_MESSAGES, getWhatsAppUrl } from "../utils/whatsapp";
const WHATSAPP_URL = getWhatsAppUrl(SERVICE_MESSAGES.airAmbulance);
const EMERGENCY_NUMBER = "+91 80009 78809";

const AIR_AMBULANCE_SERVICES = [
  {
    icon: "💊",
    title: "ICU Aircraft",
    subtitle: "Fully Equipped Flying Intensive Care",
    description:
      "Aircraft configured as airborne ICUs with ventilators, cardiac monitors, defibrillators, and IV systems. Designed for critically ill patients requiring intensive monitoring during long-distance transport. Staffed by trained medical crews through our operator network.",
    features: [
      "Ventilator & oxygen supply",
      "Cardiac monitoring equipment",
      "IV infusion systems",
      "Trained medical attendant",
    ],
    urgent: false,
  },
  {
    icon: "🚑",
    title: "Medical Evacuation",
    subtitle: "Rapid Patient Transfer Services",
    description:
      "Time-sensitive patient evacuation from remote locations, smaller cities, or disaster zones to advanced medical centres. Our operator network covers Pan India and can be mobilised rapidly for critical situations where ground transport is not viable.",
    features: [
      "Remote location access",
      "Pan India coverage",
      "Hospital-to-hospital transfers",
      "24/7 mobilisation",
    ],
    urgent: true,
  },
  {
    icon: "❤️",
    title: "Organ Transport",
    subtitle: "Time-Critical Medical Logistics",
    description:
      "Organ transport is among the most time-sensitive operations in medicine. We coordinate dedicated aircraft for organ transport with priority clearances and direct routing to ensure transplant viability windows are met. Every second is coordinated with precision.",
    features: [
      "Priority routing coordination",
      "Temperature-controlled transport",
      "Medical escort coordination",
      "Hospital advance notification",
    ],
    urgent: true,
  },
  {
    icon: "⚡",
    title: "Emergency Air Transfers",
    subtitle: "24/7 Emergency Response",
    description:
      "Around-the-clock emergency air transfer coordination for acute medical situations. Whether it's a cardiac event, trauma case, or critical deterioration requiring immediate specialist intervention — our team coordinates the fastest possible air response.",
    features: [
      "24/7 availability",
      "Acute emergency response",
      "Trauma & cardiac cases",
      "Specialist hospital connections",
    ],
    urgent: true,
  },
];

const TRUST_INDICATORS = [
  {
    icon: "⚡",
    title: "Rapid Coordination",
    stat: "<15 Min",
    desc: "Average response time from inquiry to operator confirmation for air ambulance requests.",
  },
  {
    icon: "🌐",
    title: "Medical Support Network",
    stat: "Pan India",
    desc: "Network of certified medical aviation operators with qualified on-board medical staff available across India.",
  },
  {
    icon: "🗺️",
    title: "Nationwide Access",
    stat: "200+ Airports",
    desc: "Access to major commercial airports, private airstrips, and helipads for comprehensive coverage.",
  },
];

export default function AirAmbulancePage() {
  return (
    <>
      <SeoHead
        title="Air Ambulance India | Emergency Medical Aviation | Sky Charter India"
        description="24/7 air ambulance coordination. ICU aircraft, medical evacuation, organ transport and emergency transfers. Rapid response across India."
        keywords="air ambulance India, medical air transfer, emergency aircraft India"
        canonicalUrl="https://skycharterindia.com/air-ambulance"
      />
      <PageBreadcrumb
        items={[{ label: "Home", href: "/" }, { label: "Air Ambulance" }]}
      />
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          role="img"
          aria-label="ICU-equipped air ambulance aircraft for emergency medical transport"
          style={{
            backgroundImage:
              "url('/assets/generated/air-ambulance-hero.dim_1400x600.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070707]/70 via-[#070707]/50 to-[#070707]" />
        <div className="relative z-10 text-center max-w-5xl mx-auto px-6 py-24">
          <div
            className="inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full mb-6"
            style={{ borderColor: "rgba(212,175,55,0.3)" }}
          >
            <span className="text-[#D4AF37] text-sm">⚡</span>
            <span className="text-xs font-ui tracking-[0.2em] uppercase text-[#D4AF37]">
              24/7 Emergency Coordination
            </span>
          </div>
          <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6">
            <span className="gold-gradient-text">Emergency Air Ambulance</span>
            <br />
            <span className="text-white">Services India</span>
          </h1>
          <p className="font-body text-[#ccc] text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-8">
            When every second counts, our operator network mobilises the fastest
            possible air medical response. Pan India coverage. 24/7
            coordination. Compassionate, swift, and reliable.
          </p>
          {/* Emergency Contact Prominent Display */}
          <div
            className="glass-card inline-flex items-center gap-4 px-8 py-4 rounded-xl mb-8"
            style={{ borderColor: "rgba(212,175,55,0.4)" }}
          >
            <span className="text-2xl">📞</span>
            <div className="text-left">
              <p className="font-ui text-xs tracking-wider text-[#D4AF37] uppercase">
                Emergency Helpline
              </p>
              <p className="font-display text-2xl font-bold text-white">
                {EMERGENCY_NUMBER}
              </p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold px-10 py-5 rounded-lg text-base font-ui tracking-wider uppercase inline-flex items-center gap-3"
              data-ocid="air-ambulance.hero_emergency_button"
            >
              <span>🚑</span> Request Emergency Assistance
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-outline px-8 py-5 rounded-lg text-base font-ui tracking-wider uppercase"
              data-ocid="air-ambulance.hero_whatsapp_button"
            >
              WhatsApp Now
            </a>
          </div>
        </div>
      </section>

      {/* Trust Indicators Bar */}
      <section
        className="py-12 px-6"
        style={{
          background: "rgba(212,175,55,0.04)",
          borderTop: "1px solid rgba(212,175,55,0.15)",
          borderBottom: "1px solid rgba(212,175,55,0.15)",
        }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TRUST_INDICATORS.map((trust, idx) => (
              <div
                key={trust.title}
                className="flex items-center gap-6 glass-card p-6"
                data-ocid={`air-ambulance.trust-indicator.${idx + 1}`}
              >
                <div
                  className="w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: "rgba(212,175,55,0.1)",
                    border: "1px solid rgba(212,175,55,0.25)",
                  }}
                >
                  <span className="text-2xl">{trust.icon}</span>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-white mb-0.5">
                    {trust.stat}
                  </p>
                  <p className="font-ui text-sm font-semibold text-[#D4AF37] mb-1">
                    {trust.title}
                  </p>
                  <p className="font-body text-xs text-muted-foreground leading-relaxed">
                    {trust.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Services */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="font-ui text-xs tracking-[0.25em] uppercase text-[#D4AF37] mb-3">
              Our Services
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
              Air Medical Services
            </h2>
            <p className="font-body text-muted-foreground text-lg max-w-xl mx-auto">
              Comprehensive air ambulance solutions coordinated through our
              certified operator network.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {AIR_AMBULANCE_SERVICES.map((svc, idx) => (
              <div
                key={svc.title}
                className="glass-card p-8 hover:border-[rgba(212,175,55,0.3)] transition-smooth group"
                style={
                  svc.urgent ? { borderColor: "rgba(212,175,55,0.15)" } : {}
                }
                data-ocid={`air-ambulance.service-card.${idx + 1}`}
              >
                <div className="flex items-start gap-5 mb-5">
                  <div
                    className="w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: "rgba(212,175,55,0.1)",
                      border: "1px solid rgba(212,175,55,0.2)",
                    }}
                  >
                    <span className="text-3xl">{svc.icon}</span>
                  </div>
                  <div>
                    {svc.urgent && (
                      <span
                        className="inline-block px-2 py-0.5 rounded text-xs font-ui tracking-wider uppercase mb-2"
                        style={{
                          background: "rgba(212,175,55,0.12)",
                          color: "#D4AF37",
                          border: "1px solid rgba(212,175,55,0.3)",
                        }}
                      >
                        24/7 Available
                      </span>
                    )}
                    <h3 className="font-display text-2xl font-bold text-white group-hover:text-[#D4AF37] transition-smooth">
                      {svc.title}
                    </h3>
                    <p className="font-ui text-sm text-[#D4AF37]/70 mt-0.5">
                      {svc.subtitle}
                    </p>
                  </div>
                </div>

                <p className="font-body text-muted-foreground text-sm leading-relaxed mb-6">
                  {svc.description}
                </p>

                <div className="grid grid-cols-2 gap-2 mb-6">
                  {svc.features.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-center gap-2 font-body text-xs text-muted-foreground"
                    >
                      <span className="w-1 h-1 rounded-full bg-[#D4AF37] flex-shrink-0" />
                      {feat}
                    </div>
                  ))}
                </div>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold w-full py-3 rounded-lg text-sm font-ui tracking-wider uppercase text-center block"
                  data-ocid={`air-ambulance.service-request-button.${idx + 1}`}
                >
                  Request Assistance
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* 24/7 Coordination Section */}
      <section
        className="py-20 px-6"
        style={{ background: "rgba(212,175,55,0.03)" }}
      >
        <div className="max-w-5xl mx-auto">
          <div
            className="glass-card p-12 md:p-16 text-center relative overflow-hidden"
            style={{ borderColor: "rgba(212,175,55,0.3)" }}
          >
            <div
              className="absolute inset-0 opacity-5"
              style={{
                background:
                  "radial-gradient(circle at center, #D4AF37 0%, transparent 70%)",
              }}
            />
            <div className="relative z-10">
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8"
                style={{
                  background: "rgba(212,175,55,0.1)",
                  border: "2px solid rgba(212,175,55,0.3)",
                }}
              >
                <span className="text-4xl">🕒</span>
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
                24/7 Emergency{" "}
                <span className="gold-gradient-text">Coordination</span>
              </h2>
              <p className="font-body text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto mb-10">
                Medical emergencies do not follow business hours. Our air
                ambulance coordination team is available around the clock to
                connect you with the right aircraft, crew, and medical personnel
                through our operator network.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10 max-w-lg mx-auto">
                {[
                  "ICU-configured aircraft",
                  "Qualified medical staff",
                  "Priority routing",
                  "Family coordination",
                  "Hospital notifications",
                  "Insurance documentation",
                ].map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-3 font-body text-sm text-[#ccc]"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#D4AF37] flex-shrink-0" />
                    {feature}
                  </div>
                ))}
              </div>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold px-12 py-5 rounded-lg text-base font-ui tracking-wider uppercase inline-flex items-center gap-3"
                data-ocid="air-ambulance.cta_emergency_button"
              >
                <span>⚡</span> Request Emergency Assistance
              </a>
              <div className="mt-6">
                <p className="font-body text-muted-foreground text-sm">
                  Or call directly:{" "}
                  <a
                    href="tel:+918000978809"
                    className="text-[#D4AF37] hover:underline font-semibold"
                    data-ocid="air-ambulance.emergency_phone_link"
                  >
                    {EMERGENCY_NUMBER}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TestimonialsSection />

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
                label: "Medical Air Transfer",
                href: "/medical-air-transfer-india",
                icon: "🩺",
                desc: "ICU & critical care flights",
              },
              {
                label: "Private Jets",
                href: "/private-jets",
                icon: "✈️",
                desc: "Charter coordination",
              },
              {
                label: "Contact Us",
                href: "/contact",
                icon: "📞",
                desc: "Speak to our team now",
              },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="glass-card p-6 hover:border-[rgba(212,175,55,0.35)] transition-smooth flex items-center gap-4 group"
                data-ocid={`air-ambulance.related-service.${link.label.toLowerCase().replace(/\s+/g, "-")}`}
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

      {/* Disclaimer */}
      <section className="py-10 px-6">
        <div className="max-w-4xl mx-auto">
          <div
            className="glass-card p-6"
            style={{ borderColor: "rgba(212,175,55,0.2)" }}
          >
            <p className="font-ui text-xs tracking-[0.15em] uppercase text-[#D4AF37] mb-2">
              Important Notice
            </p>
            <p className="font-body text-muted-foreground text-sm leading-relaxed">
              Air ambulance services are coordinated through licensed operator
              partners in our network. Sky Charter India is a marketplace
              intermediary and not an aircraft operator, airline, or medical
              service provider. All air ambulance arrangements are subject to
              aircraft availability, operator confirmation, and operational
              approvals. In any life-threatening emergency, please first contact
              local emergency services (112).
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
