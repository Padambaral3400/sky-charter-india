import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { SeoHead } from "@/components/SeoHead";
import { createBreadcrumbSchema, createFaqSchema } from "@/utils/seoSchemas";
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

import { TestimonialsSection } from "@/components/TestimonialsSection";
import { getWhatsAppUrl } from "../utils/whatsapp";

const WHATSAPP_URL = getWhatsAppUrl(
  "Hello, I'm interested in a Jaipur helicopter ride through Sky Charter India.",
);

const SERVICES = [
  {
    icon: "🏯",
    title: "Amber Fort Flyover",
    description:
      "Spectacular aerial views of the historic Amber Fort and Maota Lake — the ochre ramparts rising against the Aravalli hills create a breathtaking sight from above.",
  },
  {
    icon: "🌸",
    title: "Pink City Circuit",
    description:
      "Fly over Hawa Mahal, City Palace, Jantar Mantar and Jaipur's iconic landmarks — witness the terracotta-pink cityscape from a stunning aerial vantage point.",
  },
  {
    icon: "💼",
    title: "Corporate VIP Transfer",
    description:
      "Executive helicopter transfers to and from Jaipur for business travellers — skip road traffic and arrive with maximum efficiency and style.",
  },
];

const FAQS = [
  {
    q: "What landmarks can I see on a Jaipur helicopter ride?",
    a: "Amber Fort, Hawa Mahal, City Palace, Nahargarh Fort, Jal Mahal and the Pink City skyline — Jaipur's magnificent architectural heritage is even more striking from the air.",
  },
  {
    q: "Are helicopter rides available year-round in Jaipur?",
    a: "Subject to weather conditions and operator availability. Best season is October to March for clear skies and comfortable flying conditions over Rajasthan.",
  },
  {
    q: "Can I book a helicopter for a corporate visit to Jaipur?",
    a: "Yes, executive helicopter transfers from Delhi, Mumbai and other major cities to Jaipur are available through our trusted operator network.",
  },
  {
    q: "How far in advance should I book a Jaipur helicopter ride?",
    a: "We recommend enquiring at least 3–5 days in advance for best availability through our operator network. Submit your inquiry and our team will respond within 15 minutes.",
  },
];

const TRUST_INDICATORS = [
  {
    icon: Star,
    label: "Premium Aerial Experiences",
    desc: "Curated luxury aviation experiences",
  },
  {
    icon: Shield,
    label: "Verified Operator Network",
    desc: "DGCA-compliant certified operators",
  },
  {
    icon: Clock,
    label: "24/7 Concierge Support",
    desc: "Round-the-clock booking assistance",
  },
  {
    icon: CheckCircle,
    label: "No Hidden Charges",
    desc: "Inquiry-based transparent process",
  },
];

const RELATED = [
  { label: "Jodhpur Helicopter Booking", href: "/jodhpur-helicopter-booking" },
  { label: "Udaipur Luxury Charter", href: "/udaipur-luxury-charter" },
  {
    label: "Rajasthan Helicopter Tourism",
    href: "/rajasthan-helicopter-tourism",
  },
  { label: "Wedding Helicopter", href: "/wedding-helicopter-rajasthan" },
];

const faqSchema = createFaqSchema(
  FAQS.map((f) => ({ question: f.q, answer: f.a })),
);
const breadcrumbSchema = createBreadcrumbSchema([
  { name: "Home", url: "https://skycharterindia.com/" },
  {
    name: "Jaipur Helicopter Ride",
    url: "https://skycharterindia.com/jaipur-helicopter-ride",
  },
]);

function FaqItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className="glass-card overflow-hidden"
      data-ocid={`jaipur.faq.item.${index + 1}`}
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

