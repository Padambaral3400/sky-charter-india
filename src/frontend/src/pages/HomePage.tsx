import { InquiryForm } from "@/components/InquiryForm";
import { SeoHead } from "@/components/SeoHead";
import { cn } from "@/lib/utils";
import { createLocalBusinessSchema } from "@/utils/seoSchemas";
import * as Accordion from "@radix-ui/react-accordion";
import { Link } from "@tanstack/react-router";
import {
  Ambulance,
  ChevronRight,
  Crown,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Plane,
  Sparkles,
  Star,
} from "lucide-react";
import { motion } from "motion/react";
import { useRef } from "react";
import { TestimonialsSection } from "../components/TestimonialsSection";
import { getWhatsAppUrl } from "../utils/whatsapp";

const LOCAL_BUSINESS_SCHEMA = createLocalBusinessSchema();

const WHATSAPP_URL = getWhatsAppUrl(
  "I am interested in Sky Charter India aviation services",
);

const STATS = [
  { value: "5+", label: "Trusted Operator Partners" },
  { value: "Pan India", label: "Aviation Access" },
  { value: "24/7", label: "Concierge Assistance" },
  { value: "Multi-Service", label: "Luxury Aviation Solutions" },
];

const SERVICES = [
  {
    icon: Plane,
    title: "Private Jet Charter",
    description:
      "Premium domestic and international charter coordination through trusted operator partners.",
    href: "/private-jets",
    cta: "Learn More",
    gradient: "from-blue-900/40 to-jet-black",
  },
  {
    icon: MapPin,
    title: "Helicopter Booking",
    description:
      "Scenic helicopter rides and transfers across Rajasthan, Kedarnath, Vaishno Devi and beyond.",
    href: "/helicopters",
    cta: "Learn More",
    gradient: "from-emerald-900/40 to-jet-black",
  },
  {
    icon: HeartHandshake,
    title: "Wedding Helicopter",
    description:
      "Royal baraat arrivals, flower showers, and aerial photography for your dream wedding.",
    href: "/wedding-helicopter",
    cta: "Book Wedding Helicopter",
    gradient: "from-pink-900/40 to-jet-black",
  },
  {
    icon: Ambulance,
    title: "Air Ambulance",
    description:
      "ICU-equipped aircraft, medical evacuations, organ transport, and 24/7 emergency coordination.",
    href: "/air-ambulance",
    cta: "Request Assistance",
    gradient: "from-red-900/40 to-jet-black",
  },
  {
    icon: Star,
    title: "Luxury Tourism",
    description:
      "Aerial safaris over Jaisalmer, palace flyovers in Udaipur, and curated Rajasthan air experiences.",
    href: "/luxury-tourism",
    cta: "Explore Experiences",
    gradient: "from-amber-900/40 to-jet-black",
  },
  {
    icon: Crown,
    title: "VIP Concierge",
    description:
      "Luxury hotels, chauffeur services, VIP airport assistance, security arrangements and personalized planning.",
    href: "/vip-concierge",
    cta: "Speak With Concierge",
    gradient: "from-purple-900/40 to-jet-black",
  },
];

const STEPS = [
  { num: "01", title: "Inquiry", desc: "Submit your travel requirements" },
  { num: "02", title: "Quote", desc: "Receive tailored charter options" },
  {
    num: "03",
    title: "Operator Confirmation",
    desc: "Operator confirms availability",
  },
  { num: "04", title: "Payment", desc: "Secure payment coordination" },
  { num: "05", title: "Flight Scheduled", desc: "Your itinerary is confirmed" },
  { num: "06", title: "Departure", desc: "Experience premium aviation" },
];

