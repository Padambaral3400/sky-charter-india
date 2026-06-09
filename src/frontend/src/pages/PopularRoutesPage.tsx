import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { SeoHead } from "@/components/SeoHead";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { Badge } from "@/components/ui/badge";
import { createBreadcrumbSchema } from "@/utils/seoSchemas";
import { ChevronRight, Clock, Plane } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import { getWhatsAppUrl } from "../utils/whatsapp";

const WHATSAPP = getWhatsAppUrl("I need route availability information");

interface Route {
  id: number;
  from: string;
  to: string;
  fromCode: string;
  toCode: string;
  duration: string;
  aircraft: string;
  highlight: string;
  description: string;
  tag: string;
  category: string;
}

const routes: Route[] = [
  {
    id: 1,
    from: "Delhi",
    to: "Mumbai",
    fromCode: "DEL",
    toCode: "BOM",
    duration: "1.5 – 2 hrs",
    aircraft: "Light / Midsize Jet",
    highlight: "India's Premier Business Route",
    description:
      "The most in-demand domestic charter corridor, connecting India's political capital to its commercial hub. Constant demand from business leaders, Bollywood, and government officials.",
    tag: "Most Popular",
    category: "Business",
  },
  {
    id: 2,
    from: "Mumbai",
    to: "Dubai",
    fromCode: "BOM",
    toCode: "DXB",
    duration: "3 – 4 hrs",
    aircraft: "Heavy Jet",
    highlight: "Luxury International Route",
    description:
      "A premier international corridor for high-net-worth travellers between India's financial capital and the UAE's luxury hub. Nonstop, private, and infinitely more elegant than commercial travel.",
    tag: "International",
    category: "International",
  },
  {
    id: 3,
    from: "Delhi",
    to: "Jaipur",
    fromCode: "DEL",
    toCode: "JAI",
    duration: "45 min",
    aircraft: "Light Jet",
    highlight: "Rajasthan Gateway",
    description:
      "The fastest route to Rajasthan's Pink City. Perfect for weddings, weekend escapes, and business visits to the Rajasthan government. Skip the 4-hour drive entirely.",
    tag: "Rajasthan",
    category: "Heritage & Leisure",
  },
  {
    id: 4,
    from: "Jodhpur",
    to: "Jaisalmer",
    fromCode: "JDH",
    toCode: "JSA",
    duration: "45 min",
    aircraft: "Helicopter",
    highlight: "Desert Experience",
    description:
      "Traverse the golden Thar Desert by helicopter between Rajasthan's two most iconic fortress cities. An unforgettable aerial desert experience through one of India's most dramatic landscapes.",
    tag: "Helicopter",
    category: "Heritage & Desert",
  },
  {
    id: 5,
    from: "Delhi",
    to: "London",
    fromCode: "DEL",
    toCode: "LHR",
    duration: "8 – 9 hrs",
    aircraft: "Ultra Long Range Jet",
    highlight: "Premium Transatlantic Route",
    description:
      "The pinnacle of long-haul luxury. A nonstop private flight from India to London in an ultra-long-range aircraft, with bedroom suites, gourmet catering, and absolute privacy throughout.",
    tag: "Ultra Long Range",
    category: "International",
  },
  {
    id: 6,
    from: "Mumbai",
    to: "Goa",
    fromCode: "BOM",
    toCode: "GOI",
    duration: "~1h 20m",
    aircraft: "Light Jet",
    highlight: "Coastal Leisure Escape",
    description:
      "India's most glamorous weekend getaway by air. Arrive at Goa's shores in under 90 minutes — swap Mumbai's skyline for sun-drenched beaches without the airport queues.",
    tag: "Leisure",
    category: "Leisure & Beach",
  },
  {
    id: 7,
    from: "Delhi",
    to: "Udaipur",
    fromCode: "DEL",
    toCode: "UDR",
    duration: "~1h 30m",
    aircraft: "Light Jet",
    highlight: "City of Lakes Gateway",
    description:
      "Arrive in Rajasthan's most romantic city in under two hours. Ideal for destination weddings, anniversary celebrations, and luxury resort experiences at the Lake Pichola shores.",
    tag: "Luxury Tourism",
    category: "Luxury Tourism",
  },
  {
    id: 8,
    from: "Jaipur",
    to: "Jaisalmer",
    fromCode: "JAI",
    toCode: "JSA",
    duration: "~55m – 1h 10m",
    aircraft: "Helicopter / Light Jet",
    highlight: "Pink City to Golden Fortress",
    description:
      "Fly from the Pink City over the ancient Aravalli ranges to the golden sandstone fortress of Jaisalmer. A breathtaking aerial journey through the heart of Rajasthan's heritage corridor.",
    tag: "Heritage & Desert",
    category: "Heritage & Desert",
  },
  {
    id: 9,
    from: "Mumbai",
    to: "Jaipur",
    fromCode: "BOM",
    toCode: "JAI",
    duration: "~1h 30m",
    aircraft: "Light Jet / Midsize Jet",
    highlight: "Finance Capital to Pink City",
    description:
      "A versatile business and leisure route connecting Mumbai's corporate world to Jaipur's heritage palaces and emerging tech corridor. Popular for weekend escapes and high-profile events.",
    tag: "Business & Leisure",
    category: "Business & Leisure",
  },
  {
    id: 10,
    from: "Delhi",
    to: "Jodhpur",
    fromCode: "DEL",
    toCode: "JDH",
    duration: "~1h 10m",
    aircraft: "Light Jet",
    highlight: "Blue City Express",
    description:
      "The fastest way to reach the Mehrangarh Fort skyline and Jodhpur's famous blue-washed old city. A favourite for destination weddings and Rajasthan heritage tours.",
    tag: "Heritage Tourism",
    category: "Heritage Tourism",
  },
  {
    id: 11,
    from: "Udaipur",
    to: "Mumbai",
    fromCode: "UDR",
    toCode: "BOM",
    duration: "~1h 30m",
    aircraft: "Light Jet / Midsize Jet",
    highlight: "Seamless Return Journey",
    description:
      "Complete your Rajasthan luxury circuit with a smooth return charter from the City of Lakes to Mumbai. Flexible scheduling means you leave on your terms, not the airline's.",
    tag: "Return Journey",
    category: "Return Journey",
  },
  {
    id: 12,
    from: "Delhi",
    to: "Kedarnath",
    fromCode: "DEL",
    toCode: "KTN",
    duration: "~45m (from Dehradun/Phata)",
    aircraft: "Helicopter",
    highlight: "Sacred Himalayas Pilgrimage",
    description:
      "Reach the sacred Kedarnath shrine with divine ease. Helicopter transfers from Dehradun or Phata dramatically reduce trek time, offering elderly pilgrims and VIP devotees a serene ascent to 3,583m.",
    tag: "Pilgrimage",
    category: "Pilgrimage & Spiritual",
  },
  {
    id: 13,
    from: "Delhi",
    to: "Vaishno Devi",
    fromCode: "DEL",
    toCode: "IXM",
    duration: "~1h 15m (to Katra)",
    aircraft: "Light Jet",
    highlight: "Mata Vaishno Devi Yatra",
    description:
      "Fly privately to Katra and begin your Vaishno Devi yatra in comfort and reverence. Eliminate the exhausting road journey and arrive refreshed for one of India's most cherished pilgrimages.",
    tag: "Pilgrimage",
    category: "Pilgrimage & Spiritual",
  },
  {
    id: 14,
    from: "Mumbai",
    to: "Dubai",
    fromCode: "BOM",
    toCode: "DXB",
    duration: "~3h",
    aircraft: "Midsize Jet / Heavy Jet",
    highlight: "West India to UAE Gateway",
    description:
      "A direct private corridor from Mumbai's business district to Dubai's luxury quarter. Popular with HNI travellers, UHNW families, and corporate executives seeking seamless Gulf access.",
    tag: "International",
    category: "International",
  },
  {
    id: 15,
    from: "Delhi",
    to: "Goa",
    fromCode: "DEL",
    toCode: "GOI",
    duration: "~2h 30m",
    aircraft: "Midsize Jet",
    highlight: "Capital to Coast in 2.5 Hours",
    description:
      "Escape Delhi's pace for Goa's golden shores without layovers or queues. A midsize jet carries your group directly — from takeoff to beachside villa in under three hours.",
    tag: "Leisure",
    category: "Leisure",
  },
];

