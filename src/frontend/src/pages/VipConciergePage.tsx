import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { SeoHead } from "@/components/SeoHead";
import { Badge } from "@/components/ui/badge";
import { ChevronRight, Clock, Shield, Star } from "lucide-react";
import { motion } from "motion/react";
import { TestimonialsSection } from "../components/TestimonialsSection";
import { SERVICE_MESSAGES, getWhatsAppUrl } from "../utils/whatsapp";

const WHATSAPP = getWhatsAppUrl(SERVICE_MESSAGES.vipConcierge);

const services = [
  {
    id: 1,
    icon: "🏨",
    title: "Luxury Hotels",
    subtitle: "Finest Properties",
    description:
      "Curated selection of India's most exclusive properties — SUJÁN Sher Bagh, Aman-i-Khás, Taj Lake Palace. Rooms arranged with your preferences pre-loaded on arrival.",
  },
  {
    id: 2,
    icon: "🚘",
    title: "Chauffeur Services",
    subtitle: "Premium Ground Transport",
    description:
      "Rolls-Royce, Mercedes S-Class, and Range Rover transfers coordinated from aircraft steps to hotel entrance. Discreet, professional, impeccably presented.",
  },
  {
    id: 3,
    icon: "✈️",
    title: "VIP Airport Assistance",
    subtitle: "Fast-Track & Lounge Access",
    description:
      "Meet-and-assist at every airport. Priority immigration and security clearance, exclusive lounge access, private terminal coordination at selected airports.",
  },
  {
    id: 4,
    icon: "🛡️",
    title: "Security Arrangements",
    subtitle: "Personal Security Coordination",
    description:
      "Discreet personal security team coordination for high-profile clients. Route security assessments, venue checks, and 24/7 close protection if required.",
  },
  {
    id: 5,
    icon: "🎭",
    title: "Event Access",
    subtitle: "Exclusive Venues & Events",
    description:
      "Access to private polo matches, royal palace dinners, Jaipur Literature Festival VIP pavilions, and India's most coveted invitation-only experiences.",
  },
  {
    id: 6,
    icon: "🗺️",
    title: "Personalised Travel Planning",
    subtitle: "Bespoke Itinerary Curation",
    description:
      "Every detail planned to your exact preferences — dietary requirements, photography permissions at private sites, spiritual retreats, or adventure activities. Nothing left to chance.",
  },
];

const trustItems = [
  {
    label: "Personalised Support",
    desc: "Your preferences remembered across every journey",
  },
  {
    label: "Luxury Travel Guidance",
    desc: "Expert knowledge of India's finest destinations",
  },
  {
    label: "24/7 Assistance Feel",
    desc: "Always available during travel hours",
  },
  {
    label: "Dedicated Coordination",
    desc: "One point of contact for all arrangements",
  },
];