const FAQS = [
  {
    q: "How does private charter booking work?",
    a: "Customers submit an inquiry through our platform and our concierge team coordinates charter options through our trusted operator partners. You receive quotes, confirm your preferred option, and we handle the rest.",
  },
  {
    q: "How quickly can bookings be arranged?",
    a: "Subject to route, aircraft availability, and operational approvals. For urgent requirements, please contact us via WhatsApp for immediate assistance. Our team typically responds within 15 minutes.",
  },
  {
    q: "Do you provide wedding helicopter services?",
    a: "Yes. We coordinate royal baraat arrivals, flower showers, aerial photography packages, and bride entry services through our operator network. Contact us to discuss your wedding requirements.",
  },
  {
    q: "Are aircraft operated through partner operators?",
    a: "Yes. Sky Charter India is a marketplace platform. All aircraft are operated by our independently certified operator partners. We are not an airline or aircraft owner.",
  },
  {
    q: "Which cities are covered?",
    a: "We cover Pan India routes including major metros and Tier-2 cities, with a specialization in Rajasthan destinations (Jodhpur, Jaisalmer, Jaipur, Udaipur). Selected international routes are also available.",
  },
  {
    q: "Can tourism packages be customized?",
    a: "Yes. Our luxury tourism packages are fully customizable. From aerial desert safaris to palace flyovers and multi-destination Rajasthan tours — our concierge team will design your perfect itinerary.",
  },
];

const POPULAR_SEARCHES = [
  "Wedding Helicopter Rajasthan",
  "Helicopter Tour Jodhpur",
  "Rajasthan Air Safari",
  "Private Jet Charter India",
  "Helicopter Baraat Booking",
  "VIP Aviation Services India",
  "Luxury Charter Flights India",
];

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.55, ease: "easeOut" as const },
  }),
};

