import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { SeoHead } from "@/components/SeoHead";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useRegisterOperator } from "@/hooks/useQueries";
import {
  Award,
  BarChart3,
  Building2,
  Globe,
  Layers,
  MessageSquare,
  Plane,
  Shield,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const BENEFITS = [
  {
    icon: Users,
    title: "Lead Sharing",
    desc: "Direct inquiry leads from high-value customers seeking premium aviation services across India.",
  },
  {
    icon: Globe,
    title: "Marketplace Visibility",
    desc: "Featured on India's premier luxury aviation platform, reaching discerning travelers and corporates.",
  },
  {
    icon: Plane,
    title: "Fleet Exposure",
    desc: "Showcase your aircraft to VIP clientele actively seeking charter solutions nationwide.",
  },
  {
    icon: MessageSquare,
    title: "Inquiry Management",
    desc: "Streamlined lead and booking coordination through our concierge-grade operations dashboard.",
  },
  {
    icon: TrendingUp,
    title: "Business Growth",
    desc: "Expand your revenue with a digital-first approach, tapping into a curated luxury market.",
  },
];

const TRUST_BADGES = [
  { label: "Verified Aviation Operator", icon: Shield },
  { label: "DGCA Compliance Partner", icon: Award },
  { label: "Pan India Network", icon: Globe },
  { label: "Premium Platform Member", icon: Star },
  { label: "Fleet Excellence Partner", icon: Layers },
  { label: "Trusted Since 2024", icon: Building2 },
];

export default function OperatorPartnersPage() {
  const [form, setForm] = useState({
    companyName: "",
    contactPerson: "",
    phone: "",
    email: "",
    fleetDescription: "",
    licenseRef: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const { mutate: registerOperator, isPending } = useRegisterOperator();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.companyName || !form.contactPerson || !form.phone || !form.email)
      return;
    registerOperator(
      {
        companyName: form.companyName,
        contactPerson: form.contactPerson,
        phone: form.phone,
        email: form.email,
        fleetDescription: form.fleetDescription,
        licenseRef: form.licenseRef,
      },
      {
        onSuccess: () => setSubmitted(true),
      },
    );
  };

  return (
    <div className="min-h-screen bg-[#070707]">
      <SeoHead
        title="Operator Partner Network | Join Sky Charter India"
        description="Join Sky Charter India's trusted operator network. Get leads, marketplace visibility and fleet exposure across India's premium aviation marketplace."
        keywords="aviation operator partner India, helicopter charter operator, private jet operator network"
        canonicalUrl="https://skycharterindia.com/operator-partners"
      />
      <PageBreadcrumb
        items={[{ label: "Home", href: "/" }, { label: "Operator Partners" }]}
      />
      {/* Hero */}
      <section className="relative py-32 overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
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
              Partner Programme
            </Badge>
            <h1
              className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
              style={{ fontFamily: '"Playfair Display", serif' }}
            >
              <span className="gold-gradient-text">Join Our</span>
              <br />
              <span className="text-foreground">Operator Network</span>
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Partner with India's premium aviation marketplace. Connect your
              fleet with high-value clients seeking luxury charter experiences.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-10 border-y border-[#D4AF37]/15">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "5+", label: "Active Operators" },
              { value: "Pan India", label: "Coverage" },
              { value: "24/7", label: "Concierge Support" },
              { value: "VIP", label: "Clientele" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div
                  className="text-2xl font-bold gold-gradient-text"
                  style={{ fontFamily: '"Playfair Display", serif' }}
                >
                  {stat.value}
                </div>
                <div className="text-muted-foreground text-sm mt-1 uppercase tracking-wider">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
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
              Why Partner With{" "}
              <span className="gold-gradient-text">Sky Charter India</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Exclusive benefits designed for India's premium aviation
              operators.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BENEFITS.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-8 group hover:border-[#D4AF37]/30 transition-smooth"
                data-ocid={`benefits.item.${i + 1}`}
              >
                <div className="w-14 h-14 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center mb-6 group-hover:bg-[#D4AF37]/20 transition-smooth">
                  <b.icon className="w-6 h-6 text-[#D4AF37]" />
                </div>
                <h3
                  className="text-xl font-semibold text-foreground mb-3"
                  style={{ fontFamily: '"Playfair Display", serif' }}
                >
                  {b.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {b.desc}
                </p>
              </motion.div>
            ))}
            {/* CTA card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="glass-card p-8 flex flex-col items-center justify-center text-center border-[#D4AF37]/20 group hover:border-[#D4AF37]/40 transition-smooth"
              style={{
                background:
                  "linear-gradient(135deg, rgba(212,175,55,0.08), rgba(212,175,55,0.03))",
              }}
            >
              <BarChart3 className="w-10 h-10 text-[#D4AF37] mb-4" />
              <h3
                className="text-xl font-semibold mb-2"
                style={{ fontFamily: '"Playfair Display", serif' }}
              >
                Ready to Grow?
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                Register now to start receiving premium leads.
              </p>
              <a
                href="#register-form"
                className="text-[#D4AF37] text-sm uppercase tracking-widest hover:underline transition-smooth"
              >
                Apply Now →
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section id="register-form" className="py-24 bg-[#111111]">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2
                className="text-3xl md:text-4xl font-bold mb-4"
                style={{ fontFamily: '"Playfair Display", serif' }}
              >
                Become an{" "}
                <span className="gold-gradient-text">Operator Partner</span>
              </h2>
              <p className="text-muted-foreground">
                Complete the form below and our team will reach out within 24
                hours.
              </p>
            </motion.div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card p-12 text-center border-[#D4AF37]/30"
                data-ocid="operator.success_state"
              >
                <div className="w-16 h-16 rounded-full bg-[#D4AF37]/20 flex items-center justify-center mx-auto mb-6">
                  <Shield className="w-8 h-8 text-[#D4AF37]" />
                </div>
                <h3
                  className="text-2xl font-bold mb-3"
                  style={{ fontFamily: '"Playfair Display", serif' }}
                >
                  Application Received
                </h3>
                <p className="text-muted-foreground">
                  Thank you for your interest. Our partnerships team will review
                  your application and contact you shortly.
                </p>
              </motion.div>
            ) : (
              <motion.form
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                onSubmit={handleSubmit}
                className="glass-card p-8 space-y-6"
                data-ocid="operator.form"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label
                      htmlFor="companyName"
                      className="text-foreground/80 uppercase tracking-wider text-xs"
                    >
                      Company Name *
                    </Label>
                    <Input
                      id="companyName"
                      name="companyName"
                      value={form.companyName}
                      onChange={handleChange}
                      required
                      placeholder="Aviation Pvt. Ltd."
                      className="bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground focus:border-[#D4AF37]/50"
                      data-ocid="operator.company_name.input"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label
                      htmlFor="contactPerson"
                      className="text-foreground/80 uppercase tracking-wider text-xs"
                    >
                      Contact Person *
                    </Label>
                    <Input
                      id="contactPerson"
                      name="contactPerson"
                      value={form.contactPerson}
                      onChange={handleChange}
                      required
                      placeholder="Full Name"
                      className="bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground focus:border-[#D4AF37]/50"
                      data-ocid="operator.contact_person.input"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label
                      htmlFor="phone"
                      className="text-foreground/80 uppercase tracking-wider text-xs"
                    >
                      Phone *
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      placeholder="+91 98765 43210"
                      className="bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground focus:border-[#D4AF37]/50"
                      data-ocid="operator.phone.input"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label
                      htmlFor="email"
                      className="text-foreground/80 uppercase tracking-wider text-xs"
                    >
                      Email *
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="info@operator.com"
                      className="bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground focus:border-[#D4AF37]/50"
                      data-ocid="operator.email.input"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label
                    htmlFor="fleetDescription"
                    className="text-foreground/80 uppercase tracking-wider text-xs"
                  >
                    Fleet Description
                  </Label>
                  <Textarea
                    id="fleetDescription"
                    name="fleetDescription"
                    value={form.fleetDescription}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Describe your aircraft fleet — types, capacity, operational bases..."
                    className="bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground focus:border-[#D4AF37]/50 resize-none"
                    data-ocid="operator.fleet_description.textarea"
                  />
                </div>
                <div className="space-y-2">
                  <Label
                    htmlFor="licenseRef"
                    className="text-foreground/80 uppercase tracking-wider text-xs"
                  >
                    Operator License Reference
                  </Label>
                  <Input
                    id="licenseRef"
                    name="licenseRef"
                    value={form.licenseRef}
                    onChange={handleChange}
                    placeholder="DGCA License / NOC Reference"
                    className="bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground focus:border-[#D4AF37]/50"
                    data-ocid="operator.license_ref.input"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isPending}
                  className="w-full py-4 text-base font-semibold uppercase tracking-widest transition-smooth"
                  style={{
                    background:
                      "linear-gradient(135deg, #D4AF37, #F5D37A, #D4AF37)",
                    color: "#070707",
                  }}
                  data-ocid="operator.submit_button"
                >
                  {isPending ? "Submitting..." : "Become an Operator Partner"}
                </Button>
                <p className="text-center text-xs text-muted-foreground">
                  By submitting, you agree to our operator terms. All
                  applications are reviewed within 24 hours.
                </p>
              </motion.form>
            )}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2
              className="text-3xl font-bold mb-3"
              style={{ fontFamily: '"Playfair Display", serif' }}
            >
              Our <span className="gold-gradient-text">Operator Standards</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Every partner on Sky Charter India is verified for quality,
              compliance, and service excellence.
            </p>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {TRUST_BADGES.map((badge, i) => (
              <motion.div
                key={badge.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass-card p-5 flex flex-col items-center text-center gap-3 hover:border-[#D4AF37]/30 transition-smooth"
                data-ocid={`operator.trust_badge.${i + 1}`}
              >
                <badge.icon className="w-7 h-7 text-[#D4AF37]" />
                <span className="text-xs text-muted-foreground leading-tight">
                  {badge.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Links */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-10">
            <p className="text-[#D4AF37] text-xs uppercase tracking-widest mb-3">
              Explore More
            </p>
            <h2
              className="font-bold text-2xl text-foreground"
              style={{ fontFamily: '"Playfair Display", serif' }}
            >
              Related Pages
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { label: "Home", href: "/" },
              { label: "Contact Us", href: "/contact" },
              { label: "About Sky Charter India", href: "/about" },
            ].map((r, i) => (
              <a
                key={r.href}
                href={r.href}
                data-ocid={`operator.related.item.${i + 1}`}
                className="glass-card px-6 py-3 text-sm text-[#D4AF37] font-ui hover:border-[#D4AF37]/40 hover:bg-[#D4AF37]/5 transition-smooth rounded-xl"
              >
                {r.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection />

      {/* Aviation Disclaimer */}
      <section className="py-12 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="glass-card p-6 border-[#D4AF37]/10 max-w-4xl mx-auto">
            <p className="text-xs text-muted-foreground leading-relaxed text-center">
              <strong className="text-[#D4AF37]/70">
                Aviation Disclaimer:
              </strong>{" "}
              Sky Charter India is a marketplace platform connecting customers
              with independent aviation operators. We are not an airline, not an
              aircraft owner, and do not operate aircraft directly. All operator
              applications are subject to verification. Aircraft availability,
              routing, and operations are subject to operator confirmation and
              applicable regulatory approvals.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
