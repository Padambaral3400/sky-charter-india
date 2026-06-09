import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { SeoHead } from "@/components/SeoHead";
import { createBreadcrumbSchema, createFaqSchema } from "@/utils/seoSchemas";
import { Link } from "@tanstack/react-router";
import {
  Award,
  ChevronDown,
  Clock,
  FileText,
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

const WHATSAPP_URL = getCityWhatsAppUrl("vaishnoDevi");

const SERVICES = [
  {
    icon: "🚁",
    title: "Katra to Sanjichhat Transfer",
    description:
      "Direct helicopter from Katra helipad to Sanjichhat helipad near the shrine — approximately 7 minutes, covering the lower portion of the yatra in ultimate comfort.",
  },
  {
    icon: "🔄",
    title: "Return Journey Coordination",
    description:
      "Round-trip helicopter coordination for a comfortable return from Sanjichhat back to Katra after your darshan — seamlessly managed by our concierge team.",
  },
  {
    icon: "👨‍👩‍👧‍👦",
    title: "Group Yatra Packages",
    description:
      "Helicopter coordination for families and pilgrim groups visiting Vaishno Devi — simplified booking and scheduling for multiple passengers.",
  },
];

const FAQS = [
  {
    q: "How do I book a helicopter for Vaishno Devi?",
    a: "Inquire through our form with your travel dates and group size. We coordinate through certified operators for Vaishno Devi routes. Our team responds within 15 minutes.",
  },
  {
    q: "What is the helicopter route for Vaishno Devi?",
    a: "Helicopters typically fly from Katra helipad to Sanjichhat, approximately 7 minutes, covering the lower portion of the yatra. The remaining trek to the shrine is on foot.",
  },
  {
    q: "Is round-trip helicopter booking available for Vaishno Devi?",
    a: "Yes, return helicopter transfers from Sanjichhat back to Katra can be coordinated simultaneously with your onward booking through our operator network.",
  },
  {
    q: "What documents are required for Vaishno Devi helicopter booking?",
    a: "Valid government ID proof is required for all passengers. Yatra registration through the Shri Mata Vaishno Devi Shrine Board is mandatory for all pilgrims visiting the shrine.",
  },
];

const TRUST_INDICATORS = [
  {
    icon: Award,
    label: "Certified Operators",
    desc: "DGCA-compliant coordination only",
  },
  {
    icon: Shield,
    label: "Shrine Board Compliant",
    desc: "All regulatory requirements met",
  },
  {
    icon: Users,
    label: "Pilgrimage Specialist",
    desc: "Dedicated yatra booking team",
  },
  { icon: Clock, label: "24/7 Support", desc: "Round-the-clock coordination" },
];

const RELATED = [
  {
    label: "Kedarnath Helicopter Booking",
    href: "/kedarnath-helicopter-booking",
  },
  {
    label: "Rajasthan Helicopter Tourism",
    href: "/rajasthan-helicopter-tourism",
  },
  { label: "Helicopter Booking", href: "/helicopters" },
];

const faqSchema = createFaqSchema(
  FAQS.map((f) => ({ question: f.q, answer: f.a })),
);
const breadcrumbSchema = createBreadcrumbSchema([
  { name: "Home", url: "https://skycharterindia.com/" },
  {
    name: "Vaishno Devi Helicopter",
    url: "https://skycharterindia.com/vaishno-devi-helicopter",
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
      data-ocid={`vaishnodevi.faq.item.${index + 1}`}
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

export default function VaishnoDeviHelicopterPage() {
  return (
    <main className="min-h-screen bg-[#070707]">
      <SeoHead
        title="Vaishno Devi Helicopter Booking | Shrine Air Transfer | Sky Charter India"
        description="Book helicopter transfers to Vaishno Devi shrine. Quick and comfortable air access to the sacred shrine in Jammu & Kashmir. Inquire for availability."
        keywords="Vaishno Devi helicopter booking, Vaishno Devi air transfer, Katra helicopter"
        canonicalUrl="https://skycharterindia.com/vaishno-devi-helicopter"
        schema={[faqSchema, breadcrumbSchema]}
      />

      {/* Hero */}
      <section
        className="relative min-h-[75vh] flex items-center justify-center overflow-hidden"
        data-ocid="vaishnodevi.hero_section"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          role="img"
          aria-label="Sky Charter India Vaishno Devi Helicopter — VIP helicopter transfers to Vaishno Devi shrine in Trikuta mountains, Jammu"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920')",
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
              Katra, Jammu & Kashmir
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl md:text-6xl font-bold text-white leading-tight mb-4"
          >
            Vaishno Devi <span className="gold-gradient-text">Helicopter</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-ui text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed"
          >
            Reach the Sacred Shrine by Air — comfortable helicopter transfers
            from Katra to Sanjichhat in just 7 minutes. Coordinated through Sky
            Charter India's certified operator network.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button
              type="button"
              data-ocid="vaishnodevi.hero_cta_primary"
              className="btn-gold px-8 py-4 rounded-xl font-ui font-bold text-sm uppercase tracking-widest inline-flex items-center justify-center gap-2"
              onClick={() =>
                document
                  .getElementById("inquiry")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Book Transfer
            </button>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="vaishnodevi.hero_whatsapp"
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
          { label: "Vaishno Devi Helicopter" },
        ]}
      />

      {/* Info Banner */}
      <section className="py-10 px-6 bg-[#D4AF37]/10 border-y border-[#D4AF37]/20">
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-ui text-[#D4AF37] text-sm">
            ✦ Yatra registration through Shrine Board is mandatory · Valid
            government ID required · Subject to operator availability ✦
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 px-6" data-ocid="vaishnodevi.services_section">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3">
              Yatra Services
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
              Vaishno Devi Helicopter Services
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
                data-ocid={`vaishnodevi.service.item.${i + 1}`}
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

      {/* Documents Required */}
      <section
        className="py-16 px-6 bg-[#111111]"
        data-ocid="vaishnodevi.documents_section"
      >
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl gold-gradient-bg flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5 text-[#070707]" />
              </div>
              <div>
                <h3 className="font-display text-white text-xl font-semibold mb-3">
                  Documents Required
                </h3>
                <ul className="space-y-2">
                  {[
                    "Valid government-issued photo ID (Aadhaar, Passport, Voter ID)",
                    "Yatra Parchi (registration slip) from Shrine Board",
                    "Helicopter booking confirmation from operator",
                    "Medical fitness declaration for senior pilgrims (if applicable)",
                  ].map((doc) => (
                    <li key={doc} className="flex items-start gap-2">
                      <span className="text-[#D4AF37] mt-1">✦</span>
                      <span className="font-ui text-white/70 text-sm">
                        {doc}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section
        id="inquiry"
        className="py-24 px-6"
        data-ocid="vaishnodevi.inquiry_section"
      >
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3">
              Book Your Transfer
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              Book Your Vaishno Devi Helicopter Transfer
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
      <section
        className="py-24 px-6 bg-[#111111]"
        data-ocid="vaishnodevi.faq_section"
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
              Vaishno Devi Helicopter FAQ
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
      <section className="py-20 px-6" data-ocid="vaishnodevi.trust_section">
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
              Compliant & Certified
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
                data-ocid={`vaishnodevi.trust.item.${i + 1}`}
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
        data-ocid="vaishnodevi.whatsapp_cta_section"
      >
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card p-10 border-[#D4AF37]/20"
          >
            <div className="text-4xl mb-4">🙏</div>
            <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-3">
              Plan Your <span className="gold-gradient-text">Sacred Yatra</span>
            </h3>
            <p className="font-ui text-white/60 text-sm mb-6">
              Connect with our pilgrimage aviation concierge for Vaishno Devi
              helicopter coordination.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="vaishnodevi.whatsapp_cta"
              className="btn-gold px-10 py-4 rounded-xl font-ui font-bold text-sm uppercase tracking-widest inline-flex items-center gap-3"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Now
            </a>
          </motion.div>
        </div>
      </section>

      <TestimonialsSection />

      {/* Related Services */}
      <section className="py-16 px-6" data-ocid="vaishnodevi.related_section">
        <div className="max-w-4xl mx-auto">
          <p className="font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-6 text-center">
            Related Services
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            {RELATED.map((r) => (
              <Link
                key={r.href}
                to={r.href}
                data-ocid="vaishnodevi.related.link"
                className="px-5 py-2.5 rounded-full glass-card text-white/70 text-sm font-ui hover:text-[#D4AF37] hover:border-[#D4AF37]/30 transition-smooth"
              >
                {r.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Aviation Disclaimer */}
      <section
        className="py-10 px-6 bg-[#111111]"
        data-ocid="vaishnodevi.disclaimer_section"
      >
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
