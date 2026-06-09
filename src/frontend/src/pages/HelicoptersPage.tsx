import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { SeoHead } from "@/components/SeoHead";
import { TestimonialsSection } from "../components/TestimonialsSection";
import { SERVICE_MESSAGES, getWhatsAppUrl } from "../utils/whatsapp";
const WHATSAPP_URL = getWhatsAppUrl(SERVICE_MESSAGES.helicopters);

const HELICOPTER_SERVICES = [
  {
    icon: "🕉️",
    title: "Religious Tourism",
    desc: "Access sacred Char Dham pilgrimage sites and remote Hindu shrines unreachable by road. We coordinate with licensed operators for Kedarnath, Badrinath, Gangotri, and Yamunotri transfers.",
  },
  {
    icon: "⛰️",
    title: "Kedarnath Transfers",
    desc: "High-altitude helicopter transfers to Kedarnath shrine. Avoid trekking days and arrive in luxury. Morning and afternoon slots available through our operator network.",
  },
  {
    icon: "🌸",
    title: "Vaishno Devi Services",
    desc: "Helicopter transfers to Sanjichhat for Vaishno Devi darshan. A blessed journey made effortless — ideal for elderly devotees and VIP pilgrimages.",
  },
  {
    icon: "🏰",
    title: "Rajasthan Air Tourism",
    desc: "Exclusive aerial tours over Rajasthan's iconic forts, palaces, and desert landscapes. Mehrangarh, Amber, Jaisalmer, Umaid Bhawan — seen from above as royalty once viewed them.",
  },
  {
    icon: "🌟",
    title: "VIP Transfers",
    desc: "Executive point-to-point helicopter transfers for corporate leaders, government dignitaries, and ultra-high-net-worth individuals. Discrete, fast, and supremely comfortable.",
  },
  {
    icon: "🎡",
    title: "Joy Rides",
    desc: "Scenic aerial experiences over India's most iconic landscapes. Gift a once-in-a-lifetime perspective of sunsets over sand dunes, lake palaces, and mountain ranges.",
  },
  {
    icon: "💼",
    title: "Corporate Transfers",
    desc: "Time-critical corporate helicopter logistics. Board meetings, site visits, and inter-city transfers handled with executive-level discretion and efficiency.",
  },
  {
    icon: "🔭",
    title: "Aerial Sightseeing",
    desc: "Custom aerial sightseeing packages over India's natural wonders and architectural marvels. Curated flight paths designed around the most spectacular viewpoints.",
  },
];

const RAJASTHAN_DESTINATIONS = [
  {
    city: "Jodhpur",
    tagline: "The Blue City from Above",
    highlights: [
      "Mehrangarh Fort aerial view",
      "Blue rooftops panorama",
      "Umaid Bhawan Palace flyover",
    ],
    gradient: "from-[#1a0a4a] to-[#070707]",
  },
  {
    city: "Jaisalmer",
    tagline: "Golden City Desert Safari",
    highlights: [
      "Jaisalmer Fort from the sky",
      "Sam Sand Dunes aerial",
      "Desert sunset over dunes",
    ],
    gradient: "from-[#3a2500] to-[#070707]",
  },
  {
    city: "Udaipur",
    tagline: "City of Lakes & Palaces",
    highlights: [
      "Lake Pichola palace views",
      "Monsoon Palace flyover",
      "Fateh Sagar Lake aerial",
    ],
    gradient: "from-[#0a2a1a] to-[#070707]",
  },
  {
    city: "Jaipur",
    tagline: "Pink City Royal Tour",
    highlights: [
      "Amber Fort from air",
      "Hawa Mahal views",
      "City Palace aerial circuit",
    ],
    gradient: "from-[#2a0a1a] to-[#070707]",
  },
];