// City coordinates on the SVG map (approx. positions on a simplified India outline)
const cities: { name: string; cx: number; cy: number }[] = [
  { name: "Delhi", cx: 195, cy: 130 },
  { name: "Mumbai", cx: 145, cy: 280 },
  { name: "Jaipur", cx: 170, cy: 165 },
  { name: "Jodhpur", cx: 135, cy: 185 },
  { name: "Jaisalmer", cx: 100, cy: 190 },
  { name: "Udaipur", cx: 150, cy: 215 },
  { name: "Kedarnath", cx: 205, cy: 105 },
  { name: "Vaishno Devi", cx: 188, cy: 85 },
];

// Animated path pairs
const paths: { from: string; to: string; id: string }[] = [
  { from: "Delhi", to: "Mumbai", id: "p1" },
  { from: "Delhi", to: "Jaipur", id: "p2" },
  { from: "Jaipur", to: "Jodhpur", id: "p3" },
  { from: "Jodhpur", to: "Jaisalmer", id: "p4" },
  { from: "Mumbai", to: "Udaipur", id: "p5" },
  { from: "Delhi", to: "Kedarnath", id: "p6" },
  { from: "Delhi", to: "Vaishno Devi", id: "p7" },
];

function getCity(name: string) {
  return cities.find((c) => c.name === name)!;
}

