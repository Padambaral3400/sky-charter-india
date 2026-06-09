import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { SeoHead } from "@/components/SeoHead";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useSubmitContactForm } from "@/hooks/useQueries";
import { Link } from "@tanstack/react-router";
import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  PhoneCall,
  RefreshCw,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { TestimonialsSection } from "../components/TestimonialsSection";
import { getWhatsAppUrl } from "../utils/whatsapp";

const WHATSAPP_URL = getWhatsAppUrl("I want to contact Sky Charter India");

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const { mutate: submitContact, isPending } = useSubmitContactForm();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    submitContact(
      {
        name: form.name,
        email: form.email,
        phone: form.phone,
        message: form.message,
      },
      { onSuccess: () => setSubmitted(true) },
    );
  };

  return (
    <div className="min-h-screen bg-[#070707]">
      <SeoHead
        title="Contact Sky Charter India | Aviation Enquiry | 8000978809"
        description="Contact Sky Charter India for private jet charter, helicopter booking, wedding aviation or air ambulance. Call 8000978809 or WhatsApp us now."
        keywords="contact Sky Charter India, aviation inquiry India, private jet booking contact"
        canonicalUrl="https://skycharterindia.com/contact"
      />
      <PageBreadcrumb
        items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />
      {/* Hero */}
      <section className="relative py-32 overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          role="img"
          aria-label="Sky Charter India Contact — aviation concierge office in Jodhpur Rajasthan, reach us for private jet and helicopter booking inquiries"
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
              Get In Touch
            </Badge>
            <h1
              className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
              style={{ fontFamily: '"Playfair Display", serif' }}
            >
              <span className="gold-gradient-text">Connect With</span>
              <br />
              <span className="text-foreground">Sky Charter India</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Our luxury aviation concierge team is available 24/7 to assist
              with charter inquiries, bookings, and travel planning.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Info Card */}
      <section className="py-16 bg-[#111111]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Phone */}
            <motion.a
              href="tel:8000978809"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0 }}
              className="glass-card p-8 text-center hover:border-[#D4AF37]/40 transition-smooth group block"
              data-ocid="contact.phone_card"
            >
              <div className="w-14 h-14 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center mx-auto mb-5 group-hover:bg-[#D4AF37]/20 transition-smooth">
                <Phone className="w-6 h-6 text-[#D4AF37]" />
              </div>
              <p className="text-xs text-muted-foreground uppercase tracking-widest mb-2">
                Phone
              </p>
              <p
                className="text-xl font-bold text-foreground"
                style={{ fontFamily: '"Playfair Display", serif' }}
              >
                8000978809
              </p>
              <p className="text-[#D4AF37] text-xs mt-2 uppercase tracking-wider">
                Tap to Call
              </p>
            </motion.a>

            {/* Email */}
            <motion.a
              href="mailto:skychartervip@gmail.com"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="glass-card p-8 text-center hover:border-[#D4AF37]/40 transition-smooth group block"
              data-ocid="contact.email_card"
            >
              <div className="w-14 h-14 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center mx-auto mb-5 group-hover:bg-[#D4AF37]/20 transition-smooth">
                <Mail className="w-6 h-6 text-[#D4AF37]" />
              </div>
              <p className="text-xs text-muted-foreground uppercase tracking-widest mb-2">
                Email
              </p>
              <p className="text-sm font-medium text-foreground break-all">
                skychartervip@gmail.com
              </p>
              <p className="text-[#D4AF37] text-xs mt-2 uppercase tracking-wider">
                Send Email
              </p>
            </motion.a>

            {/* Location */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass-card p-8 text-center hover:border-[#D4AF37]/40 transition-smooth group"
              data-ocid="contact.location_card"
            >
              <div className="w-14 h-14 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center mx-auto mb-5 group-hover:bg-[#D4AF37]/20 transition-smooth">
                <MapPin className="w-6 h-6 text-[#D4AF37]" />
              </div>
              <p className="text-xs text-muted-foreground uppercase tracking-widest mb-2">
                Location
              </p>
              <p
                className="text-lg font-bold text-foreground"
                style={{ fontFamily: '"Playfair Display", serif' }}
              >
                Jodhpur, Rajasthan
              </p>
              <p className="text-muted-foreground text-xs mt-2">India</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Cards */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <motion.a
              href="tel:8000978809"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-7 flex flex-col items-center gap-4 text-center border-[#D4AF37]/20 hover:border-[#D4AF37]/50 transition-smooth group block"
              data-ocid="contact.call_now_button"
            >
              <PhoneCall className="w-8 h-8 text-[#D4AF37]" />
              <div>
                <p
                  className="font-bold text-foreground mb-1"
                  style={{ fontFamily: '"Playfair Display", serif' }}
                >
                  Call Now
                </p>
                <p className="text-muted-foreground text-xs">
                  Speak directly with our concierge
                </p>
              </div>
              <span className="text-xs text-[#D4AF37] uppercase tracking-widest group-hover:underline">
                +91 8000978809
              </span>
            </motion.a>

            <motion.a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex flex-col items-center gap-4 text-center p-7 rounded-xl transition-smooth group"
              style={{
                background:
                  "linear-gradient(135deg, rgba(212,175,55,0.12), rgba(212,175,55,0.04))",
                border: "1px solid rgba(212,175,55,0.35)",
              }}
              data-ocid="contact.whatsapp_button"
            >
              <MessageCircle className="w-8 h-8 text-[#D4AF37]" />
              <div>
                <p
                  className="font-bold text-foreground mb-1"
                  style={{ fontFamily: '"Playfair Display", serif' }}
                >
                  WhatsApp Now
                </p>
                <p className="text-muted-foreground text-xs">
                  Instant messaging with our team
                </p>
              </div>
              <span className="text-xs text-[#D4AF37] uppercase tracking-widest">
                Chat on WhatsApp
              </span>
            </motion.a>

            <motion.a
              href="#contact-form"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass-card p-7 flex flex-col items-center gap-4 text-center border-[#D4AF37]/20 hover:border-[#D4AF37]/50 transition-smooth group block"
              data-ocid="contact.callback_button"
            >
              <RefreshCw className="w-8 h-8 text-[#D4AF37]" />
              <div>
                <p
                  className="font-bold text-foreground mb-1"
                  style={{ fontFamily: '"Playfair Display", serif' }}
                >
                  Request Callback
                </p>
                <p className="text-muted-foreground text-xs">
                  We'll reach out within 30 minutes
                </p>
              </div>
              <span className="text-xs text-[#D4AF37] uppercase tracking-widest group-hover:underline">
                Fill Form →
              </span>
            </motion.a>
          </div>
        </div>
      </section>

      {/* Form + Map */}
      <section id="contact-form" className="py-20 bg-[#111111]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-6xl mx-auto">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2
                className="text-3xl font-bold mb-2"
                style={{ fontFamily: '"Playfair Display", serif' }}
              >
                Send Us a <span className="gold-gradient-text">Message</span>
              </h2>
              <p className="text-muted-foreground mb-8">
                Complete the form and we'll respond within 15 minutes.
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass-card p-10 text-center border-[#D4AF37]/30"
                  data-ocid="contact.success_state"
                >
                  <div className="w-16 h-16 rounded-full bg-[#D4AF37]/20 flex items-center justify-center mx-auto mb-5">
                    <MessageCircle className="w-8 h-8 text-[#D4AF37]" />
                  </div>
                  <h3
                    className="text-xl font-bold mb-2"
                    style={{ fontFamily: '"Playfair Display", serif' }}
                  >
                    Message Received
                  </h3>
                  <p className="text-muted-foreground">
                    Our concierge team will contact you at{" "}
                    {form.email || form.phone} shortly.
                  </p>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="glass-card p-8 space-y-6"
                  data-ocid="contact.form"
                >
                  <div className="space-y-2">
                    <Label
                      htmlFor="name"
                      className="text-foreground/80 uppercase tracking-wider text-xs"
                    >
                      Full Name *
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Your Name"
                      className="bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground focus:border-[#D4AF37]/50"
                      data-ocid="contact.name.input"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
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
                        placeholder="email@example.com"
                        className="bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground focus:border-[#D4AF37]/50"
                        data-ocid="contact.email.input"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label
                        htmlFor="phone"
                        className="text-foreground/80 uppercase tracking-wider text-xs"
                      >
                        Phone
                      </Label>
                      <Input
                        id="phone"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className="bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground focus:border-[#D4AF37]/50"
                        data-ocid="contact.phone.input"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label
                      htmlFor="message"
                      className="text-foreground/80 uppercase tracking-wider text-xs"
                    >
                      Message *
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Tell us about your charter requirements..."
                      className="bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground focus:border-[#D4AF37]/50 resize-none"
                      data-ocid="contact.message.textarea"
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
                    data-ocid="contact.submit_button"
                  >
                    {isPending ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              )}
            </motion.div>

            {/* Map + Hours */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="space-y-6"
            >
              {/* Map Placeholder */}
              <div
                className="glass-card border-[#D4AF37]/20 overflow-hidden rounded-xl"
                style={{ height: "320px" }}
                data-ocid="contact.map_card"
              >
                <div className="h-full flex flex-col items-center justify-center gap-4 relative">
                  <div
                    className="absolute inset-0 opacity-10"
                    style={{
                      background:
                        "radial-gradient(circle at 50% 50%, #D4AF37 0%, transparent 65%), repeating-linear-gradient(0deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 40px), repeating-linear-gradient(90deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 40px)",
                    }}
                  />
                  <MapPin className="w-12 h-12 text-[#D4AF37] relative z-10" />
                  <div className="text-center relative z-10">
                    <p
                      className="text-2xl font-bold text-foreground"
                      style={{ fontFamily: '"Playfair Display", serif' }}
                    >
                      Jodhpur, Rajasthan
                    </p>
                    <p className="text-muted-foreground text-sm mt-1">
                      India's Aviation Capital of Royalty
                    </p>
                  </div>
                  <a
                    href="https://maps.google.com/?q=Jodhpur,Rajasthan"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#D4AF37] text-xs uppercase tracking-widest hover:underline relative z-10"
                    data-ocid="contact.map_link"
                  >
                    View on Google Maps →
                  </a>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="glass-card p-7" data-ocid="contact.hours_card">
                <div className="flex items-center gap-3 mb-5">
                  <Clock className="w-5 h-5 text-[#D4AF37]" />
                  <h3
                    className="font-bold text-foreground"
                    style={{ fontFamily: '"Playfair Display", serif' }}
                  >
                    Operating Hours
                  </h3>
                </div>
                <div className="space-y-3">
                  {[
                    { day: "Monday – Friday", hours: "9:00 AM – 8:00 PM IST" },
                    {
                      day: "Saturday – Sunday",
                      hours: "10:00 AM – 6:00 PM IST",
                    },
                    { day: "Emergency / WhatsApp", hours: "24/7 Available" },
                  ].map((slot) => (
                    <div
                      key={slot.day}
                      className="flex justify-between items-center py-2 border-b border-white/5 last:border-0"
                    >
                      <span className="text-muted-foreground text-sm">
                        {slot.day}
                      </span>
                      <span
                        className={`text-sm font-medium ${slot.day.includes("Emergency") ? "text-[#D4AF37]" : "text-foreground"}`}
                      >
                        {slot.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialsSection backgroundColor="#070707" />

      {/* Related Services */}
      <section
        className="py-16 bg-[#111111]"
        data-ocid="contact.related_services"
      >
        <div className="container mx-auto px-6">
          <h2
            className="text-2xl font-bold mb-8 text-center"
            style={{ fontFamily: '"Playfair Display", serif' }}
          >
            Explore <span className="gold-gradient-text">More</span>
          </h2>
          <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
            {[
              { label: "Our Services", href: "/services" },
              { label: "About Us", href: "/about" },
              { label: "Popular Routes", href: "/popular-routes" },
              { label: "Back to Home", href: "/" },
            ].map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="px-6 py-2.5 rounded-full border border-[#D4AF37]/30 text-[#D4AF37] text-sm uppercase tracking-widest hover:bg-[#D4AF37]/10 transition-smooth"
                data-ocid={`contact.related_link.${link.label.toLowerCase().replace(/[^a-z0-9]+/g, "_")}`}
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
              Sky Charter India works with independent operator partners across
              India. Aircraft availability, routing, scheduling, and pricing are
              subject to operator confirmation and operational approvals. We are
              not an airline and do not operate aircraft directly.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