export default function HelicoptersPage() {
  return (
    <>
      <SeoHead
        title="Helicopter Booking India | Rajasthan Helicopter Tours | Sky Charter India"
        description="Book helicopters for Kedarnath, Vaishno Devi, Rajasthan tours, VIP transfers and aerial sightseeing. Pan India helicopter charter coordination."
        keywords="helicopter booking India, Rajasthan helicopter tour, helicopter charter India"
        canonicalUrl="https://skycharterindia.com/helicopters"
      />
      <PageBreadcrumb
        items={[{ label: "Home", href: "/" }, { label: "Helicopter Booking" }]}
      />
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          role="img"
          aria-label="Luxury helicopter flying over Rajasthan landscape"
          style={{
            backgroundImage:
              "url('/assets/generated/helicopters-hero.dim_1400x600.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070707]/50 via-[#070707]/30 to-[#070707]" />
        <div className="relative z-10 text-center max-w-4xl mx-auto px-6 py-24">
          <div className="inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full mb-6">
            <span className="text-xs font-ui tracking-[0.2em] uppercase text-[#D4AF37]">
              Pan India Helicopter Network
            </span>
          </div>
          <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6">
            <span className="gold-gradient-text">Premium Helicopter</span>
            <br />
            <span className="text-white">Charter Services</span>
          </h1>
          <p className="font-body text-[#ccc] text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
            From sacred Himalayan pilgrimage transfers to royal Rajasthan aerial
            tours — our operator network delivers helicopter experiences unlike
            any other.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold px-8 py-4 rounded-lg text-sm font-ui tracking-wider uppercase inline-flex items-center gap-2"
              data-ocid="helicopters.hero_whatsapp_button"
            >
              <span>💬</span> WhatsApp Now
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-outline px-8 py-4 rounded-lg text-sm font-ui tracking-wider uppercase"
              data-ocid="helicopters.hero_request_button"
            >
              Request Availability
            </a>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Services Grid */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="font-ui text-xs tracking-[0.25em] uppercase text-[#D4AF37] mb-3">
              Our Services
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
              Helicopter Charter Services
            </h2>
            <p className="font-body text-muted-foreground text-lg max-w-xl mx-auto">
              Comprehensive helicopter solutions across India through our
              trusted operator network.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HELICOPTER_SERVICES.map((svc, idx) => (
              <div
                key={svc.title}
                className="glass-card p-6 hover:border-[rgba(212,175,55,0.35)] transition-smooth group cursor-pointer"
                data-ocid={`helicopters.service-card.${idx + 1}`}
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-smooth group-hover:scale-110"
                  style={{
                    background: "rgba(212,175,55,0.1)",
                    border: "1px solid rgba(212,175,55,0.2)",
                  }}
                >
                  <span className="text-2xl">{svc.icon}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-white mb-3 group-hover:text-[#D4AF37] transition-smooth">
                  {svc.title}
                </h3>
                <p className="font-body text-muted-foreground text-sm leading-relaxed mb-5">
                  {svc.desc}
                </p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold-outline px-4 py-2 rounded-lg text-xs font-ui tracking-wider uppercase inline-block"
                  data-ocid={`helicopters.service-request-button.${idx + 1}`}
                >
                  Request
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Rajasthan Destinations */}
      <section
        className="py-24 px-6"
        style={{ background: "rgba(255,255,255,0.02)" }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="font-ui text-xs tracking-[0.25em] uppercase text-[#D4AF37] mb-3">
              Rajasthan From The Sky
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
              Royal Rajasthan Aerial Tours
            </h2>
            <p className="font-body text-muted-foreground text-lg max-w-xl mx-auto">
              Experience the majesty of Rajasthan's heritage and landscape from
              a perspective reserved for royalty.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {RAJASTHAN_DESTINATIONS.map((dest, idx) => (
              <div
                key={dest.city}
                className="glass-card p-8 relative overflow-hidden group hover:border-[rgba(212,175,55,0.3)] transition-smooth"
                data-ocid={`helicopters.rajasthan-card.${idx + 1}`}
              >
                <div className="relative z-10">
                  <h3 className="font-display text-3xl font-bold mb-1">
                    <span className="gold-gradient-text">{dest.city}</span>
                  </h3>
                  <p className="font-heading text-lg text-[#D4AF37]/70 italic mb-5">
                    {dest.tagline}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {dest.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-center gap-3 font-body text-sm text-muted-foreground"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] flex-shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold px-6 py-3 rounded-lg text-xs font-ui tracking-wider uppercase inline-block"
                    data-ocid={`helicopters.destination-book-button.${idx + 1}`}
                  >
                    Book {dest.city} Tour
                  </a>
                </div>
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
                label: "Wedding Helicopter",
                href: "/wedding-helicopter",
                icon: "💍",
                desc: "Royal baraat & bride entry",
              },
              {
                label: "Jodhpur Helicopter",
                href: "/jodhpur-helicopter",
                icon: "🔵",
                desc: "Blue city aerial tours",
              },
              {
                label: "Rajasthan Tourism",
                href: "/rajasthan-helicopter-tourism",
                icon: "🏰",
                desc: "Royal Rajasthan aerial tours",
              },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="glass-card p-6 hover:border-[rgba(212,175,55,0.35)] transition-smooth flex items-center gap-4 group"
                data-ocid={`helicopters.related-service.${link.label.toLowerCase().replace(/\s+/g, "-")}`}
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
            className="glass-card p-6"
            style={{ borderColor: "rgba(212,175,55,0.2)" }}
          >
            <p className="font-ui text-xs tracking-[0.15em] uppercase text-[#D4AF37] mb-2">
              Aviation Disclaimer
            </p>
            <p className="font-body text-muted-foreground text-sm leading-relaxed">
              All helicopter services are coordinated through our network of
              licensed and verified operator partners. Sky Charter India is a
              marketplace intermediary and is not an aircraft operator, owner,
              or airline. Service availability, routing, and scheduling are
              subject to operator confirmation, weather conditions, and
              regulatory approvals.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