export default function VipConciergePage() {
  return (
    <div className="min-h-screen" style={{ background: "#070707" }}>
      <SeoHead
        title="VIP Aviation Concierge India | Luxury Travel Planning | Sky Charter India"
        description="Personalised VIP aviation concierge. Luxury hotels, chauffeur, airport assistance, security arrangements and bespoke travel planning."
        keywords="VIP aviation concierge India, luxury travel concierge, private aviation planning"
        canonicalUrl="https://skycharterindia.com/vip-concierge"
      />
      <PageBreadcrumb
        items={[{ label: "Home", href: "/" }, { label: "VIP Concierge" }]}
      />
      {/* Hero */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          role="img"
          aria-label="VIP concierge team arranging luxury aviation travel experience"
          style={{
            backgroundImage:
              "url('/assets/generated/vip-concierge-hero.dim_1600x900.jpg')",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(7,7,7,0.6) 0%, rgba(7,7,7,0.2) 40%, rgba(7,7,7,0.9) 100%)",
          }}
        />
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge className="mb-6 bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/30 font-ui text-xs tracking-widest uppercase px-4 py-1.5">
              Premium Concierge Services
            </Badge>
            <h1 className="font-display text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Your Personal
              <br />
              <span className="gold-gradient-text">Aviation Concierge</span>
            </h1>
            <p className="text-white/70 font-body text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              Beyond the flight — a seamless luxury journey where every detail
              is anticipated, arranged, and executed to the highest standard.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="vip-concierge.speak_button"
                className="btn-gold px-8 py-4 rounded-lg text-sm font-semibold tracking-wider uppercase inline-flex items-center gap-2"
              >
                Speak With Concierge
                <ChevronRight className="w-4 h-4" />
              </a>
              <a
                href="#services"
                data-ocid="vip-concierge.explore_services_button"
                className="btn-gold-outline px-8 py-4 rounded-lg text-sm font-semibold tracking-wider uppercase"
              >
                Explore Services
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Strip */}
      <section
        style={{
          background: "rgba(212,175,55,0.06)",
          borderTop: "1px solid rgba(212,175,55,0.15)",
          borderBottom: "1px solid rgba(212,175,55,0.15)",
        }}
      >
        <div className="max-w-5xl mx-auto px-6 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Clock className="w-6 h-6" />,
                label: "24/7 Availability",
                sub: "Round the clock support",
              },
              {
                icon: <Shield className="w-6 h-6" />,
                label: "Absolute Discretion",
                sub: "Privacy guaranteed",
              },
              {
                icon: <Star className="w-6 h-6" />,
                label: "Curated Partners",
                sub: "Trusted service network",
              },
            ].map((t, i) => (
              <motion.div
                key={t.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-4"
              >
                <div
                  className="p-3 rounded-full"
                  style={{ background: "rgba(212,175,55,0.15)" }}
                >
                  <span className="text-[#D4AF37]">{t.icon}</span>
                </div>
                <div>
                  <div className="font-display text-white font-semibold">
                    {t.label}
                  </div>
                  <div className="text-white/50 font-body text-sm">{t.sub}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section
        id="services"
        className="py-24 px-6"
        style={{ background: "#0a0a0a" }}
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
              Concierge <span className="gold-gradient-text">Services</span>
            </h2>
            <p className="text-white/50 font-body text-lg max-w-xl mx-auto">
              Every element of your journey meticulously arranged
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, i) => (
              <motion.div
                key={svc.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                data-ocid={`vip-concierge.service.item.${svc.id}`}
                className="glass-card p-8 group hover:border-[#D4AF37]/30 transition-smooth"
              >
                <div className="text-4xl mb-4">{svc.icon}</div>
                <div className="text-[#D4AF37] font-ui text-xs tracking-widest uppercase mb-2">
                  {svc.subtitle}
                </div>
                <h3 className="font-display text-xl font-bold text-white mb-3 group-hover:text-[#D4AF37] transition-colors">
                  {svc.title}
                </h3>
                <p className="text-white/60 font-body text-sm leading-relaxed">
                  {svc.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Dedicated Concierge Section */}
      <section className="py-24 px-6" style={{ background: "#070707" }}>
        <div className="max-w-5xl mx-auto">
          <div className="section-divider mb-16" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <Badge className="mb-6 bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 font-ui text-xs tracking-widest uppercase px-3 py-1">
                Dedicated Support
              </Badge>
              <h2 className="font-display text-4xl font-bold text-white mb-6 leading-tight">
                A Concierge Who{" "}
                <span className="gold-gradient-text">Knows Your Name</span>
              </h2>
              <p className="text-white/60 font-body leading-relaxed mb-6">
                You are assigned a dedicated concierge professional who manages
                your entire travel relationship — learning your preferences,
                anticipating your needs, and coordinating across our trusted
                service network.
              </p>
              <p className="text-white/60 font-body leading-relaxed mb-8">
                From the moment you make an inquiry to touchdown at your
                destination, your concierge is a single call away.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="vip-concierge.speak_bottom_button"
                  className="btn-gold px-8 py-4 rounded-lg text-sm font-semibold tracking-wider uppercase text-center"
                >
                  Speak With Concierge
                </a>
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="vip-concierge.callback_button"
                  className="btn-gold-outline px-8 py-4 rounded-lg text-sm font-semibold tracking-wider uppercase text-center"
                >
                  Request Callback
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="space-y-4"
            >
              {trustItems.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card p-5 flex items-start gap-4"
                >
                  <div
                    className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center"
                    style={{ background: "rgba(212,175,55,0.2)" }}
                  >
                    <Star className="w-4 h-4 text-[#D4AF37]" />
                  </div>
                  <div>
                    <div className="font-display text-white font-semibold text-sm mb-1">
                      {item.label}
                    </div>
                    <div className="text-white/50 font-body text-sm">
                      {item.desc}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section
        className="py-16 px-6"
        style={{ background: "rgba(255,255,255,0.015)" }}
      >
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display text-2xl font-bold text-white mb-8 text-center">
            Related <span className="gold-gradient-text">Services</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                label: "Private Jets",
                href: "/private-jets",
                icon: "\u2708\uFE0F",
                desc: "Charter coordination",
              },
              {
                label: "Luxury Tourism",
                href: "/luxury-tourism",
                icon: "\u{1F3D6}\uFE0F",
                desc: "Rajasthan aerial journeys",
              },
              {
                label: "Wedding Helicopter",
                href: "/wedding-helicopter",
                icon: "\u{1F48D}",
                desc: "Royal wedding aviation",
              },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="glass-card p-6 hover:border-[#D4AF37]/30 transition-smooth flex items-center gap-4 group"
                data-ocid={`vip-concierge.related-service.${link.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <span className="text-2xl">{link.icon}</span>
                <div>
                  <p className="font-display text-sm font-bold text-white group-hover:text-[#D4AF37] transition-colors">
                    {link.label}
                  </p>
                  <p className="font-body text-xs text-white/50 mt-0.5">
                    {link.desc}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection />

      {/* Final CTA */}
      <section className="py-20 px-6" style={{ background: "#0a0a0a" }}>
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Experience
              <br />
              <span className="gold-gradient-text">True Luxury?</span>
            </h2>
            <p className="text-white/50 font-body mb-8">
              Connect with our team on WhatsApp for an immediate, personalised
              response.
            </p>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="vip-concierge.whatsapp_final_cta"
              className="btn-gold px-10 py-4 rounded-lg text-sm font-semibold tracking-wider uppercase inline-flex items-center gap-3"
            >
              <span>💬</span> WhatsApp Now
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
