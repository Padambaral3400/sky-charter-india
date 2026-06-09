import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { SeoHead } from "@/components/SeoHead";
import { createBreadcrumbSchema, createFaqSchema } from "@/utils/seoSchemas";
import { Link } from "@tanstack/react-router";
import {
  CheckCircle,
  ChevronDown,
  Clock,
  Crown,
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
  "Hello, I'm interested in a luxury charter to Udaipur through Sky Charter India.",
);

const SERVICES = [
  {
    icon: "✈️",
    title: "Private Jet to Udaipur",
    description:
      "Direct charter flights to Maharana Pratap Airport from major Indian cities — Delhi, Mumbai, Bengaluru and beyond. The ultimate luxury arrival.",
  },
  {
    icon: "🏰",
    title: "Helicopter Palace Flyover",
    description:
      "Aerial views of City Palace, Lake Pichola, Jag Mandir and Lake Palace — the Venice of the East shimmering beneath you in all its royal splendour.",
  },
  {
    icon: "💒",
    title: "VIP Wedding Aviation",
    description:
      "Luxury helicopter and private jet coordination for Udaipur's world-famous destination weddings. Royal arrivals, flower showers, aerial photography.",
  },
];

const FAQS = [
  {
    q: "Can I charter a private jet directly to Udaipur?",
    a: "Yes, private jet charters to Maharana Pratap Airport (UDR) in Udaipur are coordinated through our trusted operator network from all major Indian cities.",
  },
  {
    q: "What helicopter experiences are available in Udaipur?",
    a: "Palace flyovers over Lake Pichola, City Palace, Jag Mandir and aerial views of the Aravalli hills — a breathtaking perspective of the Venice of the East.",
  },
  {
    q: "Is Udaipur popular for wedding aviation?",
    a: "Yes, Udaipur is one of India's top wedding destinations. We coordinate wedding helicopters and private jet charters for destination weddings at Taj Lake Palace, Devi Garh and other iconic venues.",
  },
  {
    q: "What is the best way to arrive in Udaipur in luxury?",
    a: "A private jet or helicopter charter to Udaipur is the ultimate luxury arrival, with spectacular aerial views of the lake city, palaces, and the Aravalli landscape before you land.",
  },
];

const TRUST_INDICATORS = [
  {
    icon: Crown,
    label: "Luxury Arrival Guaranteed",
    desc: "Premium aviation experiences",
  },
  {
    icon: MapPin,
    label: "Royal Palace City Specialist",
    desc: "Udaipur aviation expertise",
  },
  {
    icon: Shield,
    label: "Pan India Operator Network",
    desc: "Verified DGCA-compliant partners",
  },
  {
    icon: Clock,
    label: "24/7 Concierge",
    desc: "Round-the-clock coordination",
  },
];

const RELATED = [
  { label: "Jaipur Helicopter Ride", href: "/jaipur-helicopter-ride" },
  { label: "Jodhpur Helicopter Booking", href: "/jodhpur-helicopter-booking" },
  { label: "Luxury Tourism", href: "/luxury-tourism" },
  { label: "VIP Concierge", href: "/vip-concierge" },
];

const faqSchema = createFaqSchema(
  FAQS.map((f) => ({ question: f.q, answer: f.a })),
);
const breadcrumbSchema = createBreadcrumbSchema([
  { name: "Home", url: "https://skycharterindia.com/" },
  {
    name: "Udaipur Luxury Charter",
    url: "https://skycharterindia.com/udaipur-luxury-charter",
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
      data-ocid={`udaipur.faq.item.${index + 1}`}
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

export default function UdaipurCharterPage() {
  return (
    <main className="min-h-screen bg-[#070707]">
      <SeoHead
        title="Udaipur Luxury Charter | Lake City Private Aviation | Sky Charter India"
        description="Book private jets and helicopters to Udaipur. Aerial views of Lake Pichola, City Palace and Aravalli hills. Luxury charter coordination for the Venice of the East."
        keywords="Udaipur luxury charter, Udaipur helicopter, Lake City private jet"
        canonicalUrl="https://skycharterindia.com/udaipur-luxury-charter"
        schema={[faqSchema, breadcrumbSchema]}
      />

      {/* Hero */}
      <section
        className="relative min-h-[75vh] flex items-center justify-center overflow-hidden"
        data-ocid="udaipur.hero_section"
      >
        {/* CSS background image — candidate for <picture> conversion for improved lazy loading */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          role="img"
          aria-label="Luxury charter flight over Udaipur lake palace Rajasthan"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=1920')",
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
              Udaipur, Rajasthan
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl md:text-6xl font-bold text-white leading-tight mb-4"
          >
            Udaipur <span className="gold-gradient-text">Luxury Charter</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-ui text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed"
          >
            The Venice of the East, From the Sky — private jet charters and
            helicopter experiences over Lake Pichola, City Palace and the
            Aravalli hills. Sky Charter India's premium aviation concierge.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button
              type="button"
              data-ocid="udaipur.hero_cta_primary"
              className="btn-gold px-8 py-4 rounded-xl font-ui font-bold text-sm uppercase tracking-widest inline-flex items-center justify-center gap-2"
              onClick={() =>
                document
                  .getElementById("inquiry")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Request Charter
            </button>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="udaipur.hero_whatsapp"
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
          { label: "Luxury Tourism", href: "/luxury-tourism" },
          { label: "Udaipur Luxury Charter" },
        ]}
        skipSchema={true}
      />

      {/* Services */}
      <section className="py-24 px-6" data-ocid="udaipur.services_section">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3">
              Charter Services
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
              Udaipur Aviation Experiences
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
                data-ocid={`udaipur.service.item.${i + 1}`}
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
        data-ocid="udaipur.inquiry_section"
      >
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3">
              Book Your Charter
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              Book Your Udaipur Charter Experience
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
      <section className="py-24 px-6" data-ocid="udaipur.faq_section">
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
              Udaipur Charter FAQ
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
        data-ocid="udaipur.trust_section"
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3">
              The Sky Charter Promise
            </p>
            <h2 className="font-display text-3xl font-bold text-white">
              Royal Lake City Specialist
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
                data-ocid={`udaipur.trust.item.${i + 1}`}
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
      <section className="py-20 px-6" data-ocid="udaipur.whatsapp_cta_section">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card p-10 border-[#D4AF37]/20"
          >
            <div className="text-4xl mb-4">🏰</div>
            <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-3">
              Arrive in{" "}
              <span className="gold-gradient-text">Udaipur Like Royalty</span>
            </h3>
            <p className="font-ui text-white/60 text-sm mb-6">
              Connect with our aviation concierge for private jet and helicopter
              availability.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="udaipur.whatsapp_cta"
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
        data-ocid="udaipur.related_section"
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
                data-ocid={`udaipur.related.item.${i + 1}`}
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
      <section className="py-10 px-6" data-ocid="udaipur.disclaimer_section">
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