export default function HomePage() {
  const inquiryRef = useRef<HTMLDivElement>(null);
  const scrollToInquiry = () =>
    inquiryRef.current?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="bg-jet-black text-white overflow-x-hidden">
      <SeoHead
        title="Sky Charter India | Premium Private Jet & Helicopter Booking"
        description="Book private jets, helicopters, wedding aviation, air ambulance and luxury charter services across India. Trusted operator network. Inquire for instant quote."
        keywords="private jet charter india, helicopter booking india, wedding helicopter, air ambulance india, luxury aviation"
        canonicalUrl="https://skycharterindia.com"
        schema={LOCAL_BUSINESS_SCHEMA}
      />
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section
        data-ocid="hero.section"
        role="img"
        aria-label="Luxury private jet flying over India skyline at sunset"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `url('/assets/generated/hero-aviation.dim_1920x1080.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center 30%",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-jet-black/70 via-jet-black/50 to-jet-black" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 60% 40%, rgba(212,175,55,0.06) 0%, transparent 60%), radial-gradient(ellipse at 20% 80%, rgba(7,7,7,0.9) 0%, transparent 70%)",
          }}
        />
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <motion.div
              key={`particle-pos-${15 + i * 14}`}
              className="absolute w-0.5 h-0.5 rounded-full bg-luxury-gold/40"
              style={{ left: `${15 + i * 14}%`, top: `${20 + (i % 3) * 20}%` }}
              animate={{ opacity: [0, 0.8, 0], scale: [0, 1.5, 0] }}
              transition={{
                duration: 3 + i,
                repeat: Number.POSITIVE_INFINITY,
                delay: i * 0.8,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-screen-xl mx-auto px-6 sm:px-8 pt-24 pb-16 text-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-luxury-gold/30 bg-luxury-gold/10 mb-8"
          >
            <Sparkles className="w-3.5 h-3.5 text-luxury-gold" />
            <span className="text-luxury-gold text-xs font-ui font-semibold uppercase tracking-widest">
              India's #1 Luxury Aviation Marketplace
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] tracking-tight mb-6 max-w-5xl mx-auto"
          >
            <span className="text-white">India's Premium </span>
            <span className="gold-gradient-text">Private Jet</span>
            <span className="text-white"> &amp; </span>
            <span className="gold-gradient-text">Helicopter</span>
            <span className="text-white"> Booking Marketplace</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="font-heading text-lg sm:text-xl lg:text-2xl text-white/65 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Book luxury charter flights, helicopter services, wedding aviation,
            air ambulance, and VIP travel experiences through our trusted
            operator network.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              type="button"
              data-ocid="hero.get_instant_quote_button"
              onClick={scrollToInquiry}
              className="btn-gold px-8 py-4 rounded-xl font-ui font-bold uppercase tracking-widest text-sm w-full sm:w-auto"
            >
              Get Instant Quote
            </button>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="hero.whatsapp_button"
              className="flex items-center justify-center gap-2 btn-gold-outline px-8 py-4 rounded-xl font-ui font-bold uppercase tracking-widest text-sm w-full sm:w-auto"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Now
            </a>
            <button
              type="button"
              data-ocid="hero.request_availability_button"
              onClick={scrollToInquiry}
              className="px-8 py-4 rounded-xl font-ui font-bold uppercase tracking-widest text-sm border border-white/20 text-white/70 hover:text-white hover:border-white/40 transition-smooth w-full sm:w-auto"
            >
              Request Availability
            </button>
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{
              repeat: Number.POSITIVE_INFINITY,
              duration: 2.5,
              ease: "easeInOut",
            }}
            className="mt-16 flex justify-center"
          >
            <div className="w-6 h-10 rounded-full border-2 border-luxury-gold/30 flex items-start justify-center pt-1.5">
              <div className="w-1 h-2.5 rounded-full bg-luxury-gold/60" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── STATS ─────────────────────────────────────────────────── */}
      <section
        data-ocid="stats.section"
        className="relative py-20 bg-carbon-black"
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 50% 0%, rgba(212,175,55,0.07) 0%, transparent 70%)",
          }}
        />
        <div className="max-w-screen-xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                data-ocid={`stats.card.${i + 1}`}
                className="glass-card p-6 text-center hover:border-luxury-gold/30 transition-smooth group"
              >
                <div className="font-display text-3xl lg:text-4xl font-bold gold-gradient-text mb-2 group-hover:scale-105 transition-smooth">
                  {stat.value}
                </div>
                <div className="font-ui text-white/55 text-xs uppercase tracking-widest">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INQUIRY FORM ─────────────────────────────────────────── */}
      <section
        id="inquiry"
        ref={inquiryRef}
        data-ocid="inquiry.section"
        className="py-24 bg-jet-black relative"
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 50% 100%, rgba(212,175,55,0.05) 0%, transparent 60%)",
          }}
        />
        <div className="max-w-screen-lg mx-auto px-6 sm:px-8 relative z-10">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-luxury-gold/60 font-ui text-xs uppercase tracking-widest">
              Tailored For You
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-2 mb-4">
              Request Charter{" "}
              <span className="gold-gradient-text">Availability</span>
            </h2>
            <p className="font-ui text-white/50 text-sm max-w-lg mx-auto">
              Share your travel requirements and receive a personalized charter
              quote within 15 minutes.
            </p>
          </motion.div>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={1}
            className="glass-card p-8 border border-luxury-gold/10"
          >
            <InquiryForm />
          </motion.div>
        </div>
      </section>

      {/* ── SERVICES ─────────────────────────────────────────────── */}
      <section
        data-ocid="services.section"
        className="py-24 bg-carbon-black relative"
      >
        <div className="absolute top-0 left-0 right-0 h-px section-divider" />
        <div className="max-w-screen-xl mx-auto px-6 sm:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-luxury-gold/60 font-ui text-xs uppercase tracking-widest">
              What We Offer
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-2">
              Explore Premium{" "}
              <span className="gold-gradient-text">Aviation Services</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((svc, i) => (
              <motion.div
                key={svc.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i * 0.15}
                data-ocid={`services.card.${i + 1}`}
                className="group relative rounded-xl overflow-hidden border border-white/8 hover:border-luxury-gold/40 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(212,175,55,0.12)] transition-all duration-300"
                style={{ background: "rgba(255,255,255,0.03)" }}
              >
                <div
                  className={cn(
                    "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br",
                    svc.gradient,
                  )}
                />
                <div className="relative z-10 p-7">
                  <div className="w-12 h-12 rounded-xl gold-gradient-bg flex items-center justify-center mb-5 group-hover:scale-110 transition-smooth">
                    <svc.icon className="w-6 h-6 text-jet-black" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white mb-3">
                    {svc.title}
                  </h3>
                  <p className="font-ui text-white/50 text-sm leading-relaxed mb-6">
                    {svc.description}
                  </p>
                  <Link
                    to={svc.href}
                    data-ocid={`services.card.${i + 1}.cta_link`}
                    className="inline-flex items-center gap-1.5 text-luxury-gold text-xs font-ui font-semibold uppercase tracking-wider hover:gap-3 transition-all duration-200"
                  >
                    {svc.cta} <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────────── */}
      <section
        data-ocid="how_it_works.section"
        className="py-24 bg-jet-black relative"
      >
        <div className="absolute top-0 left-0 right-0 h-px section-divider" />
        <div className="max-w-screen-xl mx-auto px-6 sm:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-luxury-gold/60 font-ui text-xs uppercase tracking-widest">
              Seamless Process
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-2">
              How Your Luxury Charter{" "}
              <span className="gold-gradient-text">Journey Works</span>
            </h2>
            <p className="font-ui text-white/45 text-sm mt-4 max-w-lg mx-auto">
              Personalized aviation assistance from inquiry to departure.
            </p>
          </motion.div>

          {/* Desktop horizontal */}
          <div className="hidden lg:block">
            <div className="relative">
              <div className="absolute top-10 left-[8.33%] right-[8.33%] h-px bg-luxury-gold/20" />
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
                className="absolute top-10 left-[8.33%] right-[8.33%] h-px gold-gradient-bg origin-left"
              />
              <div className="grid grid-cols-6 gap-4">
                {STEPS.map((step, i) => (
                  <motion.div
                    key={step.num}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    custom={i * 0.12}
                    data-ocid={`how_it_works.step.${i + 1}`}
                    className="flex flex-col items-center text-center px-2"
                  >
                    <div className="w-20 h-20 rounded-full glass-card border border-luxury-gold/30 flex flex-col items-center justify-center mb-5 relative z-10 hover:border-luxury-gold/80 transition-smooth">
                      <span className="font-display text-luxury-gold font-bold text-base">
                        {step.num}
                      </span>
                    </div>
                    <h4 className="font-display text-sm font-bold text-white mb-1.5 leading-tight">
                      {step.title}
                    </h4>
                    <p className="font-ui text-white/40 text-[11px] leading-relaxed">
                      {step.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile vertical */}
          <div className="lg:hidden relative pl-8">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-luxury-gold/20" />
            <div className="space-y-8">
              {STEPS.map((step, i) => (
                <motion.div
                  key={step.num}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  custom={i * 0.1}
                  data-ocid={`how_it_works.mobile_step.${i + 1}`}
                  className="relative flex items-start gap-5"
                >
                  <div className="absolute -left-8 w-8 h-8 rounded-full gold-gradient-bg flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-jet-black font-display font-bold text-[10px]">
                      {step.num}
                    </span>
                  </div>
                  <div className="pl-2">
                    <h4 className="font-display text-base font-bold text-white mb-1">
                      {step.title}
                    </h4>
                    <p className="font-ui text-white/45 text-xs leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CONCIERGE CTA ────────────────────────────────────────── */}
      <section
        data-ocid="concierge.section"
        className="py-24 bg-carbon-black relative"
      >
        <div className="absolute top-0 left-0 right-0 h-px section-divider" />
        <div className="max-w-screen-lg mx-auto px-6 sm:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="glass-card border border-luxury-gold/20 p-10 lg:p-14 text-center relative overflow-hidden"
          >
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 0%, rgba(212,175,55,0.12) 0%, transparent 70%)",
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 100%, rgba(212,175,55,0.06) 0%, transparent 60%)",
              }}
            />
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-full gold-gradient-bg flex items-center justify-center mx-auto mb-6">
                <Crown className="w-8 h-8 text-jet-black" />
              </div>
              <span className="text-luxury-gold/60 font-ui text-xs uppercase tracking-widest">
                Always Available
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3 mb-5">
                Your Dedicated{" "}
                <span className="gold-gradient-text">Aviation Concierge</span>
              </h2>
              <p className="font-heading text-lg text-white/55 max-w-xl mx-auto mb-10 leading-relaxed">
                Receive personalized assistance for private jet charter,
                helicopter booking, luxury tourism, and VIP travel experiences.
                Our concierge team is available around the clock.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="concierge.speak_button"
                  className="flex items-center gap-2 btn-gold px-8 py-4 rounded-xl font-ui font-bold uppercase tracking-widest text-sm w-full sm:w-auto justify-center"
                >
                  <Crown className="w-4 h-4" />
                  Speak With Concierge
                </a>
                <button
                  type="button"
                  data-ocid="concierge.callback_button"
                  onClick={scrollToInquiry}
                  className="btn-gold-outline px-8 py-4 rounded-xl font-ui font-bold uppercase tracking-widest text-sm w-full sm:w-auto"
                >
                  Request Callback
                </button>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="concierge.whatsapp_button"
                  className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-ui font-bold uppercase tracking-widest text-sm border border-white/15 text-white/60 hover:text-white hover:border-white/30 transition-smooth w-full sm:w-auto"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Now
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <TestimonialsSection />

      {/* ── FAQ ──────────────────────────────────────────────────── */}
      <section data-ocid="faq.section" className="py-24 bg-jet-black relative">
        <div className="absolute top-0 left-0 right-0 h-px section-divider" />
        <div className="max-w-screen-md mx-auto px-6 sm:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-luxury-gold/60 font-ui text-xs uppercase tracking-widest">
              Got Questions?
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2">
              Frequently Asked{" "}
              <span className="gold-gradient-text">Questions</span>
            </h2>
          </motion.div>

          <Accordion.Root
            type="single"
            collapsible
            data-ocid="faq.accordion"
            className="space-y-3"
          >
            {FAQS.map((faq, i) => (
              <motion.div
                key={faq.q}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i * 0.08}
              >
                <Accordion.Item
                  value={`faq-${i}`}
                  data-ocid={`faq.item.${i + 1}`}
                  className="glass-card border border-white/8 hover:border-luxury-gold/25 transition-smooth overflow-hidden"
                >
                  <Accordion.Header>
                    <Accordion.Trigger
                      data-ocid={`faq.toggle.${i + 1}`}
                      className="w-full flex items-center justify-between px-6 py-5 text-left group"
                    >
                      <span className="font-display text-white text-base font-semibold pr-4">
                        {faq.q}
                      </span>
                      <ChevronRight className="w-4 h-4 text-luxury-gold shrink-0 transition-transform duration-300 group-data-[state=open]:rotate-90" />
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="overflow-hidden data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up">
                    <p className="px-6 pb-5 font-ui text-white/55 text-sm leading-relaxed">
                      {faq.a}
                    </p>
                  </Accordion.Content>
                </Accordion.Item>
              </motion.div>
            ))}
          </Accordion.Root>
        </div>
      </section>

      {/* ── POPULAR SEARCHES ─────────────────────────────────────── */}
      <section
        data-ocid="popular_searches.section"
        className="py-20 bg-carbon-black relative"
      >
        <div className="absolute top-0 left-0 right-0 h-px section-divider" />
        <div className="max-w-screen-xl mx-auto px-6 sm:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <span className="text-luxury-gold/60 font-ui text-xs uppercase tracking-widest">
              Trending
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-2">
              Popular Aviation{" "}
              <span className="gold-gradient-text">Searches</span>
            </h2>
          </motion.div>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={1}
            className="flex flex-wrap justify-center gap-3"
          >
            {POPULAR_SEARCHES.map((term, i) => (
              <button
                key={term}
                type="button"
                data-ocid={`popular_searches.item.${i + 1}`}
                onClick={scrollToInquiry}
                className="px-5 py-2.5 rounded-full border border-luxury-gold/25 bg-luxury-gold/5 text-white/70 text-sm font-ui font-medium hover:border-luxury-gold/60 hover:text-luxury-gold hover:bg-luxury-gold/10 transition-smooth"
              >
                {term}
              </button>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
