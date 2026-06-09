import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { SeoHead } from "@/components/SeoHead";
import { createBreadcrumbSchema, createFaqSchema } from "@/utils/seoSchemas";
import { Link } from "@tanstack/react-router";
import {
  Award,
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

const WHATSAPP_URL = getCityWhatsAppUrl("kedarnath");

const SERVICES = [
  {
    icon: "🚁",
    title: "Kedarnath Air Transfer",
    description:
      "Direct helicopter transfers to Kedarnath Helipad, bypassing the arduous 16 km trek. Reach the sacred Shiva shrine in minutes rather than days.",
  },
  {
    icon: "👨‍👩‍👧‍👦",
    title: "Group Pilgrimage Packages",
    description:
      "Coordinated helicopter transfers for families and pilgrim groups. Seamless booking management for multiple passengers visiting Kedarnath together.",
  },
  {
    icon: "⭐",
    title: "VIP Priority Coordination",
    description:
      "Priority helicopter booking coordination for senior citizens and those with mobility needs — ensuring comfortable, dignified access to the sacred shrine.",
  },
];

const FAQS = [
  {
    q: "How can I book a helicopter to Kedarnath?",
    a: "Submit an inquiry with your preferred dates and group size. We coordinate through certified operators for Kedarnath routes. Our team will respond within 15 minutes.",
  },
  {
    q: "What is the flying time to Kedarnath by helicopter?",
    a: "Helicopter transfers to Kedarnath take approximately 7–10 minutes from Phata and 25–30 minutes from Sitapur, subject to operator schedules and weather conditions.",
  },
  {
    q: "Is the Kedarnath helicopter service available year-round?",
    a: "Service is typically available from May to November, subject to weather conditions and DGCA permits. Winter months see closure due to heavy snowfall.",
  },
  {
    q: "Can elderly pilgrims or those with mobility issues book Kedarnath helicopter transfers?",
    a: "Yes, helicopter access is ideal for senior citizens and those who cannot undertake the trek. Priority coordination is available — please mention this in your inquiry.",
  },
];

const TRUST_INDICATORS = [
  {
    icon: Award,
    label: "DGCA Certified Network",
    desc: "Only certified Kedarnath operators",
  },
  {
    icon: Shield,
    label: "Pilgrimage Specialist",
    desc: "Dedicated religious tourism team",
  },
  {
    icon: Users,
    label: "Group Coordination",
    desc: "Family & group booking experts",
  },
  {
    icon: Clock,
    label: "24/7 Coordination",
    desc: "Round-the-clock booking support",
  },
];

const RELATED = [
  { label: "Vaishno Devi Helicopter", href: "/vaishno-devi-helicopter" },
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
    name: "Kedarnath Helicopter Booking",
    url: "https://skycharterindia.com/kedarnath-helicopter-booking",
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
      data-ocid={`kedarnath.faq.item.${index + 1}`}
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

export default function KedarnathHelicopterPage() {
  return (
    <main className="min-h-screen bg-[#070707]">
      <SeoHead
        title="Kedarnath Helicopter Booking | Sacred Shrine Air Transfer | Sky Charter India"
        description="Book helicopter transfers to Kedarnath shrine. Avoid the trek, reach Kedarnath in minutes. Luxury coordination for pilgrimage and religious tourism."
        keywords="Kedarnath helicopter booking, Kedarnath air transfer, pilgrimage helicopter India"
        canonicalUrl="https://skycharterindia.com/kedarnath-helicopter-booking"
        schema={[faqSchema, breadcrumbSchema]}
      />

      {/* Hero */}
      <section
        className="relative min-h-[75vh] flex items-center justify-center overflow-hidden"
        data-ocid="kedarnath.hero_section"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          role="img"
          aria-label="Sky Charter India Kedarnath Helicopter — premium helicopter transfers to Kedarnath temple in Uttarakhand Himalayas"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920')",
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
              Kedarnath, Uttarakhand
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl md:text-6xl font-bold text-white leading-tight mb-4"
          >
            Kedarnath{" "}
            <span className="gold-gradient-text">Helicopter Booking</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-ui text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed"
          >
            Sacred Shrine Air Access — reach Kedarnath in minutes by helicopter.
            Bypass the arduous trek with premium coordination through Sky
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
              data-ocid="kedarnath.hero_cta_primary"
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
              data-ocid="kedarnath.hero_whatsapp"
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
          { label: "Kedarnath Helicopter Booking" },
        ]}
      />

      {/* Info Banner */}
      <section className="py-10 px-6 bg-[#D4AF37]/10 border-y border-[#D4AF37]/20">
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-ui text-[#D4AF37] text-sm">
            ✦ Kedarnath helicopter service operates May – November · Subject to
            DGCA permits & weather · Advance booking recommended ✦
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 px-6" data-ocid="kedarnath.services_section">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3">
              Pilgrimage Services
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
              Kedarnath Helicopter Services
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
                data-ocid={`kedarnath.service.item.${i + 1}`}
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
        data-ocid="kedarnath.inquiry_section"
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
              Book Your Kedarnath Helicopter Transfer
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
      <section className="py-24 px-6" data-ocid="kedarnath.faq_section">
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
              Kedarnath Helicopter FAQ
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
        data-ocid="kedarnath.trust_section"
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
              Trusted Pilgrimage Aviation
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
                data-ocid={`kedarnath.trust.item.${i + 1}`}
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
        data-ocid="kedarnath.whatsapp_cta_section"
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
              Begin Your{" "}
              <span className="gold-gradient-text">Sacred Journey</span>
            </h3>
            <p className="font-ui text-white/60 text-sm mb-6">
              Connect with our aviation concierge for Kedarnath helicopter
              availability and coordination.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="kedarnath.whatsapp_cta"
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
      <section
        className="py-16 px-6 bg-[#111111]"
        data-ocid="kedarnath.related_section"
      >
        <div className="max-w-4xl mx-auto">
          <p className="font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-6 text-center">
            Related Services
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            {RELATED.map((r) => (
              <Link
                key={r.href}
                to={r.href}
                data-ocid="kedarnath.related.link"
                className="px-5 py-2.5 rounded-full glass-card text-white/70 text-sm font-ui hover:text-[#D4AF37] hover:border-[#D4AF37]/30 transition-smooth"
              >
                {r.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Aviation Disclaimer */}
      <section className="py-10 px-6" data-ocid="kedarnath.disclaimer_section">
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
