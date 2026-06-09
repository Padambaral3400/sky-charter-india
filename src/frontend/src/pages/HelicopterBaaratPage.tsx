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
  Star,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { InquiryForm } from "../components/InquiryForm";
import { TestimonialsSection } from "../components/TestimonialsSection";
import { getCityWhatsAppUrl } from "../utils/whatsapp";

const WHATSAPP_URL = getCityWhatsAppUrl("helicopterBaraat");

const SERVICES = [
  {
    icon: "👑",
    title: "Royal Groom Entry",
    description:
      "Dramatic helicopter landing for the groom's baraat arrival at the venue. A regal entrance that guests will talk about for years — coordinated with precision.",
  },
  {
    icon: "🌸",
    title: "Flower Shower Entry",
    description:
      "Helicopter hover with floral petal shower for a cinematic wedding moment. Subject to site clearance and operator confirmation for a truly magical effect.",
  },
  {
    icon: "🚁",
    title: "Destination Wedding Transfer",
    description:
      "Helicopter charter for the groom's party from hotel to the wedding venue. Stylish, swift, and unforgettable — the VIP arrival your special day deserves.",
  },
];

const HIGHLIGHTS = [
  {
    icon: "🏰",
    title: "Palace Venues",
    desc: "Helicopter arrivals at heritage palace hotels across Rajasthan",
  },
  {
    icon: "🌅",
    title: "Golden Hour Arrivals",
    desc: "Timed helicopter entries during the most cinematic hours",
  },
  {
    icon: "📸",
    title: "Aerial Photography",
    desc: "Stunning aerial footage of the baraat procession from above",
  },
  {
    icon: "🎊",
    title: "Guest Experience",
    desc: "An unforgettable spectacle for hundreds of wedding guests",
  },
];

const FAQS = [
  {
    q: "How does a helicopter baraat work?",
    a: "The groom and select guests arrive at the wedding venue by helicopter, making a dramatic and memorable entrance. Coordination includes helipad logistics and timing.",
  },
  {
    q: "Can a helicopter shower flowers at the baraat?",
    a: "Yes, flower shower entries can be coordinated for a cinematic effect at the venue, subject to site clearance and operator confirmation.",
  },
  {
    q: "Which cities offer helicopter baraat services?",
    a: "Helicopter baraat services are available across Rajasthan including Jaipur, Jodhpur, Udaipur, Jaisalmer and other major wedding destinations.",
  },
  {
    q: "How far in advance should I book a helicopter baraat?",
    a: "We recommend enquiring at least 2-4 weeks in advance to ensure operator availability and logistics coordination.",
  },
];

const TRUST = [
  {
    icon: Star,
    label: "Royal Wedding Specialist",
    desc: "Dedicated expertise in luxury wedding aviation",
  },
  {
    icon: MapPin,
    label: "Pan Rajasthan Coverage",
    desc: "Helicopter baraat services across all major cities",
  },
  {
    icon: Shield,
    label: "Trusted Operator Network",
    desc: "DGCA-certified wedding aviation partners",
  },
  {
    icon: Clock,
    label: "Precision Coordination",
    desc: "Meticulous timing for your perfect entrance",
  },
];

const RELATED = [
  {
    label: "Wedding Helicopter Rajasthan",
    href: "/wedding-helicopter-rajasthan",
  },
  {
    label: "Rajasthan Helicopter Tourism",
    href: "/rajasthan-helicopter-tourism",
  },
  { label: "Jodhpur Helicopter Booking", href: "/jodhpur-helicopter-booking" },
];

