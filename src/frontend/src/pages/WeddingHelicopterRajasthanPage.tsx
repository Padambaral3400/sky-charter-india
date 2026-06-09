import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { SeoHead } from "@/components/SeoHead";
import { Link } from "@tanstack/react-router";
import {
  CheckCircle,
  ChevronDown,
  Clock,
  Heart,
  MessageCircle,
  Phone,
  Shield,
  Sparkles,
  Star,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { InquiryForm } from "../components/InquiryForm";

import { getWhatsAppUrl } from "../utils/whatsapp";

const WHATSAPP_URL = getWhatsAppUrl(
  "Hello, I'd like to book a wedding helicopter in Rajasthan through Sky Charter India.",
);

const WEDDING_SERVICES = [
  {
    emoji: "🎊",
    title: "Groom Baraat Arrival",
    description:
      "The ultimate royal entrance — the groom arrives in a flower-adorned helicopter, landing at the wedding venue to the delight of family and guests. A truly unforgettable royal baraat experience.",
  },
  {
    emoji: "🌸",
    title: "Flower Shower Ceremony",
    description:
      "Our coordinated helicopter teams perform breathtaking flower petal showers over the wedding venue — marigolds, rose petals, and jasmine raining down from above in a spectacular display.",
  },
  {
    emoji: "📸",
    title: "Aerial Photography Platform",
    description:
      "Helicopter platforms for aerial videography and photography, capturing your wedding venue, baraat procession, and celebrations from a stunning bird's-eye perspective.",
  },
  {
    emoji: "👰",
    title: "Bride Entry by Helicopter",
    description:
      "An extraordinary bride's arrival — descend gracefully from a luxury helicopter for a wedding entrance that will be remembered for generations.",
  },
  {
    emoji: "🎯",
    title: "Entry Coordination",
    description:
      "Full helicopter entry logistics — timing, flight path coordination with venue, landing zone setup, and ground crew management for a seamlessly orchestrated aerial arrival.",
  },
  {
    emoji: "🌅",
    title: "Wedding Couple Joyride",
    description:
      "Private helicopter joyrideexcursion for the newlyweds — a romantic aerial tour over your Rajasthan wedding venue and surrounding landscapes.",
  },
];

const VENUES = [
  {
    name: "Umaid Bhawan Palace",
    location: "Jodhpur",
    desc: "One of the world's largest private residences — a magnificent Art Deco palace with sprawling grounds perfect for helicopter landings and royal aerial entries.",
    tag: "Most Sought-After",
  },
  {
    name: "Taj Lake Palace",
    location: "Udaipur",
    desc: "A floating marble palace on Lake Pichola — helicopter arrivals over the shimmering lake create an unparalleled visual spectacle for wedding celebrations.",
    tag: "Iconic Venue",
  },
  {
    name: "Samode Palace",
    location: "Jaipur",
    desc: "A 475-year-old heritage palace nestled in the Aravalli hills — its grand courtyards and terraces offer spectacular helicopter entry opportunities.",
    tag: "Heritage Jewel",
  },
  {
    name: "Deogarh Mahal",
    location: "Rajsamand",
    desc: "A 17th-century hilltop fortress palace with panoramic views — helicopter arrivals here are truly cinematic against the backdrop of ancient Rajasthani hills.",
    tag: "Hidden Gem",
  },
];

const TRUST_INDICATORS = [
  {
    icon: Shield,
    label: "Certified Operators",
    desc: "DGCA-compliant partner network",
  },
  {
    icon: Clock,
    label: "Event Timing Precision",
    desc: "Coordinated to the minute",
  },
  {
    icon: Star,
    label: "Royal Experiences",
    desc: "Crafted for legendary weddings",
  },
  {
    icon: CheckCircle,
    label: "Venue Coordination",
    desc: "We liaise directly with venues",
  },
  {
    icon: Phone,
    label: "Dedicated Support",
    desc: "Personal concierge assigned",
  },
  {
    icon: Heart,
    label: "Memories Forever",
    desc: "Creating stories that last lifetimes",
  },
];

const FAQS = [
  {
    q: "How far in advance should I book a wedding helicopter?",
    a: "We strongly recommend submitting your inquiry at least 4–8 weeks before your wedding date, especially for peak wedding season (October–March) when demand is highest. Some of the most sought-after venues have helicopter logistics constraints that require advance coordination with venue management, local authorities, and our operator partners.",
  },
  {
    q: "What types of helicopters are available for weddings in Rajasthan?",
    a: "Through our trusted operator network, we coordinate various helicopter categories suitable for wedding ceremonies — including Bell 407, AS350 B3 (Ecureuil), and similar VIP-configured rotary aircraft. Specific aircraft are subject to operator availability and will be confirmed at the time of booking.",
  },
  {
    q: "Can the helicopter land at wedding venues in Rajasthan?",
    a: "Landing is subject to the venue's physical layout, local authority clearances, and DGCA operational approvals. Many Rajasthan palace venues have successfully hosted helicopter entries, but each booking requires a venue-specific assessment. Our team coordinates with all parties to determine feasibility.",
  },
  {
    q: "Do you provide a flower shower service from the helicopter?",
    a: "Yes — flower shower coordination is one of our most requested wedding services. We arrange for flower petals (marigolds, roses, jasmine) to be dispersed from the helicopter over the wedding venue. This requires advance coordination with the pilot and ground team for safety and timing.",
  },
  {
    q: "Is pricing available upfront?",
    a: "Sky Charter India operates as an inquiry-based marketplace. We do not display pricing as each wedding helicopter booking is uniquely tailored — aircraft type, route, duration, flower shower coordination, and venue requirements all affect the final quote. Submit your inquiry and our team will provide a personalised proposal.",
  },
];

const RELATED = [
  { label: "Jodhpur Helicopter Booking", href: "/jodhpur-helicopter-booking" },
  { label: "Rajasthan Luxury Tourism", href: "/luxury-tourism" },
  { label: "VIP Concierge Services", href: "/vip-concierge" },
  { label: "Private Jet Charter", href: "/private-jets" },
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
      data-ocid={`wedding_helicopter.faq.item.${index + 1}`}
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

export default function WeddingHelicopterRajasthanPage() {
  return (
    <main className="min-h-screen bg-[#070707]">
      <SeoHead
        title="Wedding Helicopter Rajasthan | Royal Baraat Entry | Sky Charter India"
        description="Book wedding helicopters across Rajasthan for royal baraat arrivals, flower showers and aerial photography. Luxury wedding aviation coordination."
        keywords="wedding helicopter Rajasthan, baraat helicopter Rajasthan, royal wedding helicopter"
        canonicalUrl="https://skycharterindia.com/wedding-helicopter-rajasthan"
      />
      {/* Hero Section */}
      <section
        className="relative min-h-[80vh] flex items-center justify-center overflow-hidden"
        data-ocid="wedding_helicopter.hero_section"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/assets/generated/wedding-helicopter-rajasthan-hero.dim_1600x900.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070707]/50 via-[#070707]/30 to-[#070707]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070707]/60 via-transparent to-[#070707]/30" />

        {/* Decorative gold particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div
              key={`wp-${15 + i * 14}`}
              className="absolute w-1 h-1 rounded-full bg-[#D4AF37]/60 animate-gold-pulse"
              style={{
                left: `${15 + i * 14}%`,
                top: `${20 + (i % 3) * 20}%`,
                animationDelay: `${i * 0.4}s`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="font-ui text-xs text-[#D4AF37] uppercase tracking-widest">
              Royal Wedding Specialists
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl md:text-6xl font-bold text-white leading-tight mb-4"
          >
            Royal Wedding Helicopter{" "}
            <span className="gold-gradient-text">Rajasthan</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-ui text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed"
          >
            Sky Charter India — India's premium wedding helicopter marketplace.
            Groom baraat arrivals, flower showers, aerial photography, and bride
            entries across Rajasthan's most iconic palace venues.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button
              type="button"
              data-ocid="wedding_helicopter.hero_cta_primary"
              className="btn-gold px-8 py-4 rounded-xl font-ui font-bold text-sm uppercase tracking-widest inline-flex items-center justify-center gap-2"
              onClick={() => {
                document
                  .getElementById("inquiry")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Book Wedding Helicopter
            </button>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="wedding_helicopter.hero_whatsapp"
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
          { label: "Wedding Helicopter Rajasthan" },
        ]}
      />

      {/* Wedding Services Section */}
      <section
        className="py-24 px-6"
        data-ocid="wedding_helicopter.services_section"
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3">
              Wedding Services
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
              Helicopter Wedding Packages
            </h2>
            <p className="font-ui text-white/55 text-base mt-3 max-w-xl mx-auto">
              Every element of your aerial wedding experience, exquisitely
              coordinated.
            </p>
            <div
              className="mt-4 h-px w-24 mx-auto"
              style={{
                background:
                  "linear-gradient(90deg, transparent, #D4AF37, transparent)",
              }}
            />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WEDDING_SERVICES.map((svc, i) => (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card p-6 hover:border-[#D4AF37]/30 transition-smooth group"
                data-ocid={`wedding_helicopter.service.item.${i + 1}`}
              >
                <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {svc.emoji}
                </div>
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

      {/* Venues Section */}
      <section
        className="py-24 px-6 bg-[#111111]"
        data-ocid="wedding_helicopter.venues_section"
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3">
              Palace Wedding Venues
            </p>
            <h2 className="font-display text-3xl font-bold text-white">
              Rajasthan's Most Spectacular Wedding Venues
            </h2>
            <p className="font-ui text-white/55 text-sm mt-3">
              Popular Rajasthan palace venues with helicopter access —
              coordinated through our operator network.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {VENUES.map((v, i) => (
              <motion.div
                key={v.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card p-6 border border-white/6 hover:border-[#D4AF37]/25 transition-smooth"
                data-ocid={`wedding_helicopter.venue.item.${i + 1}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-display text-white text-xl font-bold">
                      {v.name}
                    </h3>
                    <p className="font-ui text-[#D4AF37]/70 text-xs uppercase tracking-widest mt-0.5">
                      {v.location}
                    </p>
                  </div>
                  <span className="shrink-0 ml-3 px-3 py-1 rounded-full text-xs font-ui font-semibold bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20">
                    {v.tag}
                  </span>
                </div>
                <p className="font-ui text-white/60 text-sm leading-relaxed">
                  {v.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section
        className="py-20 px-6"
        data-ocid="wedding_helicopter.trust_section"
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3">
              Our Promise
            </p>
            <h2 className="font-display text-3xl font-bold text-white">
              Why Couples Trust Sky Charter India
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {TRUST_INDICATORS.map((t, i) => (
              <motion.div
                key={t.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="glass-card p-5 flex items-start gap-4"
                data-ocid={`wedding_helicopter.trust.item.${i + 1}`}
              >
                <div className="w-10 h-10 rounded-xl gold-gradient-bg flex items-center justify-center shrink-0">
                  <t.icon className="w-4.5 h-4.5 text-[#070707]" />
                </div>
                <div>
                  <h3 className="font-ui text-white font-semibold text-sm mb-0.5">
                    {t.label}
                  </h3>
                  <p className="font-ui text-white/50 text-xs">{t.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry Form Section */}
      <section
        id="inquiry"
        className="py-24 px-6 bg-[#111111]"
        data-ocid="wedding_helicopter.inquiry_section"
      >
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="font-ui text-[#D4AF37] text-xs uppercase tracking-widest mb-3">
              Begin Your Royal Journey
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              Book Your Wedding Helicopter
            </h2>
            <p className="font-ui text-white/60 text-sm">
              Inquiry-based service. Our wedding concierge responds within 15
              minutes.
            </p>
          </motion.div>

          <div className="glass-card p-8 border border-[#D4AF37]/15">
            <InquiryForm />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section
        className="py-24 px-6"
        data-ocid="wedding_helicopter.faq_section"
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
              Wedding Helicopter FAQs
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
        data-ocid="wedding_helicopter.whatsapp_cta_section"
      >
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card p-10 border border-[#D4AF37]/20"
          >
            <div className="text-4xl mb-4">💍</div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-3">
              Make Your Wedding{" "}
              <span className="gold-gradient-text">Unforgettable</span>
            </h2>
            <p className="font-ui text-white/60 text-sm mb-8 max-w-md mx-auto">
              Speak directly with our wedding aviation concierge on WhatsApp to
              discuss your dream helicopter entry.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="wedding_helicopter.whatsapp_cta_button"
              className="inline-flex items-center gap-3 btn-gold px-10 py-4 rounded-xl font-ui font-bold text-sm uppercase tracking-widest"
            >
              <MessageCircle className="w-5 h-5" />
              Speak With Our Wedding Concierge
            </a>
          </motion.div>
        </div>
      </section>

      {/* Related Experiences */}
      <section
        className="py-20 px-6"
        data-ocid="wedding_helicopter.related_section"
      >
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
                  data-ocid={`wedding_helicopter.related.item.${i + 1}`}
                  className="inline-block glass-card px-6 py-3 font-ui text-sm text-[#D4AF37] hover:border-[#D4AF37]/40 hover:bg-[#D4AF37]/5 transition-smooth rounded-xl"
                >
                  {r.label}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Aviation Disclaimer */}
      <div className="px-6 pb-8">
        <div className="max-w-4xl mx-auto">
          <div className="glass-card px-6 py-4 border-l-2 border-[#D4AF37]/40">
            <p className="font-ui text-white/40 text-xs leading-relaxed">
              <strong className="text-white/60">Disclaimer:</strong> Sky Charter
              India is a marketplace platform connecting clients with
              independent DGCA-certified operator partners. We are not an
              airline, not an aircraft owner, and do not operate any aircraft.
              Helicopter availability for wedding ceremonies is subject to
              operator confirmation, venue approvals, and local authority
              clearances. All bookings are inquiry-based.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
