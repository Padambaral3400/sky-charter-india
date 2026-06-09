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

const WHATSAPP_URL = getCityWhatsAppUrl("rajasthan");

const SERVICES = [
  {
    icon: "🔺",
    title: "Golden Triangle Air Tour",
    description:
      "Helicopter circuit covering Delhi, Jaipur, and Agra's iconic landmarks. Witness the Taj Mahal, Amber Fort, and India Gate from breathtaking altitude.",
  },
  {
    icon: "🏜️",
    title: "Desert Safari Circuit",
    description:
      "Multi-day aerial tour connecting Jodhpur, Jaisalmer, Bikaner and Barmer. Experience the golden Thar Desert landscape from the sky in royal fashion.",
  },
  {
    icon: "🏰",
    title: "Royal Palace Circuit",
    description:
      "Fly over Udaipur's City Palace, Chittorgarh Fort, Kumbhalgarh, and Ranakpur temples — the crown jewels of Rajasthani heritage from above.",
  },
];

const HIGHLIGHTS = [
  {
    name: "Mehrangarh Fort, Jodhpur",
    desc: "India's largest hilltop fort dominating the Blue City skyline",
  },
  {
    name: "Jaisalmer Golden Fort",
    desc: "The living sandstone citadel rising from the Thar Desert",
  },
  {
    name: "Udaipur City Palace",
    desc: "Majestic lakeside palace complex stretching along Lake Pichola",
  },
  {
    name: "Amber Fort, Jaipur",
    desc: "Rajput-era hilltop fortress with mirror-embedded Sheesh Mahal",
  },
];

const FAQS = [
  {
    q: "What cities can I visit by helicopter in Rajasthan?",
    a: "Jodhpur, Jaisalmer, Jaipur, Udaipur, Bikaner, Pushkar, and other locations across Rajasthan.",
  },
  {
    q: "Can I book a multi-day Rajasthan helicopter tour?",
    a: "Yes, customised multi-day helicopter tours across Rajasthan can be coordinated through our trusted operator network.",
  },
  {
    q: "What is the best season for a Rajasthan helicopter tour?",
    a: "October to March offers ideal flying conditions with clear skies and comfortable temperatures.",
  },
  {
    q: "Are group helicopter tours available in Rajasthan?",
    a: "Yes, group tours and circuits can be coordinated for families, corporate groups and travel companies.",
  },
];

const TRUST = [
  {
    icon: Shield,
    label: "Rajasthan Aviation Specialist",
    desc: "Deep expertise in Rajasthan routes and operators",
  },
  {
    icon: MapPin,
    label: "Multi-City Coordination",
    desc: "Seamless connections across all major Rajasthan cities",
  },
  {
    icon: CheckCircle,
    label: "Trusted Operator Network",
    desc: "DGCA-certified partners across the region",
  },
  {
    icon: Clock,
    label: "24/7 Concierge",
    desc: "Round-the-clock booking coordination",
  },
];

const RELATED = [
  { label: "Jodhpur Helicopter Booking", href: "/jodhpur-helicopter-booking" },
  { label: "Jaisalmer Helicopter Tour", href: "/jaisalmer-helicopter-tour" },
  { label: "Jaipur Helicopter Ride", href: "/jaipur-helicopter-ride" },
  { label: "Udaipur Luxury Charter", href: "/udaipur-luxury-charter" },
];

