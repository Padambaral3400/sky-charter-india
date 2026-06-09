import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { SeoHead } from "@/components/SeoHead";
import { Badge } from "@/components/ui/badge";
import { ChevronRight, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { TestimonialsSection } from "../components/TestimonialsSection";
import { SERVICE_MESSAGES, getWhatsAppUrl } from "../utils/whatsapp";

const WHATSAPP = getWhatsAppUrl(SERVICE_MESSAGES.luxuryTourism);

const experiences = [
  {
    id: 1,
    title: "Jodhpur Aerial Tour",
    subtitle: "The Blue City From Above",
    description:
      "Witness the famous blue-painted houses of Jodhpur cascading across the hillside, crowned by the majestic Mehrangarh Fort. An unparalleled perspective on one of Rajasthan's most iconic cities.",
    emoji: "🔵",
    highlight: "Mehrangarh Fort Views",
  },
  {
    id: 2,
    title: "Jaisalmer Air Safari",
    subtitle: "Golden Desert Landscape",
    description:
      "Soar over the Thar Desert's sweeping sand dunes and discover the ancient golden sandstone city of Jaisalmer — the 'Golden City' — from a breathtaking aerial vantage point.",
    emoji: "🏜️",
    highlight: "Thar Desert Dunes",
  },
  {
    id: 3,
    title: "Udaipur Palace Flyover",
    subtitle: "Lakes & Palace Aerial Views",
    description:
      "Glide over the shimmering waters of Lake Pichola and Lake Fateh Sagar, with the City Palace and Lake Palace Hotel reflected in their still surfaces. Romance from the skies.",
    emoji: "🏛️",
    highlight: "City of Lakes",
  },
  {
    id: 4,
    title: "Desert Helicopter Safari",
    subtitle: "Thar Desert Exploration",
    description:
      "Explore the vast Thar Desert in ultimate luxury — fly to remote dune camps, ancient caravanserai ruins, and remote villages untouched by modern tourism.",
    emoji: "🌅",
    highlight: "Remote Desert Access",
  },
  {
    id: 5,
    title: "Luxury Resort Access",
    subtitle: "Heritage Helipad Landings",
    description:
      "Land directly at the helipads of Rajasthan's most exclusive heritage properties — SUJÁN Jawai, Raas Jodhpur, and RAAS Devigarh — arriving with the grandeur befitting royalty.",
    emoji: "🏰",
    highlight: "Direct Resort Landing",
  },
  {
    id: 6,
    title: "Palace Experiences",
    subtitle: "Royal Palace Stays with Aerial Arrival",
    description:
      "Combine the finest palace hotel stays with an aerial arrival experience. From Samode Palace to Umaid Bhawan, make your entry as spectacular as your accommodation.",
    emoji: "👑",
    highlight: "Royal Arrival",
  },
  {
    id: 7,
    title: "Chauffeur Transfers",
    subtitle: "Luxury Ground + Air Combo",
    description:
      "Seamlessly combine premium helicopter transfers with chauffeur-driven vintage cars or luxury SUVs. From tarmac to palace entrance, every moment is curated for excellence.",
    emoji: "🚗",
    highlight: "End-to-End Luxury",
  },
];

const destinations = [
  { name: "Jodhpur", desc: "Blue City & Mehrangarh Fort", icon: "🔵" },
  { name: "Jaisalmer", desc: "Golden City & Thar Desert", icon: "🏜️" },
  { name: "Udaipur", desc: "City of Lakes & Palaces", icon: "💧" },
  { name: "Pushkar", desc: "Sacred Lake & Desert Town", icon: "🌸" },
  { name: "Ranthambore", desc: "Tiger Reserve Wildlife", icon: "🐯" },
  { name: "Bikaner", desc: "Desert Fortress City", icon: "🏰" },
];

export default function LuxuryTourismPage() {
  return (
    <div className="min-h-screen" style={{ background: "#070707" }}>
      <SeoHead
        title="Rajasthan Luxury Air Tourism | Helicopter Safaris | Sky Charter India"
        description="Explore Jodhpur, Jaisalmer, Udaipur by air. Luxury helicopter safaris, palace flyovers, desert aerials and VIP resort access in Rajasthan."
        keywords="Rajasthan luxury air tour, helicopter safari Rajasthan, aerial tour India"
        canonicalUrl="https://skycharterindia.com/luxury-tourism"
      />
      <PageBreadcrumb
        items={[{ label: "Home", href: "/" }, { label: "Luxury Tourism" }]}
      />
      {/* Hero */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          role="img"
          aria-label="Aerial view of Udaipur palace and lake from luxury helicopter"
          style={{
            backgroundImage:
              "url('/assets/generated/rajasthan-aerial-hero.dim_1600x900.jpg')",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(7,7,7,0.5) 0%, rgba(7,7,7,0.3) 40%, rgba(7,7,7,0.85) 100%)",
          }}
        />
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge className="mb-6 bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/30 font-ui text-xs tracking-widest uppercase px-4 py-1.5">
              Rajasthan Aviation Tourism
            </Badge>
            <h1 className="font-display text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Rajasthan <span className="gold-gradient-text">Luxury</span>
              <br />
              Air Tourism
            </h1>
            <p className="text-white/70 font-body text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              Discover the royal splendour of Rajasthan from a perspective
              reserved for the privileged few — aerial journeys over ancient
              palaces, desert dunes, and sacred lakes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="luxury-tourism.whatsapp_cta"
                className="btn-gold px-8 py-4 rounded-lg text-sm font-semibold tracking-wider uppercase inline-flex items-center gap-2"
              >
                Plan My Experience
                <ChevronRight className="w-4 h-4" />
              </a>
              <a
                href="#experiences"
                data-ocid="luxury-tourism.explore_button"
                className="btn-gold-outline px-8 py-4 rounded-lg text-sm font-semibold tracking-wider uppercase"
              >
                Explore Experiences
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experiences Grid */}
      <section
        id="experiences"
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
              Curated{" "}
              <span className="gold-gradient-text">Aerial Experiences</span>
            </h2>
            <p className="text-white/50 font-body text-lg max-w-xl mx-auto">
              Each journey is crafted to reveal Rajasthan&apos;s majesty from
              above
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                data-ocid={`luxury-tourism.experience.item.${exp.id}`}
                className="glass-card p-8 group hover:border-[#D4AF37]/30 transition-smooth cursor-default"
              >
                <div className="text-4xl mb-4">{exp.emoji}</div>
                <div className="mb-2">
                  <span className="text-[#D4AF37] font-ui text-xs tracking-widest uppercase">
                    {exp.subtitle}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold text-white mb-3 group-hover:text-[#D4AF37] transition-colors">
                  {exp.title}
                </h3>
                <p className="text-white/60 font-body text-sm leading-relaxed mb-6">
                  {exp.description}
                </p>
                <div className="flex items-center justify-between">
                  <Badge className="bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 text-xs">
                    {exp.highlight}
                  </Badge>
                  <a
                    href={WHATSAPP}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-ocid={`luxury-tourism.explore_button.${exp.id}`}
                    className="btn-gold-outline px-4 py-2 rounded text-xs font-semibold tracking-wider uppercase"
                  >
                    Explore
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Destinations Highlight */}
      <section className="py-20 px-6" style={{ background: "#070707" }}>
        <div className="max-w-6xl mx-auto">
          <div className="section-divider mb-16" />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-4xl font-bold text-white mb-4">
              Rajasthan <span className="gold-gradient-text">Destinations</span>
            </h2>
            <p className="text-white/50 font-body">
              Each city a chapter in Rajasthan&apos;s royal story
            </p>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {destinations.map((d, i) => (
              <motion.div
                key={d.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass-card p-5 text-center hover:border-[#D4AF37]/30 transition-smooth"
              >
                <div className="text-3xl mb-3">{d.icon}</div>
                <div className="font-display text-sm font-bold text-white mb-1">
                  {d.name}
                </div>
                <div className="text-white/40 font-body text-xs leading-relaxed">
                  {d.desc}
                </div>
              </motion.div>
            ))}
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
                label: "Helicopter Charter",
                href: "/helicopters",
                icon: "\u{1F681}",
                desc: "All helicopter services",
              },
              {
                label: "Jodhpur Helicopter",
                href: "/jodhpur-helicopter",
                icon: "\u{1F535}",
                desc: "Blue city aerial tours",
              },
              {
                label: "VIP Concierge",
                href: "/vip-concierge",
                icon: "\u{1F451}",
                desc: "Full luxury coordination",
              },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="glass-card p-6 hover:border-[#D4AF37]/30 transition-smooth flex items-center gap-4 group"
                data-ocid={`luxury-tourism.related-service.${link.label.toLowerCase().replace(/\s+/g, "-")}`}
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

      {/* WhatsApp CTA */}
      <section
        className="py-24 px-6"
        style={{ background: "linear-gradient(to bottom, #070707, #0d0d0d)" }}
      >
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="glass-card border border-[#D4AF37]/20 p-12 rounded-2xl">
              <MapPin className="w-10 h-10 text-[#D4AF37] mx-auto mb-6" />
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
                Plan Your Rajasthan
                <br />
                <span className="gold-gradient-text">Aerial Journey</span>
              </h2>
              <p className="text-white/60 font-body mb-8 max-w-lg mx-auto">
                Our concierge team specialises in Rajasthan aviation tourism.
                Share your travel dates and preferences for a personalised
                itinerary.
              </p>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="luxury-tourism.whatsapp_bottom_cta"
                className="btn-gold px-10 py-4 rounded-lg text-sm font-semibold tracking-wider uppercase inline-flex items-center gap-3"
              >
                <span>💬</span>
                WhatsApp Our Concierge
              </a>
              <p className="text-white/30 font-body text-xs mt-4 tracking-wide">
                Subject to operator confirmation and availability
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
