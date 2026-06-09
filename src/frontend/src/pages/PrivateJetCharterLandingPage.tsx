import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { SeoHead } from "@/components/SeoHead";
import {
  createBreadcrumbSchema,
  createFaqSchema,
  createServiceSchema,
} from "@/utils/seoSchemas";
import { Link } from "@tanstack/react-router";
import {
  CheckCircle,
  ChevronDown,
  Clock,
  Globe,
  MapPin,
  MessageCircle,
  Shield,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { InquiryForm } from "../components/InquiryForm";
import { TestimonialsSection } from "../components/TestimonialsSection";
import { getCityWhatsAppUrl } from "../utils/whatsapp";

const WHATSAPP_URL = getCityWhatsAppUrl("privateJetCharter");

const JET_CATEGORIES = [
  {
    icon: "✈️",
    title: "Light Jets",
    passengers: "4–7 Passengers",
    range: "Short to Medium Range",
    description:
      "Perfect for short domestic routes. Efficient, comfortable and flexible — ideal for quick business hops and weekend getaways.",
  },
  {
    icon: "🛩️",
    title: "Midsize Jets",
    passengers: "6–9 Passengers",
    range: "Domestic & Regional",
    description:
      "Ideal for domestic and regional routes with full cabin service. Premium seating, in-flight connectivity and ample baggage capacity.",
  },
  {
    icon: "🚀",
    title: "Heavy Jets",
    passengers: "10–16 Passengers",
    range: "Long-Haul International",
    description:
      "Long-haul international charter with full flat-bed configurations, stand-up cabins and dedicated cabin crew for ultimate comfort.",
  },
  {
    icon: "🌍",
    title: "Ultra Long Range",
    passengers: "12–19 Passengers",
    range: "Non-Stop Global Reach",
    description:
      "Non-stop flights from India to Europe, US, Middle East and beyond. The pinnacle of private aviation for VIP and corporate travellers.",
  },
];

const FAQS = [
  {
    q: "How does private jet charter work in India?",
    a: "Submit your route, dates and passenger count. We coordinate through our trusted operator network and provide options for your confirmation.",
  },
  {
    q: "What types of private jets are available for charter in India?",
    a: "Light jets for 4-7 passengers, midsize jets for 6-9, super midsize for 8-12, heavy jets for 10-16, and ultra-long-range jets for 12-19 passengers.",
  },
  {
    q: "Can I charter a private jet for international routes from India?",
    a: "Yes, international private jet charters are available from India to Dubai, London, Singapore, New York and other destinations.",
  },
  {
    q: "How quickly can a private jet be arranged?",
    a: "Subject to aircraft availability and route. Domestic charters typically have 24-48 hour lead time; international may require longer lead time for permits.",
  },
];

const TRUST = [
  {
    icon: Shield,
    label: "5+ Trusted Operator Partners",
    desc: "Verified DGCA-certified aviation operators",
  },
  {
    icon: Globe,
    label: "Domestic & International",
    desc: "Pan India and global charter routes",
  },
  {
    icon: Clock,
    label: "24/7 Concierge",
    desc: "Round-the-clock booking coordination",
  },
  {
    icon: CheckCircle,
    label: "No Hidden Charges",
    desc: "Transparent inquiry-based service",
  },
];

const ROUTES = [
  { from: "Delhi", to: "Mumbai", duration: "~1h 30m" },
  { from: "Mumbai", to: "Dubai", duration: "~3h 00m" },
  { from: "Delhi", to: "Jaipur", duration: "~45m" },
  { from: "Delhi", to: "London", duration: "~9h 00m" },
  { from: "Bangalore", to: "Hyderabad", duration: "~45m" },
  { from: "Mumbai", to: "Singapore", duration: "~6h 00m" },
];

const RELATED = [
  { label: "Private Jets", href: "/private-jets" },
  { label: "Empty Leg Deals", href: "/empty-leg-deals" },
  { label: "Popular Routes", href: "/popular-routes" },
];

const faqSchemaData = FAQS.map((f) => ({ question: f.q, answer: f.a }));
const schemas = [
  createFaqSchema(faqSchemaData),
  createBreadcrumbSchema([
    { name: "Home", url: "https://skycharterindia.com" },
    {
      name: "Private Jet Charter India",
      url: "https://skycharterindia.com/private-jet-charter-india",
    },
  ]),
  createServiceSchema(
    "Private Jet Charter India",
    "Luxury private jet charter across India and internationally through our trusted operator network.",
    ["India", "Dubai", "London", "Singapore", "New York"],
  ),
];

function FaqItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className="glass-card overflow-hidden"
      data-ocid={`jet_charter.faq.item.${index + 1}`}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-6 py-5 text-left transition-smooth hover:bg-white/5"
        aria-expanded={open}
      >
        <span className="font-display text-white text-base font-semibold pr-4">
          {q}
        </span>
        <ChevronDown
          className={`w-5 h-5 text-[#D4AF37] shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="px-6 pb-5">
          <p className="font-ui text-white/65 text-sm leading-relaxed">{a}</p>
        </div>
      )}
    </motion.div>
  );
}

export default function PrivateJetCharterLandingPage() {
  return (
    <main className="min-h-screen bg-[#070707]">
      <SeoHead
        title="Private Jet Charter India | Luxury Business Aviation | Sky Charter India"
        description="Book private jet charter flights across India and internationally. Light jets, midsize jets, heavy jets and ultra-long-range jets. Trusted operator network."
        keywords="private jet charter India, luxury jet charter India, business jet India, charter flights India"
        canonicalUrl="https://skycharterindia.com/private-jet-charter-india"
        schema={schemas}
      />

      {/* Hero */}
      <section
        className="relative min-h-[78vh] flex items-center justify-center overflow-hidden"
        data-ocid="jet_charter.hero_section"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          role="img"
          aria-label="Sky Charter India Private Jet Charter — light, midsize, and heavy jets for domestic and international charter flights across India"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=1920')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070707]/55 via-[#070707]/35 to-[#070707]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070707]/70 via-transparent to-[#070707]/40" />
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6"
          >
            <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="font-ui text-xs text-[#D4AF37] uppercase tracking-widest">
              India & International
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl md:text-6xl font-bold text-white leading-tight mb-4"
          >
            Private Jet Charter{" "}
            <span className="gold-gradient-text">India</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-ui text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed"
          >
            Fly on Your Schedule, in Pure Luxury. Light jets to ultra-long-range
            aircraft — all coordinated through our trusted operator network.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button
              type="button"
              data-ocid="jet_charter.hero_cta_primary"
              className="btn-gold px-8 py-4 rounded-xl font-ui font-bold text-sm uppercase tracking-widest inline-flex items-center justify-center gap-2"
              onClick={() =>
                document
                  .getElementById("inquiry")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Request Availability
            </button>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="jet_charter.hero_whatsapp"
              className="btn-gold-outline px-8 py-4 rounded-xl font-ui font-bold text-sm uppercase tracking-widest inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Now
            </a>
          </motion.div>
        </div>
      </section>
      <PageBreadcrumb
        items={[
          { label: "Private Jets", href: "/private-jets" },
          { label: "Private Jet Charter India" },
        ]}
      />

      {/* Jet Categories */}
      <section
        className="py-24 px-6"
        data-ocid="jet_charter.categories_section"
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3">
              Aircraft Categories
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
              Private Jet Options
            </h2>
            <div
              className="mt-4 h-px w-24 mx-auto"
              style={{
                background:
                  "linear-gradient(90deg, transparent, #D4AF37, transparent)",
              }}
            />
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {JET_CATEGORIES.map((jet, i) => (
              <motion.div
                key={jet.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card p-6 hover:border-[#D4AF37]/30 transition-smooth flex flex-col"
                data-ocid={`jet_charter.category.item.${i + 1}`}
              >
                <div className="text-3xl mb-4">{jet.icon}</div>
                <h3 className="font-display text-white text-lg font-semibold mb-1">
                  {jet.title}
                </h3>
                <div className="flex items-center gap-1.5 mb-1">
                  <Users className="w-3 h-3 text-[#D4AF37]" />
                  <span className="font-ui text-[#D4AF37] text-xs">
                    {jet.passengers}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 mb-3">
                  <Globe className="w-3 h-3 text-white/40" />
                  <span className="font-ui text-white/40 text-xs">
                    {jet.range}
                  </span>
                </div>
                <p className="font-ui text-white/60 text-sm leading-relaxed flex-1">
                  {jet.description}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById("inquiry")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="mt-5 btn-gold-outline py-2.5 px-4 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider w-full"
                  data-ocid={`jet_charter.request_availability_button.${i + 1}`}
                >
                  Request Availability
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Routes */}
      <section
        className="py-20 px-6 bg-[#111111]"
        data-ocid="jet_charter.routes_section"
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3">
              Popular Routes
            </p>
            <h2 className="font-display text-3xl font-bold text-white">
              Frequently Chartered Routes
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ROUTES.map((route, i) => (
              <motion.div
                key={`${route.from}-${route.to}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="glass-card p-5 flex items-center justify-between"
                data-ocid={`jet_charter.route.item.${i + 1}`}
              >
                <div>
                  <p className="font-display text-white font-semibold text-sm">
                    {route.from} → {route.to}
                  </p>
                  <p className="font-ui text-white/45 text-xs mt-0.5">
                    Est. {route.duration}
                  </p>
                </div>
                <div className="w-8 h-8 rounded-full gold-gradient-bg flex items-center justify-center shrink-0">
                  <MapPin className="w-3.5 h-3.5 text-[#070707]" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section
        id="inquiry"
        className="py-24 px-6"
        data-ocid="jet_charter.inquiry_section"
      >
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3">
              Reserve Your Flight
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              Request Private Jet Availability
            </h2>
            <p className="font-ui text-white/60 text-sm">
              Inquiry-based service. Our concierge responds within 15 minutes.
            </p>
          </motion.div>
          <InquiryForm />
        </div>
      </section>

      {/* FAQs */}
      <section
        className="py-20 px-6 bg-[#111111]"
        data-ocid="jet_charter.faq_section"
      >
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3">
              Common Questions
            </p>
            <h2 className="font-display text-3xl font-bold text-white">
              Private Jet Charter FAQs
            </h2>
          </motion.div>
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <FaqItem key={faq.q} q={faq.q} a={faq.a} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="py-20 px-6" data-ocid="jet_charter.trust_section">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3">
              Why Choose Us
            </p>
            <h2 className="font-display text-3xl font-bold text-white">
              The Sky Charter India Promise
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TRUST.map((t, i) => (
              <motion.div
                key={t.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                className="glass-card p-6 text-center"
                data-ocid={`jet_charter.trust.item.${i + 1}`}
              >
                <div className="w-12 h-12 rounded-xl gold-gradient-bg flex items-center justify-center mx-auto mb-4">
                  <t.icon className="w-5 h-5 text-[#070707]" />
                </div>
                <h3 className="font-ui text-white font-semibold text-sm mb-1">
                  {t.label}
                </h3>
                <p className="font-ui text-white/50 text-xs leading-relaxed">
                  {t.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section
        className="py-20 px-6 bg-[#111111]"
        data-ocid="jet_charter.whatsapp_cta_section"
      >
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="glass-card p-10 border border-[#D4AF37]/20">
              <div className="text-4xl mb-4">✈️</div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-3">
                Ready to Fly Private?
              </h2>
              <p className="font-ui text-white/60 text-sm mb-8">
                Our aviation concierge is ready to find the perfect aircraft for
                your journey. Connect with us via WhatsApp for instant
                assistance.
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="jet_charter.whatsapp_cta_button"
                className="btn-gold px-10 py-4 rounded-xl font-ui font-bold text-sm uppercase tracking-widest inline-flex items-center gap-3"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp Our Concierge
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <TestimonialsSection />

      {/* Related Services */}
      <section className="py-20 px-6" data-ocid="jet_charter.related_section">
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
          <div className="flex flex-wrap gap-4 justify-center">
            {RELATED.map((r, i) => (
              <motion.div
                key={r.href}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Link
                  to={r.href}
                  data-ocid={`jet_charter.related.item.${i + 1}`}
                  className="inline-block glass-card px-6 py-3 text-sm font-ui text-[#D4AF37] border border-[#D4AF37]/20 hover:border-[#D4AF37]/50 transition-smooth rounded-lg"
                >
                  {r.label} →
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Aviation Disclaimer */}
      <section
        className="py-10 px-6 bg-[#111111]"
        data-ocid="jet_charter.disclaimer_section"
      >
        <div className="max-w-3xl mx-auto text-center">
          <p className="font-ui text-white/35 text-xs leading-relaxed">
            Sky Charter India works with independent operator partners across
            India. Aircraft availability, routing, scheduling, and pricing are
            subject to operator confirmation and operational approvals. Aircraft
            availability is subject to operator confirmation at time of booking.
            Sky Charter India is a marketplace and concierge coordination
            platform — not an airline or aircraft operator.
          </p>
        </div>
      </section>
    </main>
  );
}