function RouteMap() {
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);

  useEffect(() => {
    pathRefs.current.forEach((el, i) => {
      if (!el) return;
      const len = el.getTotalLength();
      el.style.strokeDasharray = `${len}`;
      el.style.strokeDashoffset = `${len}`;
      el.style.animation = `dash-draw 2s ease-in-out ${i * 0.3 + 0.5}s forwards`;
    });
  }, []);

  return (
    <svg
      viewBox="0 0 350 500"
      className="w-full max-w-sm mx-auto"
      style={{ filter: "drop-shadow(0 0 20px rgba(212,175,55,0.15))" }}
      role="img"
      aria-label="Interactive India route map showing charter flight paths between major cities"
    >
      <style>{`
        @keyframes dash-draw {
          to { stroke-dashoffset: 0; }
        }
        @keyframes city-pulse {
          0%, 100% { opacity: 0.6; r: 5; }
          50% { opacity: 1; r: 7; }
        }
        .city-dot { animation: city-pulse 2s ease-in-out infinite; }
      `}</style>

      {/* India silhouette path (simplified outline) */}
      <path
        d="M188 60 L210 70 L225 90 L218 110 L230 125 L245 135 L250 155 L240 180 L248 210 L240 240 L228 265 L210 280 L218 300 L215 325 L205 345 L195 360 L185 380 L175 395 L165 410 L150 400 L140 380 L128 360 L120 340 L115 315 L108 295 L100 270 L95 245 L92 220 L98 200 L90 175 L85 150 L92 130 L100 115 L112 100 L125 88 L140 75 L155 65 L170 60 Z"
        fill="none"
        stroke="rgba(212,175,55,0.12)"
        strokeWidth="1"
      />
      <path
        d="M188 60 L210 70 L225 90 L218 110 L230 125 L245 135 L250 155 L240 180 L248 210 L240 240 L228 265 L210 280 L218 300 L215 325 L205 345 L195 360 L185 380 L175 395 L165 410 L150 400 L140 380 L128 360 L120 340 L115 315 L108 295 L100 270 L95 245 L92 220 L98 200 L90 175 L85 150 L92 130 L100 115 L112 100 L125 88 L140 75 L155 65 L170 60 Z"
        fill="rgba(212,175,55,0.03)"
      />

      {/* Animated route lines */}
      {paths.map((p, i) => {
        const a = getCity(p.from);
        const b = getCity(p.to);
        const mx = (a.cx + b.cx) / 2;
        const my = (a.cy + b.cy) / 2 - 20;
        return (
          <path
            key={p.id}
            ref={(el) => {
              pathRefs.current[i] = el;
            }}
            d={`M${a.cx},${a.cy} Q${mx},${my} ${b.cx},${b.cy}`}
            fill="none"
            stroke="#D4AF37"
            strokeWidth="1.5"
            strokeLinecap="round"
            style={{ opacity: 0.7 }}
          />
        );
      })}

      {/* City dots + labels */}
      {cities.map((city) => (
        <g key={city.name}>
          <circle
            cx={city.cx}
            cy={city.cy}
            r="6"
            fill="rgba(212,175,55,0.25)"
            stroke="#D4AF37"
            strokeWidth="1"
            className="city-dot"
          />
          <circle cx={city.cx} cy={city.cy} r="3" fill="#D4AF37" />
          <text
            x={city.cx + 9}
            y={city.cy + 4}
            fill="rgba(255,255,255,0.8)"
            fontSize="9"
            fontFamily="Inter, sans-serif"
            fontWeight="500"
          >
            {city.name}
          </text>
        </g>
      ))}
    </svg>
  );
}

