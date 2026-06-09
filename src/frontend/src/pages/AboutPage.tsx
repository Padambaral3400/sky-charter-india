import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { SeoHead } from "@/components/SeoHead";
import { Badge } from "@/components/ui/badge";
import { createBreadcrumbSchema } from "@/utils/seoSchemas";
import { Link } from "@tanstack/react-router";
import {
  Award,
  Globe,
  Heart,
  Lightbulb,
  Plane,
  Shield,
  Star,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { TestimonialsSection } from "../components/TestimonialsSection";

const POSITIONING = [
  {
    icon: Globe,
    title: "Luxury Aviation Marketplace",
    desc: "India's curated platform connecting discerning travelers with premium aviation operators across the nation.",
  },
  {
    icon: Shield,
    title: "Trusted Operator Network",
    desc: "Every partner operator is verified for compliance, safety standards, and service excellence.",
  },
  {
    icon: Plane,
    title: "Rajasthan Aviation Tourism Specialist",
    desc: "Unparalleled expertise in Rajasthan aerial tourism — from desert safaris to palace flybys.",
  },
  {
    icon: Heart,
    title: "Wedding Aviation Specialist",
    desc: "Crafting unforgettable royal baraat arrivals and helicopter wedding moments across India.",
  },
];

const VALUES = [
  {
    icon: Award,
    title: "Excellence",
    desc: "Every interaction reflects our commitment to the highest standards of luxury aviation service.",
  },
  {
    icon: Shield,
    title: "Trust",
    desc: "Transparency and integrity in every partnership, inquiry, and customer relationship.",
  },
  {
    icon: Star,
    title: "Reliability",
    desc: "Consistent, dependable coordination that gives our clients complete peace of mind.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    desc: "Pioneering digital-first aviation marketplace technology for India's luxury travel sector.",
  },
];

const TEAM = [
  {
    name: "Founding Team",
    role: "Sky Charter India",
    desc: "Founded by aviation enthusiasts and luxury travel specialists with deep roots in Rajasthan's premium hospitality ecosystem.",
  },
  {
    name: "Operations Team",
    role: "Concierge Division",
    desc: "24/7 concierge professionals dedicated to seamless charter coordination, inquiry handling, and premium client experiences.",
  },
  {
    name: "Operator Relations",
    role: "Partner Network",
    desc: "Specialists who onboard, verify, and manage our growing network of trusted aviation operator partners across India.",
  },
];

export default function AboutPage() {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Home", url: "https://skycharterindia.com/" },
    { name: "About", url: "https://skycharterindia.com/about" },
  ]);

  return (
    <div className="min-h-screen bg-[#070707]">
      <SeoHead
        title="About Sky Charter India | Premium Aviation Marketplace"
        description="India's premium aviation marketplace connecting discerning travelers with trusted aviation operators. Private jets, helicopters, wedding aviation & luxury tourism."
        canonicalUrl="https://skycharterindia.com/about"
        schema={[breadcrumbSchema]}
      />
      <PageBreadcrumb
        items={[{ label: "Home", href: "/" }, { label: "About" }]}
        skipSchema={true}
      />
      {/* Hero */}
      <section className="relative py-32 overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          role="img"
          aria-label="Sky Charter India About — trusted aviation marketplace and concierge platform connecting travelers with premium jet and helicopter operators across India"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 50% 0%, #D4AF37 0%, transparent 70%)",
          }}
        />
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge className="mb-6 border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37] uppercase tracking-widest text-xs px-4 py-1.5">
              Our Story
            </Badge>
            <h1
              className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
              style={{ fontFamily: '"Playfair Display", serif' }}
            >
              About{" "}
              <span className="gold-gradient-text">Sky Charter India</span>
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              India's premier aviation marketplace, built on a foundation of
              trust, luxury, and an unwavering passion for the skies.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 bg-[#111111]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-[#D4AF37] uppercase tracking-widest text-xs font-medium mb-4 block">
                Our Mission
              </span>
              <h2
                className="text-3xl md:text-4xl font-bold mb-6 leading-tight"
                style={{ fontFamily: '"Playfair Display", serif' }}
              >
                India's Premium{" "}
                <span className="gold-gradient-text">Aviation Marketplace</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                We are India's premium aviation marketplace, connecting
                discerning travelers with trusted aviation operators. Our
                platform bridges the gap between luxury travel aspirations and
                exceptional aviation experiences.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                From private jet charters to royal wedding helicopter
                experiences, we curate extraordinary moments in the sky —
                coordinated through our expert concierge team and our verified
                operator network.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { value: "5+", label: "Operator Partners" },
                { value: "Pan India", label: "Aviation Access" },
                { value: "24/7", label: "Concierge Support" },
                { value: "100%", label: "Inquiry Focus" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="glass-card p-6 text-center hover:border-[#D4AF37]/30 transition-smooth"
                >
                  <div
                    className="text-3xl font-bold gold-gradient-text mb-2"
                    style={{ fontFamily: '"Playfair Display", serif' }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground text-xs uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Positioning */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2
              className="text-3xl md:text-5xl font-bold mb-4"
              style={{ fontFamily: '"Playfair Display", serif' }}
            >
              Our <span className="gold-gradient-text">Positioning</span>
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Defining excellence across India's luxury aviation landscape.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {POSITIONING.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-8 hover:border-[#D4AF37]/30 transition-smooth group"
                data-ocid={`about.positioning.${i + 1}`}
              >
                <div className="w-12 h-12 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center mb-5 group-hover:bg-[#D4AF37]/20 transition-smooth">
                  <item.icon className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <h3
                  className="text-lg font-semibold text-foreground mb-3"
                  style={{ fontFamily: '"Playfair Display", serif' }}
                >
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-[#111111]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2
              className="text-3xl md:text-5xl font-bold mb-4"
              style={{ fontFamily: '"Playfair Display", serif' }}
            >
              Our Core <span className="gold-gradient-text">Values</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((val, i) => (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-8 text-center hover:border-[#D4AF37]/30 transition-smooth group"
                data-ocid={`about.value.${i + 1}`}
              >
                <div className="w-14 h-14 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center mx-auto mb-5 group-hover:bg-[#D4AF37]/20 transition-smooth">
                  <val.icon className="w-6 h-6 text-[#D4AF37]" />
                </div>
                <h3
                  className="text-xl font-bold text-foreground mb-3"
                  style={{ fontFamily: '"Playfair Display", serif' }}
                >
                  {val.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {val.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Founding Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2
              className="text-3xl md:text-5xl font-bold mb-4"
              style={{ fontFamily: '"Playfair Display", serif' }}
            >
              The <span className="gold-gradient-text">Team</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {TEAM.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="glass-card p-8 text-center hover:border-[#D4AF37]/30 transition-smooth"
                data-ocid={`about.team.${i + 1}`}
              >
                <div className="w-16 h-16 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center mx-auto mb-5">
                  <Users className="w-7 h-7 text-[#D4AF37]" />
                </div>
                <h3
                  className="text-lg font-bold text-foreground mb-1"
                  style={{ fontFamily: '"Playfair Display", serif' }}
                >
                  {member.name}
                </h3>
                <p className="text-[#D4AF37] text-xs uppercase tracking-widest mb-4">
                  {member.role}
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {member.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-[#111111]">
        <div className="container mx-auto px-6">
          <div className="glass-card p-12 text-center border-[#D4AF37]/20 max-w-3xl mx-auto">
            <h3
              className="text-3xl font-bold mb-4"
              style={{ fontFamily: '"Playfair Display", serif' }}
            >
              Ready to{" "}
              <span className="gold-gradient-text">Elevate Your Journey?</span>
            </h3>
            <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
              Connect with our aviation concierge team today for personalized
              charter assistance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/918000978809"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full text-sm font-semibold uppercase tracking-widest transition-smooth"
                style={{
                  background:
                    "linear-gradient(135deg, #D4AF37, #F5D37A, #D4AF37)",
                  color: "#070707",
                }}
                data-ocid="about.whatsapp_cta"
              >
                WhatsApp Now
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full text-sm font-semibold uppercase tracking-widest transition-smooth border border-[#D4AF37]/40 text-[#D4AF37] hover:bg-[#D4AF37]/10"
                data-ocid="about.contact_link"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialsSection backgroundColor="#070707" />

      {/* Related Services */}
      <section
        className="py-16 bg-[#111111]"
        data-ocid="about.related_services"
      >
        <div className="container mx-auto px-6">
          <h2
            className="text-2xl font-bold mb-8 text-center"
            style={{ fontFamily: '"Playfair Display", serif' }}
          >
            Explore <span className="gold-gradient-text">Our Services</span>
          </h2>
          <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
            {[
              { label: "Our Services", href: "/services" },
              { label: "Contact Us", href: "/contact" },
              { label: "Blog & Insights", href: "/blog" },
              { label: "Back to Home", href: "/" },
            ].map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="px-6 py-2.5 rounded-full border border-[#D4AF37]/30 text-[#D4AF37] text-sm uppercase tracking-widest hover:bg-[#D4AF37]/10 transition-smooth"
                data-ocid={`about.related_link.${link.label.toLowerCase().replace(/[^a-z0-9]+/g, "_")}`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Aviation Disclaimer */}
      <section className="py-12 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="glass-card p-6 border-[#D4AF37]/10 max-w-5xl mx-auto">
            <p className="text-xs text-muted-foreground leading-relaxed text-center">
              <strong className="text-[#D4AF37]/70">
                Aviation Disclaimer:
              </strong>{" "}
              Sky Charter India is a marketplace platform connecting customers
              with independent aviation operators across India. We are not an
              airline, not an aircraft owner, and do not operate any aircraft
              directly. Aircraft availability, routing, scheduling, and pricing
              are subject to operator confirmation and operational approvals.
              All services coordinated through trusted third-party operator
              partners.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
