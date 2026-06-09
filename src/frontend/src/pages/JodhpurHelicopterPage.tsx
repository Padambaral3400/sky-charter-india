import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { SeoHead } from "@/components/SeoHead";
import { Link } from "@tanstack/react-router";
import {
  CheckCircle,
  ChevronDown,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Shield,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { InquiryForm } from "../components/InquiryForm";

import { TestimonialsSection } from "@/components/TestimonialsSection";
import { getWhatsAppUrl } from "../utils/whatsapp";

const WHATSAPP_URL = getWhatsAppUrl(
  "Hello, I'd like to book a helicopter in Jodhpur through Sky Charter India.",
);

const SERVICES = [
  {
    icon: "🏰",
    title: "Aerial Sightseeing Tours",
    description:
      "Breathtaking aerial views of Mehrangarh Fort, Jaswant Thada memorial, and Umaid Bhawan Palace — the grandeur of Jodhpur from above.",
  },
  {
    icon: "✈️",
    title: "Airport VIP Transfers",
    description:
      "Premium helicopter transfers to and from Jodhpur Airport — skip road traffic and arrive in true VIP style.",
  },
  {
    icon: "🤝",
    title: "Corporate Charter",
    description:
      "Seamless corporate helicopter services for business delegations, site inspections, and executive travel across Rajasthan.",
  },
  {
    icon: "🎉",
    title: "Joy Rides",
    description:
      "Short scenic joy rides over the Blue City — a once-in-a-lifetime perspective of Jodhpur's iconic architecture and desert landscape.",
  },
  {
    icon: "💒",
    title: "Wedding Helicopter",
    description:
      "Grand baraat arrivals and royal wedding entries by helicopter — the most unforgettable entrance for your special day in Jodhpur.",
  },
  {
    icon: "🌄",
    title: "Sunset Desert Flights",
    description:
      "Exclusive helicopter experiences over the Thar Desert at golden hour — witness the desert landscape bathed in extraordinary light.",
  },
];

const LANDMARKS = [
  {
    name: "Mehrangarh Fort",
    desc: "15th-century citadel rising 400 feet above the city",
  },
  {
    name: "Jaswant Thada",
    desc: "Marble cenotaph with intricate lattice screens",
  },
  {
    name: "Umaid Bhawan Palace",
    desc: "One of the world's largest private residences",
  },
  {
    name: "Thar Desert",
    desc: "Endless golden sand dunes stretching to the horizon",
  },
];

const TRUST_INDICATORS = [
  {
    icon: Shield,
    label: "Verified Operator Network",
    desc: "Only DGCA-compliant certified operators",
  },
  {
    icon: Clock,
    label: "24/7 Concierge",
    desc: "Round-the-clock booking coordination",
  },
  {
    icon: Phone,
    label: "15-Minute Response",
    desc: "Guaranteed quote response time",
  },
  {
    icon: CheckCircle,
    label: "No Hidden Charges",
    desc: "Transparent, inquiry-based pricing",
  },
];

const FAQS = [
  {
    q: "What can I see on a Jodhpur helicopter tour?",
    a: "A Jodhpur helicopter tour offers stunning aerial views of Mehrangarh Fort — one of India's largest and most impressive forts — the white marble Jaswant Thada memorial, the sprawling Umaid Bhawan Palace, the iconic Blue City neighborhoods with their indigo-painted houses, and the vast Thar Desert stretching to the horizon. The experience is truly extraordinary.",
  },
  {
    q: "How do I book a helicopter in Jodhpur?",
    a: "Simply submit an inquiry through our form or reach us via WhatsApp. Our aviation concierge team will connect you with our verified operator partners in Jodhpur, confirm availability, and coordinate all details. We handle everything from routing to on-ground logistics.",
  },
  {
    q: "How much advance notice is needed?",
    a: "Helicopter availability in Jodhpur is subject to operator schedules, DGCA clearances, and weather conditions. We recommend submitting your inquiry as early as possible. Same-day bookings may be accommodated based on availability, but advance notice of 24–72 hours is preferred.",
  },
  {
    q: "What aircraft types are available in Jodhpur?",
    a: "Through our trusted operator network, we coordinate various helicopter categories in Jodhpur — typically Bell 407, AS350 B3, and similar VIP-configured rotary aircraft. Specific aircraft availability is subject to operator confirmation at the time of booking.",
  },
  {
    q: "Is helicopter travel safe in Jodhpur?",
    a: "Sky Charter India works exclusively with DGCA-certified operator partners who maintain stringent safety standards. All aircraft are regularly maintained and operated by experienced, licensed pilots. However, we are a marketplace platform — all final safety responsibility rests with the operator.",
  },
];

const RELATED = [
  { label: "Jaisalmer Helicopter Tour", href: "/jaisalmer-helicopter-tour" },
  { label: "Jaipur Helicopter Ride", href: "/jaipur-helicopter-ride" },
  {
    label: "Rajasthan Helicopter Tourism",
    href: "/rajasthan-helicopter-tourism",
  },
  { label: "Wedding Helicopter", href: "/wedding-helicopter-rajasthan" },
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
      data-ocid={`jodhpur.faq.item.${index + 1}`}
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

export default function JodhpurHelicopterPage() {
  return (
    <main className="min-h-screen bg-[#070707]">
      <SeoHead
        title="Jodhpur Helicopter Booking | Mehrangarh Fort Aerial Tour | Sky Charter India"
        description="Book helicopter tours and transfers in Jodhpur. Aerial views of Mehrangarh Fort, Umaid Bhawan Palace and the Blue City. Inquire for availability."
        keywords="Jodhpur helicopter booking, Mehrangarh Fort helicopter tour, Blue City aerial tour"
        canonicalUrl="https://skycharterindia.com/jodhpur-helicopter-booking"
      />
      {/* Hero Section */}
      <section
        className="relative min-h-[75vh] flex items-center justify-center overflow-hidden"
        data-ocid="jodhpur.hero_section"
      >
        {/* CSS background image — candidate for <picture> conversion for improved lazy loading */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          role="img"
          aria-label="Helicopter flying over Mehrangarh Fort in Jodhpur Rajasthan"
          style={{
            backgroundImage:
              "url('/assets/generated/jodhpur-helicopter-hero.dim_1600x900.jpg')",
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
              Jodhpur, Rajasthan
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl md:text-6xl font-bold text-white leading-tight mb-4"
          >
            Helicopter Charter in{" "}
            <span className="gold-gradient-text">Jodhpur</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-ui text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed"
          >
            Sky Charter India | Aerial tours over Mehrangarh Fort, VIP
            transfers, wedding helicopter arrivals, and luxury Jodhpur
            experiences — coordinated through our trusted operator network.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button
              type="button"
              data-ocid="jodhpur.hero_cta_primary"
              className="btn-gold px-8 py-4 rounded-xl font-ui font-bold text-sm uppercase tracking-widest inline-flex items-center justify-center gap-2"
              onClick={() => {
                document
                  .getElementById("inquiry")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Get Instant Quote
            </button>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="jodhpur.hero_whatsapp"
              className="btn-gold-outline px-8 py-4 rounded-xl font-ui font-bold text-sm uppercase tracking-widest inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Now
            </a>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <PageBreadcrumb
        items={[
          { label: "Helicopter Booking", href: "/helicopters" },
          { label: "Jodhpur Helicopter Booking" },
        ]}
      />
      <section className="py-24 px-6" data-ocid="jodhpur.services_section">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3">
              What We Offer
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
              Helicopter Services in Jodhpur
            </h2>
            <div
              className="mt-4 h-px w-24 mx-auto"
              style={{
                background:
                  "linear-gradient(90deg, transparent, #D4AF37, transparent)",
              }}
            />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((svc, i) => (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card p-6 hover:border-[#D4AF37]/30 transition-smooth"
                data-ocid={`jodhpur.service.item.${i + 1}`}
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

      {/* Landmarks Section */}
      <section
        className="py-20 px-6 bg-[#111111]"
        data-ocid="jodhpur.landmarks_section"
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
              Jodhpur's Iconic Landmarks from the Air
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {LANDMARKS.map((lm, i) => (
              <motion.div
                key={lm.name}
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
                    {lm.name}
                  </h3>
                  <p className="font-ui text-white/55 text-sm">{lm.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-20 px-6" data-ocid="jodhpur.trust_section">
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
            {TRUST_INDICATORS.map((t, i) => (
              <motion.div
                key={t.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                className="glass-card p-6 text-center"
                data-ocid={`jodhpur.trust.item.${i + 1}`}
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

      {/* Inquiry Form Section */}
      <section
        id="inquiry"
        className="py-24 px-6 bg-[#111111]"
        data-ocid="jodhpur.inquiry_section"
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
              Request Jodhpur Helicopter Availability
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

      {/* FAQ Section */}
      <section className="py-24 px-6" data-ocid="jodhpur.faq_section">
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
              Jodhpur Helicopter FAQs
            </h2>
          </motion.div>

          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <FaqItem key={faq.q} q={faq.q} a={faq.a} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* WhatsApp CTA Banner */}
      <section
        className="py-16 px-6 bg-[#111111]"
        data-ocid="jodhpur.whatsapp_cta_section"
      >
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card p-10 border border-[#D4AF37]/20"
          >
            <div className="text-4xl mb-4">🚁</div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-3">
              Ready to Fly Over{" "}
              <span className="gold-gradient-text">Jodhpur?</span>
            </h2>
            <p className="font-ui text-white/60 text-sm mb-8 max-w-md mx-auto">
              Connect with our aviation concierge on WhatsApp for instant
              assistance with your Jodhpur helicopter booking.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="jodhpur.whatsapp_cta_button"
              className="inline-flex items-center gap-3 btn-gold px-10 py-4 rounded-xl font-ui font-bold text-sm uppercase tracking-widest"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Our Concierge
            </a>
          </motion.div>
        </div>
      </section>

      {/* Related Experiences */}
      <section className="py-20 px-6" data-ocid="jodhpur.related_section">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <p className="font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3">
              Explore More
            </p>
            <h2 className="font-display text-2xl font-bold text-white">
              Related Experiences
            </h2>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4">
            {RELATED.map((r, i) => (
              <motion.div
                key={r.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Link
                  to={r.href}
                  data-ocid={`jodhpur.related.item.${i + 1}`}
                  className="inline-block glass-card px-6 py-3 font-ui text-sm text-[#D4AF37] hover:border-[#D4AF37]/40 hover:bg-[#D4AF37]/5 transition-smooth rounded-xl"
                >
                  {r.label}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection />

      {/* Aviation Disclaimer */}
      <div className="px-6 pb-8">
        <div className="max-w-4xl mx-auto">
          <div className="glass-card px-6 py-4 border-l-2 border-[#D4AF37]/40">
            <p className="font-ui text-white/40 text-xs leading-relaxed">
              <strong className="text-white/60">Disclaimer:</strong> Sky Charter
              India is a marketplace platform connecting clients with
              independent DGCA-certified operator partners. We are not an
              airline, not an aircraft owner, and do not operate any aircraft.
              All services are subject to operator availability and operational
              approvals. Aircraft availability in Jodhpur is subject to operator
              confirmation.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