export default function JaipurHelicopterPage() {
  return (
    <main className="min-h-screen bg-[#070707]">
      <SeoHead
        title="Jaipur Helicopter Ride | Pink City Aerial Tour | Sky Charter India"
        description="Book helicopter rides over Jaipur's Hawa Mahal, Amber Fort, City Palace and Pink City skyline. Luxury aerial experiences in Rajasthan's capital."
        keywords="Jaipur helicopter ride, Pink City aerial tour, Amber Fort helicopter"
        canonicalUrl="https://skycharterindia.com/jaipur-helicopter-ride"
        schema={[faqSchema, breadcrumbSchema]}
      />

      {/* Hero */}
      <section
        className="relative min-h-[75vh] flex items-center justify-center overflow-hidden"
        data-ocid="jaipur.hero_section"
      >
        {/* CSS background image — candidate for <picture> conversion for improved lazy loading */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          role="img"
          aria-label="Helicopter ride over pink city Jaipur Hawa Mahal aerial view"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1599661046289-e31897846e41?w=1920')",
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
              Jaipur, Rajasthan
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl md:text-6xl font-bold text-white leading-tight mb-4"
          >
            Jaipur <span className="gold-gradient-text">Helicopter Ride</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-ui text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed"
          >
            Pink City From the Sky — aerial views over Amber Fort, Hawa Mahal,
            and the Pink City skyline. Luxury helicopter experiences coordinated
            through Sky Charter India's trusted operator network.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button
              type="button"
              data-ocid="jaipur.hero_cta_primary"
              className="btn-gold px-8 py-4 rounded-xl font-ui font-bold text-sm uppercase tracking-widest inline-flex items-center justify-center gap-2"
              onClick={() =>
                document
                  .getElementById("inquiry")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Get Instant Quote
            </button>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="jaipur.hero_whatsapp"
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
          { label: "Jaipur Helicopter Ride" },
        ]}
      />

      {/* Services */}
      <section className="py-24 px-6" data-ocid="jaipur.services_section">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3">
              Aerial Experiences
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
              Jaipur Helicopter Services
            </h2>
            <div
              className="mt-4 h-px w-24 mx-auto"
              style={{
                background:
                  "linear-gradient(90deg, transparent, #D4AF37, transparent)",
              }}
            />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {SERVICES.map((svc, i) => (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card p-7 hover:border-[#D4AF37]/30 transition-smooth"
                data-ocid={`jaipur.service.item.${i + 1}`}
              >
                <div className="text-4xl mb-4">{svc.icon}</div>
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

      {/* Inquiry Form */}
      <section
        id="inquiry"
        className="py-24 px-6 bg-[#111111]"
        data-ocid="jaipur.inquiry_section"
      >
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3">
              Book Your Flight
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              Book Your Jaipur Helicopter Experience
            </h2>
            <p className="font-ui text-white/60 text-sm">
              Inquiry-based service. Our concierge responds within 15 minutes.
            </p>
          </motion.div>
          <div className="glass-card p-8">
            <InquiryForm />
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-24 px-6" data-ocid="jaipur.faq_section">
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
              Jaipur Helicopter FAQ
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
      <section
        className="py-20 px-6 bg-[#111111]"
        data-ocid="jaipur.trust_section"
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3">
              Why Sky Charter India
            </p>
            <h2 className="font-display text-3xl font-bold text-white">
              Premium Aviation Promise
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TRUST_INDICATORS.map((t, i) => (
              <motion.div
                key={t.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                className="glass-card p-6 text-center"
                data-ocid={`jaipur.trust.item.${i + 1}`}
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
      <section className="py-20 px-6" data-ocid="jaipur.whatsapp_cta_section">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card p-10 border-[#D4AF37]/20"
          >
            <div className="text-4xl mb-4">🏯</div>
            <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-3">
              Experience the{" "}
              <span className="gold-gradient-text">Pink City from Above</span>
            </h3>
            <p className="font-ui text-white/60 text-sm mb-6">
              Connect with our aviation concierge for immediate assistance and
              availability.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="jaipur.whatsapp_cta"
              className="btn-gold px-10 py-4 rounded-xl font-ui font-bold text-sm uppercase tracking-widest inline-flex items-center gap-3"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Now
            </a>
          </motion.div>
        </div>
      </section>

      {/* Related Experiences */}
      <section
        className="py-16 px-6 bg-[#111111]"
        data-ocid="jaipur.related_section"
      >
        <div className="max-w-4xl mx-auto">
          <p className="font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-6 text-center">
            Explore More
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            {RELATED.map((r, i) => (
              <Link
                key={r.href}
                to={r.href}
                data-ocid={`jaipur.related.item.${i + 1}`}
                className="px-5 py-2.5 rounded-full glass-card text-white/70 text-sm font-ui hover:text-[#D4AF37] hover:border-[#D4AF37]/30 transition-smooth"
              >
                {r.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection />

      {/* Aviation Disclaimer */}
      <section className="py-10 px-6" data-ocid="jaipur.disclaimer_section">
        <div className="max-w-3xl mx-auto">
          <p className="font-ui text-white/30 text-xs leading-relaxed text-center">
            <strong className="text-white/40">Aviation Disclaimer:</strong> Sky
            Charter India works with independent operator partners across India.
            Aircraft availability, routing, scheduling, and pricing are subject
            to operator confirmation and operational approvals. Sky Charter
            India is a marketplace platform and is not an aircraft operator or
            airline.
          </p>
        </div>
      </section>
    </main>
  );
}