const faqSchemaData = FAQS.map((f) => ({ question: f.q, answer: f.a }));
const schemas = [
  createFaqSchema(faqSchemaData),
  createBreadcrumbSchema([
    { name: "Home", url: "https://skycharterindia.com" },
    {
      name: "Helicopter Baraat Booking",
      url: "https://skycharterindia.com/helicopter-baraat-booking",
    },
  ]),
  createServiceSchema(
    "Helicopter Baraat Booking",
    "Royal helicopter baraat arrival coordination for weddings across Rajasthan and India.",
    ["Jaipur", "Jodhpur", "Udaipur", "Jaisalmer", "Rajasthan"],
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
      data-ocid={`baraat.faq.item.${index + 1}`}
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

export default function HelicopterBaaratPage() {
  return (
    <main className="min-h-screen bg-[#070707]">
      <SeoHead
        title="Helicopter Baraat Booking | Royal Groom Entry | Sky Charter India"
        description="Book a helicopter baraat for a royal groom entry at your wedding. Dramatic helicopter arrival coordination across Rajasthan and India. Inquire now."
        keywords="helicopter baraat booking, helicopter groom entry, royal baraat helicopter India"
        canonicalUrl="https://skycharterindia.com/helicopter-baraat-booking"
        schema={schemas}
      />

      {/* Hero */}
      <section
        className="relative min-h-[78vh] flex items-center justify-center overflow-hidden"
        data-ocid="baraat.hero_section"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          role="img"
          aria-label="Sky Charter India Wedding Helicopter Baraat — royal groom arrival by helicopter with flower shower and grand Rajasthan procession"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1519741497674-611481863552?w=1920')",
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
            <Star className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="font-ui text-xs text-[#D4AF37] uppercase tracking-widest">
              Royal Wedding Aviation
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl md:text-6xl font-bold text-white leading-tight mb-4"
          >
            <span className="gold-gradient-text">Helicopter Baraat</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-ui text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed"
          >
            Make a Royal Entrance. Dramatic helicopter baraat coordination for
            the groom's arrival — a wedding moment your guests will never
            forget.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button
              type="button"
              data-ocid="baraat.hero_cta_primary"
              className="btn-gold px-8 py-4 rounded-xl font-ui font-bold text-sm uppercase tracking-widest inline-flex items-center justify-center gap-2"
              onClick={() =>
                document
                  .getElementById("inquiry")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Book Your Baraat
            </button>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="baraat.hero_whatsapp"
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
          { label: "Wedding Helicopter", href: "/wedding-helicopter" },
          { label: "Helicopter Baraat Booking" },
        ]}
      />

      {/* Services */}
      <section className="py-24 px-6" data-ocid="baraat.services_section">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3">
              Baraat Experiences
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
              Helicopter Baraat Services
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
                data-ocid={`baraat.service.item.${i + 1}`}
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

      {/* Wedding Highlights */}
      <section
        className="py-20 px-6 bg-[#111111]"
        data-ocid="baraat.highlights_section"
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3">
              Wedding Moments
            </p>
            <h2 className="font-display text-3xl font-bold text-white">
              Every Baraat, Unforgettable
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HIGHLIGHTS.map((h, i) => (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                className="glass-card p-6 text-center"
                data-ocid={`baraat.highlight.item.${i + 1}`}
              >
                <div className="text-3xl mb-3">{h.icon}</div>
                <h3 className="font-ui text-white font-semibold text-sm mb-1">
                  {h.title}
                </h3>
                <p className="font-ui text-white/50 text-xs leading-relaxed">
                  {h.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section
        id="inquiry"
        className="py-24 px-6"
        data-ocid="baraat.inquiry_section"
      >
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3">
              Reserve Your Entrance
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              Book Your Helicopter Baraat
            </h2>
            <p className="font-ui text-white/60 text-sm">
              Inquiry-based service. Our wedding concierge responds within 15
              minutes.
            </p>
          </motion.div>
          <InquiryForm />
        </div>
      </section>

      {/* FAQs */}
      <section
        className="py-20 px-6 bg-[#111111]"
        data-ocid="baraat.faq_section"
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
              Helicopter Baraat FAQs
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
      <section className="py-20 px-6" data-ocid="baraat.trust_section">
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
                data-ocid={`baraat.trust.item.${i + 1}`}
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
        data-ocid="baraat.whatsapp_cta_section"
      >
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="glass-card p-10 border border-[#D4AF37]/20">
              <div className="text-4xl mb-4">💍</div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-3">
                Plan Your Royal Entrance
              </h2>
              <p className="font-ui text-white/60 text-sm mb-8">
                Our wedding aviation concierge is ready to help you plan a
                helicopter baraat experience that surpasses every expectation.
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="baraat.whatsapp_cta_button"
                className="btn-gold px-10 py-4 rounded-xl font-ui font-bold text-sm uppercase tracking-widest inline-flex items-center gap-3"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp Our Wedding Concierge
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <TestimonialsSection />

      {/* Related Services */}
      <section className="py-20 px-6" data-ocid="baraat.related_section">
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
                  data-ocid={`baraat.related.item.${i + 1}`}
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
        data-ocid="baraat.disclaimer_section"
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