const faqSchemaData = FAQS.map((f) => ({ question: f.q, answer: f.a }));
const schemas = [
  createFaqSchema(faqSchemaData),
  createBreadcrumbSchema([
    { name: "Home", url: "https://skycharterindia.com" },
    {
      name: "Rajasthan Helicopter Tourism",
      url: "https://skycharterindia.com/rajasthan-helicopter-tourism",
    },
  ]),
  createServiceSchema(
    "Rajasthan Helicopter Tourism",
    "Luxury helicopter tours and aerial experiences across Rajasthan — Jodhpur, Jaisalmer, Jaipur, Udaipur and beyond.",
    ["Jodhpur", "Jaisalmer", "Jaipur", "Udaipur", "Bikaner", "Rajasthan"],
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
      data-ocid={`rajasthan_heli.faq.item.${index + 1}`}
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

export default function RajasthanHelicopterPage() {
  return (
    <main className="min-h-screen bg-[#070707]">
      <SeoHead
        title="Rajasthan Helicopter Tourism | Aerial Safari India | Sky Charter India"
        description="Explore Rajasthan from the air. Helicopter tours over Jodhpur, Jaisalmer, Jaipur, Udaipur, Pushkar and Ranthambore. Book your Rajasthan aerial experience."
        keywords="Rajasthan helicopter tourism, Rajasthan aerial tour, helicopter safari India"
        canonicalUrl="https://skycharterindia.com/rajasthan-helicopter-tourism"
        schema={schemas}
      />

      {/* Hero */}
      <section
        className="relative min-h-[78vh] flex items-center justify-center overflow-hidden"
        data-ocid="rajasthan_heli.hero_section"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          role="img"
          aria-label="Sky Charter India Rajasthan Helicopter Tourism — aerial tours over Jodhpur, Jaisalmer, Udaipur forts and desert palaces"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1476362555312-ab9e108a0b7e?w=1920')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070707]/60 via-[#070707]/40 to-[#070707]" />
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
              Rajasthan, India
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl md:text-6xl font-bold text-white leading-tight mb-4"
          >
            Rajasthan{" "}
            <span className="gold-gradient-text">Helicopter Tourism</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-ui text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed"
          >
            The Land of Kings, From Above. Aerial tours over Jodhpur, Jaisalmer,
            Jaipur and Udaipur — coordinated through our trusted operator
            network.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button
              type="button"
              data-ocid="rajasthan_heli.hero_cta_primary"
              className="btn-gold px-8 py-4 rounded-xl font-ui font-bold text-sm uppercase tracking-widest inline-flex items-center justify-center gap-2"
              onClick={() =>
                document
                  .getElementById("inquiry")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Plan Your Tour
            </button>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="rajasthan_heli.hero_whatsapp"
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
          { label: "Helicopter Booking", href: "/helicopters" },
          { label: "Rajasthan Helicopter Tourism" },
        ]}
      />

      {/* Services */}
      <section
        className="py-24 px-6"
        data-ocid="rajasthan_heli.services_section"
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3">
              Curated Experiences
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
              Rajasthan Helicopter Circuits
            </h2>
            <div
              className="mt-4 h-px w-24 mx-auto"
              style={{
                background:
                  "linear-gradient(90deg, transparent, #D4AF37, transparent)",
              }}
            />
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICES.map((svc, i) => (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card p-6 hover:border-[#D4AF37]/30 transition-smooth"
                data-ocid={`rajasthan_heli.service.item.${i + 1}`}
              >
                <div className="text-3xl mb-4">{svc.icon}</div>
                <h3 className="font-display text-white text-lg font-semibold mb-2">
                  {svc.title}
                </h3>
                <p className="font-ui text-white/60 text-sm leading-relaxed">
                  {svc.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section
        className="py-20 px-6 bg-[#111111]"
        data-ocid="rajasthan_heli.highlights_section"
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3">
              Aerial Highlights
            </p>
            <h2 className="font-display text-3xl font-bold text-white">
              Iconic Rajasthan Landmarks from the Air
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {HIGHLIGHTS.map((h, i) => (
              <motion.div
                key={h.name}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-start gap-4 glass-card p-5"
              >
                <div className="w-10 h-10 rounded-full gold-gradient-bg flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#070707]" />
                </div>
                <div>
                  <h3 className="font-display text-white font-semibold mb-1">
                    {h.name}
                  </h3>
                  <p className="font-ui text-white/55 text-sm">{h.desc}</p>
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
        data-ocid="rajasthan_heli.inquiry_section"
      >
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3">
              Start Planning
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              Plan Your Rajasthan Helicopter Tour
            </h2>
            <p className="font-ui text-white/60 text-sm">
              Inquiry-based service. Our concierge responds within 15 minutes.
            </p>
          </motion.div>
          <InquiryForm defaultFrom="Jodhpur" />
        </div>
      </section>

      {/* FAQs */}
      <section
        className="py-20 px-6 bg-[#111111]"
        data-ocid="rajasthan_heli.faq_section"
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
              Rajasthan Helicopter Tour FAQs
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
      <section className="py-20 px-6" data-ocid="rajasthan_heli.trust_section">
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
                data-ocid={`rajasthan_heli.trust.item.${i + 1}`}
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
        data-ocid="rajasthan_heli.whatsapp_cta_section"
      >
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="glass-card p-10 border border-[#D4AF37]/20">
              <div className="text-4xl mb-4">📱</div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-3">
                Ready to Fly Over Rajasthan?
              </h2>
              <p className="font-ui text-white/60 text-sm mb-8">
                Connect with our aviation concierge instantly via WhatsApp for
                route recommendations and availability.
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="rajasthan_heli.whatsapp_cta_button"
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
      <section
        className="py-20 px-6"
        data-ocid="rajasthan_heli.related_section"
      >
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
                  data-ocid={`rajasthan_heli.related.item.${i + 1}`}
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
        data-ocid="rajasthan_heli.disclaimer_section"
      >
        <div className="max-w-3xl mx-auto text-center">
          <p className="font-ui text-white/35 text-xs leading-relaxed">
            Sky Charter India works with independent operator partners across
            India. Aircraft availability, routing, scheduling, and pricing are
            subject to operator confirmation and operational approvals. Sky
            Charter India is a marketplace and concierge coordination platform —
            not an airline or aircraft operator.
          </p>
        </div>
      </section>
    </main>
  );
}
