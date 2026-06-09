import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { SeoHead } from "@/components/SeoHead";
import {
  createBreadcrumbSchema,
  createFaqSchema,
  createServiceSchema,
} from "@/utils/seoSchemas";
import { Link } from "@tanstack/react-router";
import {
  AlertCircle,
  ChevronDown,
  Clock,
  Globe,
  MessageCircle,
  Phone,
  Shield,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { InquiryForm } from "../components/InquiryForm";
import { TestimonialsSection } from "../components/TestimonialsSection";
import { getCityWhatsAppUrl } from "../utils/whatsapp";

const WHATSAPP_URL = getCityWhatsAppUrl("medicalAirTransfer");
const CALL_URL = "tel:+918000978809";

const SERVICES = [
  {
    icon: "🛏️",
    title: "Stretcher Air Transfer",
    description:
      "Non-emergency patient transfers with stretcher-equipped aircraft and paramedic support. Comfortable, safe and fully coordinated bedside-to-bedside service.",
  },
  {
    icon: "🏥",
    title: "ICU-to-ICU Transfer",
    description:
      "Critical care transfers between hospital facilities with full ICU aircraft support. Continuous care maintained throughout the flight with specialist personnel.",
  },
  {
    icon: "✈️",
    title: "International Medical Repatriation",
    description:
      "Medical repatriation coordination for patients returning to India from abroad. Complete documentation, aircraft configuration and ground transport handled end-to-end.",
  },
];

const FAQS = [
  {
    q: "What is the difference between air ambulance and medical air transfer?",
    a: "Air ambulance typically refers to emergency evacuation. Medical air transfer includes both emergency and non-emergency patient transport with appropriate medical support.",
  },
  {
    q: "Can I arrange a non-emergency stretcher flight within India?",
    a: "Yes, non-emergency medical transfers with stretcher aircraft and paramedic support can be coordinated across major Indian cities.",
  },
  {
    q: "Is international medical repatriation available?",
    a: "Yes, medical repatriation coordination for patients returning to India from international locations is available through our operator network.",
  },
  {
    q: "What documentation is required for medical air transfer?",
    a: "Medical records, treating physician clearance, and patient ID are typically required. Our coordination team assists with all documentation.",
  },
];

const TRUST = [
  {
    icon: Shield,
    label: "Certified Medical Aviation",
    desc: "DGCA-certified medical aviation operator partners",
  },
  {
    icon: Users,
    label: "Bedside-to-Bedside",
    desc: "Complete coordination from pickup to destination",
  },
  {
    icon: Clock,
    label: "24/7 Support",
    desc: "Round-the-clock medical transfer coordination",
  },
  {
    icon: Globe,
    label: "Pan India + International",
    desc: "Domestic and international medical transfer",
  },
];

const RELATED = [
  { label: "Air Ambulance India", href: "/air-ambulance-india" },
  { label: "Air Ambulance Service", href: "/air-ambulance" },
  { label: "Contact Us", href: "/contact" },
];

const faqSchemaData = FAQS.map((f) => ({ question: f.q, answer: f.a }));
const schemas = [
  createFaqSchema(faqSchemaData),
  createBreadcrumbSchema([
    { name: "Home", url: "https://skycharterindia.com" },
    {
      name: "Medical Air Transfer India",
      url: "https://skycharterindia.com/medical-air-transfer",
    },
  ]),
  createServiceSchema(
    "Medical Air Transfer India",
    "Medical air transfer coordination across India and internationally — stretcher aircraft, ICU transfers and medical repatriation.",
    ["India", "Delhi", "Mumbai", "Bangalore", "Chennai"],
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
      data-ocid={`medevac.faq.item.${index + 1}`}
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
          className={`w-5 h-5 text-red-400 shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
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

export default function MedicalAirTransferPage() {
  return (
    <main className="min-h-screen bg-[#070707]">
      <SeoHead
        title="Medical Air Transfer India | ICU Aircraft & Medevac | Sky Charter India"
        description="Medical air transfer coordination across India. ICU aircraft, stretcher aircraft, paramedic support and bedside-to-bedside medical evacuation services."
        keywords="medical air transfer India, medevac India, stretcher aircraft India, paramedic flight"
        canonicalUrl="https://skycharterindia.com/medical-air-transfer"
        schema={schemas}
      />

      {/* Hero */}
      <section
        className="relative min-h-[78vh] flex items-center justify-center overflow-hidden"
        data-ocid="medevac.hero_section"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          role="img"
          aria-label="Sky Charter India Medical Air Transfer — ICU-equipped aircraft with ventilator and cardiac monitor for emergency patient evacuation India"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?w=1920')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070707]/70 via-[#070707]/50 to-[#070707]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070707]/80 via-transparent to-[#070707]/50" />
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent" />
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border border-red-500/30 bg-red-950/30"
          >
            <Shield className="w-3.5 h-3.5 text-red-400" />
            <span className="font-ui text-xs text-red-400 uppercase tracking-widest">
              Certified Medical Aviation
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl md:text-6xl font-bold text-white leading-tight mb-4"
          >
            Medical Air Transfer <span style={{ color: "#ef4444" }}>India</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-ui text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed"
          >
            Bedside-to-Bedside Medical Aviation. Stretcher flights, ICU
            transfers and international repatriation through certified
            operators.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a
              href={CALL_URL}
              data-ocid="medevac.hero_call_button"
              className="px-8 py-4 rounded-xl font-ui font-bold text-sm uppercase tracking-widest inline-flex items-center justify-center gap-2 bg-red-700 hover:bg-red-600 text-white transition-colors duration-200"
            >
              <Phone className="w-4 h-4" />
              Call: +91 8000978809
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="medevac.hero_whatsapp"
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
          { label: "Air Ambulance", href: "/air-ambulance" },
          { label: "Medical Air Transfer India" },
        ]}
      />

      {/* Emergency Banner */}
      <div className="bg-red-950/40 border-y border-red-900/30 py-4 px-6">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
          <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
          <p className="font-ui text-white/80 text-sm">
            <span className="text-red-400 font-bold">
              Urgent medical transfer?
            </span>{" "}
            Call us directly at{" "}
            <a
              href={CALL_URL}
              className="text-white font-bold hover:text-red-400 transition-colors"
            >
              +91 8000978809
            </a>{" "}
            for immediate assistance.
          </p>
        </div>
      </div>

      {/* Services */}
      <section className="py-24 px-6" data-ocid="medevac.services_section">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="font-ui text-red-400 text-xs uppercase tracking-widest mb-3">
              Medical Transfer Services
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
              Medical Air Transfer Options
            </h2>
            <div
              className="mt-4 h-px w-24 mx-auto"
              style={{
                background:
                  "linear-gradient(90deg, transparent, #ef4444, transparent)",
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
                className="glass-card p-6 hover:border-red-500/30 transition-smooth"
                data-ocid={`medevac.service.item.${i + 1}`}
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

      {/* Inquiry Form */}
      <section
        id="inquiry"
        className="py-24 px-6 bg-[#111111]"
        data-ocid="medevac.inquiry_section"
      >
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <p className="font-ui text-red-400 text-xs uppercase tracking-widest mb-3">
              Request Transfer
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              Request Medical Air Transfer
            </h2>
            <div className="inline-flex items-center gap-2 px-4 py-3 rounded-lg border border-red-900/40 bg-red-950/30 mb-6">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
              <p className="font-ui text-red-300 text-sm">
                For urgent medical air transfer, call:{" "}
                <a
                  href={CALL_URL}
                  className="font-bold text-white hover:text-red-400 transition-colors"
                >
                  +91 8000978809
                </a>
              </p>
            </div>
          </motion.div>
          <InquiryForm defaultAircraftType="Air Ambulance" />
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 px-6" data-ocid="medevac.faq_section">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="font-ui text-red-400 text-xs uppercase tracking-widest mb-3">
              Common Questions
            </p>
            <h2 className="font-display text-3xl font-bold text-white">
              Medical Air Transfer FAQs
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
        data-ocid="medevac.trust_section"
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="font-ui text-red-400 text-xs uppercase tracking-widest mb-3">
              Our Commitment
            </p>
            <h2 className="font-display text-3xl font-bold text-white">
              Complete Medical Transfer Coordination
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
                data-ocid={`medevac.trust.item.${i + 1}`}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 bg-red-950/50 border border-red-900/30">
                  <t.icon className="w-5 h-5 text-red-400" />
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
      <section className="py-20 px-6" data-ocid="medevac.whatsapp_cta_section">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="glass-card p-10 border border-red-900/30">
              <div className="text-4xl mb-4">✈️</div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-3">
                Ready to Coordinate Your Medical Transfer?
              </h2>
              <p className="font-ui text-white/60 text-sm mb-8">
                Our medical aviation coordination team is available around the
                clock. Contact us via call or WhatsApp for the fastest response.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href={CALL_URL}
                  data-ocid="medevac.call_cta_button"
                  className="px-8 py-4 rounded-xl font-ui font-bold text-sm uppercase tracking-widest inline-flex items-center justify-center gap-2 bg-red-700 hover:bg-red-600 text-white transition-colors duration-200"
                >
                  <Phone className="w-4 h-4" />
                  Call Now
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="medevac.whatsapp_cta_button"
                  className="btn-gold-outline px-8 py-4 rounded-xl font-ui font-bold text-sm uppercase tracking-widest inline-flex items-center gap-3"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <TestimonialsSection />

      {/* Related Services */}
      <section
        className="py-20 px-6 bg-[#111111]"
        data-ocid="medevac.related_section"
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
                  data-ocid={`medevac.related.item.${i + 1}`}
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
      <section className="py-10 px-6" data-ocid="medevac.disclaimer_section">
        <div className="max-w-3xl mx-auto text-center">
          <p className="font-ui text-white/35 text-xs leading-relaxed">
            Sky Charter India works with independent operator partners across
            India. Aircraft availability, routing, scheduling, and pricing are
            subject to operator confirmation and operational approvals. For all
            medical emergencies, please contact emergency services directly. Sky
            Charter India is a coordination platform — not an airline or
            aircraft operator.
          </p>
        </div>
      </section>
    </main>
  );
}
