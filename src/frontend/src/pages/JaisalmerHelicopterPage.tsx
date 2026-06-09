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
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { InquiryForm } from "../components/InquiryForm";

import { TestimonialsSection } from "@/components/TestimonialsSection";
import { getWhatsAppUrl } from "../utils/whatsapp";

const WHATSAPP_URL = getWhatsAppUrl(
  "Hello, I'm interested in a Jaisalmer helicopter tour through Sky Charter India.",
);

const SERVICES = [
  {
    icon: "🏜️",
    title: "Desert Aerial Safari",
    description:
      "Fly over Sam Sand Dunes, the golden desert landscape, and ancient forts — a truly breathtaking aerial perspective of the Thar Desert.",
  },
  {
    icon: "🏰",
    title: "Sonar Qila Flyover",
    description:
      "Aerial views of Jaisalmer's magnificent golden fort and havelis — the Sonar Qila rises from the desert like a crown of honey-coloured stone.",
  },
  {
    icon: "🌅",
    title: "Sunset Desert Tour",
    description:
      "Experience the magical golden hour over the Thar Desert from the air. Witness the vast landscape bathed in extraordinary amber light.",
  },
];

const FAQS = [
  {
    q: "What is included in a Jaisalmer helicopter tour?",
    a: "Aerial views of Sam Sand Dunes, Sonar Qila Fort, havelis and desert landscape. Duration varies by package selected through our operator network.",
  },
  {
    q: "Can I book a helicopter for a Jaisalmer desert tour?",
    a: "Yes, helicopter safari experiences over Jaisalmer's golden desert are coordinated through our trusted operator network. Submit an inquiry for availability.",
  },
  {
    q: "What is the best time for a Jaisalmer helicopter tour?",
    a: "October to March offers the most comfortable flying conditions with clear skies over the Thar Desert. Sunrise and sunset flights offer spectacular visuals.",
  },
  {
    q: "How do I book a Jaisalmer helicopter tour?",
    a: "Submit an inquiry through our form and our aviation concierge will confirm availability and coordinate your experience through our verified operator partners.",
  },
];

const TRUST_INDICATORS = [
  {
    icon: Shield,
    label: "Trusted Operator Network",
    desc: "DGCA-compliant certified operators only",
  },
  {
    icon: MapPin,
    label: "Pan India Aviation Access",
    desc: "Rajasthan & beyond",
  },
  {
    icon: Clock,
    label: "24/7 Concierge",
    desc: "Round-the-clock booking coordination",
  },
  {
    icon: CheckCircle,
    label: "No Pricing Surprises",
    desc: "Inquiry-based, transparent process",
  },
];

const RELATED = [
  { label: "Jodhpur Helicopter Booking", href: "/jodhpur-helicopter-booking" },
  {
    label: "Rajasthan Helicopter Tourism",
    href: "/rajasthan-helicopter-tourism",
  },
  { label: "Jaipur Helicopter Ride", href: "/jaipur-helicopter-ride" },
  { label: "Luxury Tourism", href: "/luxury-tourism" },
];

const faqSchema = createFaqSchema(
  FAQS.map((f) => ({ question: f.q, answer: f.a })),
);
const breadcrumbSchema = createBreadcrumbSchema([
  { name: "Home", url: "https://skycharterindia.com/" },
  {
    name: "Jaisalmer Helicopter Tour",
    url: "https://skycharterindia.com/jaisalmer-helicopter-tour",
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
      data-ocid={`jaisalmer.faq.item.${index + 1}`}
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

export default function JaisalmerHelicopterPage() {
  return (
    <main className="min-h-screen bg-[#070707]">
      <SeoHead
        title="Jaisalmer Helicopter Tour | Desert Aerial Safari | Sky Charter India"
        description="Book helicopter tours over Jaisalmer's golden desert, Sam Sand Dunes, Sonar Qila Fort and Patwon Ki Haveli. Luxury aerial safari experiences."
        keywords="Jaisalmer helicopter tour, Jaisalmer aerial safari, Sonar Qila helicopter"
        canonicalUrl="https://skycharterindia.com/jaisalmer-helicopter-tour"
        schema={[faqSchema, breadcrumbSchema]}
      />

      {/* Hero */}
      <section
        className="relative min-h-[75vh] flex items-center justify-center overflow-hidden"
        data-ocid="jaisalmer.hero_section"
      >
        {/* CSS background image — candidate for <picture> conversion for improved lazy loading */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          role="img"
          aria-label="Helicopter tour over golden Jaisalmer desert and fort"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=1920')",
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
              Jaisalmer, Rajasthan
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl md:text-6xl font-bold text-white leading-tight mb-4"
          >
            Jaisalmer{" "}
            <span className="gold-gradient-text">Helicopter Tour</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-ui text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed"
          >
            Golden Desert Aerial Safari — fly over Sam Sand Dunes, the iconic
            Sonar Qila Fort, and the endless Thar Desert. Coordinated through
            Sky Charter India's trusted operator network.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button
              type="button"
              data-ocid="jaisalmer.hero_cta_primary"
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
              data-ocid="jaisalmer.hero_whatsapp"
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
          { label: "Jaisalmer Helicopter Tour" },
        ]}
      />

      {/* Services */}
      <section className="py-24 px-6" data-ocid="jaisalmer.services_section">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3">
              Desert Aviation Experiences
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
              Jaisalmer Helicopter Experiences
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
                data-ocid={`jaisalmer.service.item.${i + 1}`}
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
        data-ocid="jaisalmer.inquiry_section"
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
              Book Your Jaisalmer Helicopter Experience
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
      <section className="py-24 px-6" data-ocid="jaisalmer.faq_section">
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
              Jaisalmer Helicopter FAQ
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
        data-ocid="jaisalmer.trust_section"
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
              The Sky Charter Promise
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
                data-ocid={`jaisalmer.trust.item.${i + 1}`}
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
        className="py-20 px-6"
        data-ocid="jaisalmer.whatsapp_cta_section"
      >
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card p-10 border-[#D4AF37]/20"
          >
            <div className="text-4xl mb-4">✈️</div>
            <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-3">
              Ready to Fly Over{" "}
              <span className="gold-gradient-text">Jaisalmer?</span>
            </h3>
            <p className="font-ui text-white/60 text-sm mb-6">
              Connect with our aviation concierge on WhatsApp for immediate
              assistance.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="jaisalmer.whatsapp_cta"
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
        data-ocid="jaisalmer.related_section"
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
                data-ocid={`jaisalmer.related.item.${i + 1}`}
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
      <section className="py-10 px-6" data-ocid="jaisalmer.disclaimer_section">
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