export default function PopularRoutesPage() {
  return (
    <div className="min-h-screen" style={{ background: "#070707" }}>
      <SeoHead
        title="Popular Charter Routes India | Private Jet & Helicopter Routes | Sky Charter India"
        description="Explore popular private jet and helicopter routes across India. Delhi-Mumbai, Jaipur-Jaisalmer, Udaipur, Kedarnath and more. Request availability."
        keywords="popular charter routes India, private jet routes India, helicopter routes India, Delhi Mumbai charter, Kedarnath helicopter, Rajasthan air tour"
        canonicalUrl="https://skycharterindia.com/popular-routes"
        schema={createBreadcrumbSchema([
          { name: "Home", url: "https://skycharterindia.com/" },
          {
            name: "Popular Routes",
            url: "https://skycharterindia.com/popular-routes",
          },
        ])}
      />
      <PageBreadcrumb
        items={[{ label: "Home", href: "/" }, { label: "Popular Routes" }]}
        skipSchema={true}
      />
      {/* Hero */}
      <section className="relative min-h-[65vh] flex items-center justify-center overflow-hidden">
        {/* CSS background image — candidate for <picture> conversion for improved lazy loading */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          role="img"
          aria-label="Popular private jet and helicopter routes across India map"
          style={{
            backgroundImage:
              "url('/assets/generated/popular-routes-hero.dim_1600x900.jpg')",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(7,7,7,0.55) 0%, rgba(7,7,7,0.35) 40%, rgba(7,7,7,0.92) 100%)",
          }}
        />
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge className="mb-6 bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/30 font-ui text-xs tracking-widest uppercase px-4 py-1.5">
              Charter Route Network
            </Badge>
            <h1 className="font-display text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Popular
              <br />
              <span className="gold-gradient-text">Charter Routes</span>
            </h1>
            <p className="text-white/70 font-body text-lg md:text-xl max-w-2xl mx-auto mb-8">
              Fly India&apos;s most iconic routes in unmatched privacy and
              luxury. Domestic, regional, and international — all coordinated
              through our trusted operator network.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Map + Routes Split */}
      <section className="py-24 px-6" style={{ background: "#0a0a0a" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* SVG Map */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:sticky lg:top-24"
            >
              <div className="glass-card p-8 border border-[#D4AF37]/15">
                <h2 className="font-display text-2xl font-bold text-white mb-2 text-center">
                  India{" "}
                  <span className="gold-gradient-text">Route Network</span>
                </h2>
                <p className="text-white/40 font-body text-xs text-center mb-8 tracking-wide uppercase">
                  Key charter hubs & helicopter tourism zones
                </p>
                <RouteMap />
                <div className="mt-6 flex items-center justify-center gap-6 text-xs text-white/40 font-body">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-px bg-[#D4AF37]" />
                    <span>Charter Route</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#D4AF37] opacity-60" />
                    <span>Aviation Hub</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Route Cards */}
            <div className="space-y-6">
              {routes.map((route, i) => (
                <motion.div
                  key={route.id}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  data-ocid={`popular-routes.route.item.${route.id}`}
                  className="glass-card p-7 hover:border-[#D4AF37]/30 transition-smooth"
                >
                  {/* Route Header */}
                  <div className="flex items-start justify-between mb-5">
                    <div className="flex items-center gap-4">
                      <div className="text-center">
                        <div className="font-display text-lg font-bold text-white">
                          {route.from}
                        </div>
                        <div className="text-white/40 font-ui text-xs">
                          {route.fromCode}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 px-3">
                        <div
                          className="w-8 h-px"
                          style={{ background: "rgba(212,175,55,0.4)" }}
                        />
                        <Plane className="w-4 h-4 text-[#D4AF37]" />
                        <div
                          className="w-8 h-px"
                          style={{ background: "rgba(212,175,55,0.4)" }}
                        />
                      </div>
                      <div className="text-center">
                        <div className="font-display text-lg font-bold text-white">
                          {route.to}
                        </div>
                        <div className="text-white/40 font-ui text-xs">
                          {route.toCode}
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1.5 flex-shrink-0 ml-3">
                      <Badge className="bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 text-xs">
                        {route.tag}
                      </Badge>
                      <Badge className="bg-white/5 text-white/50 border border-white/10 text-xs">
                        {route.category}
                      </Badge>
                    </div>
                  </div>

                  <div className="text-[#D4AF37] font-ui text-xs tracking-widest uppercase mb-2">
                    {route.highlight}
                  </div>
                  <p className="text-white/60 font-body text-sm leading-relaxed mb-5">
                    {route.description}
                  </p>

                  {/* Meta row */}
                  <div className="flex flex-wrap gap-4 mb-6">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span className="text-white/60 font-body text-sm">
                        {route.duration}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Plane className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span className="text-white/60 font-body text-sm">
                        {route.aircraft}
                      </span>
                    </div>
                  </div>

                  <a
                    href={WHATSAPP}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-ocid={`popular-routes.request_button.${route.id}`}
                    className="btn-gold-outline px-6 py-2.5 rounded-lg text-xs font-semibold tracking-wider uppercase flex items-center gap-2 w-full justify-center"
                  >
                    Request Availability
                    <ChevronRight className="w-3.5 h-3.5" />
                  </a>
                </motion.div>
              ))}
            </div>
          </div>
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
              { label: "Helicopters", href: "/helicopters" },
              { label: "Empty Leg Deals", href: "/empty-leg-deals" },
            ].map((r, i) => (
              <motion.a
                key={r.href}
                href={r.href}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                data-ocid={`popular-routes.related.item.${i + 1}`}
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
              Your Route Not Listed?
              <br />
              <span className="gold-gradient-text">We Fly Anywhere.</span>
            </h2>
            <p className="text-white/50 font-body mb-8">
              Contact our team for availability on any domestic or international
              route through our operator network.
            </p>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="popular-routes.whatsapp_cta"
              className="btn-gold px-10 py-4 rounded-lg text-sm font-semibold tracking-wider uppercase inline-flex items-center gap-3"
            >
              <span>💬</span> Request Custom Route
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
