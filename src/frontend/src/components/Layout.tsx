import { createActor } from "@/backend";
import { cn } from "@/lib/utils";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation } from "@tanstack/react-query";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { WhatsAppPopupWidget } from "./WhatsAppPopupWidget";

const WHATSAPP_URL = `https://wa.me/918000978809?text=${encodeURIComponent("Hello, I'd like to inquire about Sky Charter India services.")}`;

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Private Jets", href: "/private-jets" },
  { label: "Helicopters", href: "/helicopters" },
  { label: "Wedding Helicopter", href: "/wedding-helicopter" },
  { label: "Air Ambulance", href: "/air-ambulance" },
  { label: "Luxury Tourism", href: "/luxury-tourism" },
  { label: "Empty Leg Deals", href: "/empty-leg-deals" },
  { label: "Fleet Categories", href: "/fleet-categories" },
  { label: "Popular Routes", href: "/popular-routes" },
  { label: "Operator Partners", href: "/operator-partners" },
  { label: "Blog & Media", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const FOOTER_LINKS = {
  "Quick Links": [
    { label: "Home", href: "/" },
    { label: "Private Jets", href: "/private-jets" },
    { label: "Helicopters", href: "/helicopters" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  Services: [
    { label: "Private Jet Charter", href: "/private-jets" },
    { label: "Helicopter Booking", href: "/helicopters" },
    { label: "Wedding Helicopter", href: "/wedding-helicopter" },
    { label: "Air Ambulance", href: "/air-ambulance" },
    { label: "VIP Concierge", href: "/vip-concierge" },
    { label: "Luxury Tourism", href: "/luxury-tourism" },
  ],
  "Popular Routes": [
    { label: "Delhi → Mumbai", href: "/popular-routes" },
    { label: "Mumbai → Dubai", href: "/popular-routes" },
    { label: "Delhi → Jaipur", href: "/popular-routes" },
    { label: "Jodhpur → Jaisalmer", href: "/popular-routes" },
    { label: "Delhi → London", href: "/popular-routes" },
  ],
  "Blog & Media": [
    { label: "Private Jet Guides", href: "/blog" },
    { label: "Helicopter Tourism", href: "/blog" },
    { label: "Wedding Aviation", href: "/blog" },
    { label: "Aviation Insights", href: "/blog" },
  ],
  "Rajasthan Pages": [
    { label: "Jodhpur Helicopter", href: "/jodhpur-helicopter-booking" },
    { label: "Jaisalmer Air Safari", href: "/luxury-tourism" },
    { label: "Udaipur Charter", href: "/popular-routes" },
    { label: "Wedding Helicopter Raj.", href: "/wedding-helicopter-rajasthan" },
  ],
};

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handler = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header
      data-ocid="navbar"
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? "glass-nav shadow-subtle" : "bg-transparent",
      )}
    >
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link
            to="/"
            data-ocid="navbar.logo_link"
            className="flex items-center gap-3 shrink-0"
          >
            <div className="w-9 h-9 rounded-full gold-gradient-bg flex items-center justify-center shrink-0">
              <span className="text-jet-black font-display font-bold text-sm">
                SC
              </span>
            </div>
            <div className="hidden sm:block">
              <div className="font-display text-base font-bold leading-none gold-gradient-text tracking-wide">
                SKY CHARTER
              </div>
              <div className="font-ui text-[9px] tracking-[0.25em] text-champagne-gold/70 uppercase mt-0.5">
                INDIA
              </div>
            </div>
          </Link>

          {/* Desktop Nav — scrollable */}
          <nav className="hidden lg:flex items-center gap-0.5 overflow-x-auto max-w-[600px] xl:max-w-none scrollbar-none">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                data-ocid={`navbar.nav_link.${link.label.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
                className={cn(
                  "px-2.5 py-1.5 text-[11px] xl:text-xs font-ui font-medium uppercase tracking-wider whitespace-nowrap transition-colors duration-200 rounded",
                  location.pathname === link.href
                    ? "text-luxury-gold"
                    : "text-white/70 hover:text-luxury-gold",
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <a
              href="/contact"
              data-ocid="navbar.quote_button"
              className="btn-gold-outline px-4 py-2 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider"
            >
              Get Instant Quote
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="navbar.whatsapp_button"
              className="btn-gold px-4 py-2 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider flex items-center gap-1.5"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            data-ocid="navbar.mobile_menu_toggle"
            className="lg:hidden p-2 text-white/80 hover:text-luxury-gold transition-colors"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          data-ocid="navbar.mobile_menu"
          className="lg:hidden fixed inset-0 top-16 z-40 bg-jet-black/98 backdrop-blur-xl overflow-y-auto"
        >
          <div className="px-6 py-8 space-y-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                data-ocid={`navbar.mobile_nav_link.${link.label.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
                className={cn(
                  "block px-4 py-3 font-ui font-medium text-sm uppercase tracking-wider border-b border-white/5 transition-colors",
                  location.pathname === link.href
                    ? "text-luxury-gold"
                    : "text-white/70 hover:text-luxury-gold",
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-6 space-y-3">
              <a
                href="/contact"
                data-ocid="navbar.mobile_quote_button"
                className="block btn-gold-outline px-6 py-3 rounded-xl text-sm font-ui font-semibold uppercase tracking-wider text-center"
              >
                Get Instant Quote
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="navbar.mobile_whatsapp_button"
                className="flex items-center justify-center gap-2 btn-gold px-6 py-3 rounded-xl text-sm font-ui font-semibold uppercase tracking-wider"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Now
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const { actor } = useActor(createActor);
  const currentYear = new Date().getFullYear();

  const subscribeMutation = useMutation({
    mutationFn: async (emailAddr: string) => {
      if (!actor) throw new Error("Service unavailable. Please try again.");
      await actor.subscribeNewsletter(emailAddr);
    },
    onSuccess: () => {
      toast.success("Subscribed!", {
        description:
          "You'll receive exclusive aviation updates and empty leg deals.",
      });
      setEmail("");
      setSubscribed(true);
    },
    onError: (err: Error) => {
      toast.error("Subscription failed", {
        description: err.message || "Please try again later.",
      });
    },
  });

  const handleSubscribe = () => {
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      toast.error("Invalid email", {
        description: "Please enter a valid email address.",
      });
      return;
    }
    subscribeMutation.mutate(trimmed);
  };

  return (
    <footer
      data-ocid="footer"
      className="bg-jet-black border-t border-luxury-gold/20 mt-auto"
    >
      {/* Gold gradient top line */}
      <div className="h-px gold-gradient-bg" />

      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* Top grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full gold-gradient-bg flex items-center justify-center shrink-0">
                <span className="text-jet-black font-display font-bold text-xs">
                  SC
                </span>
              </div>
              <div>
                <div className="font-display text-sm font-bold gold-gradient-text">
                  SKY CHARTER INDIA
                </div>
              </div>
            </Link>
            <p className="text-white/50 text-xs font-ui leading-relaxed mb-4">
              India's Premium Private Jet &amp; Helicopter Booking Marketplace.
            </p>
            <div className="flex flex-col gap-2">
              <a
                href="tel:+918000978809"
                className="flex items-center gap-2 text-champagne-gold/80 text-xs hover:text-luxury-gold transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                +91 8000978809
              </a>
              <a
                href="mailto:skychartervip@gmail.com"
                className="text-champagne-gold/80 text-xs hover:text-luxury-gold transition-colors"
              >
                skychartervip@gmail.com
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-ui font-semibold text-xs uppercase tracking-widest text-luxury-gold mb-4">
                {title}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-white/50 text-xs hover:text-luxury-gold transition-colors font-ui leading-relaxed"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact column */}
          <div>
            <h4 className="font-ui font-semibold text-xs uppercase tracking-widest text-luxury-gold mb-4">
              Contact
            </h4>
            <ul className="space-y-2">
              <li className="text-white/50 text-xs font-ui">
                Jodhpur, Rajasthan
              </li>
              <li>
                <a
                  href="tel:+918000978809"
                  className="text-white/50 text-xs hover:text-luxury-gold transition-colors font-ui"
                >
                  +91 8000978809
                </a>
              </li>
              <li>
                <a
                  href="mailto:skychartervip@gmail.com"
                  className="text-white/50 text-xs hover:text-luxury-gold transition-colors font-ui"
                >
                  skychartervip@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="glass-card p-6 mb-10 flex flex-col md:flex-row items-center gap-4">
          <div className="flex-1">
            <p className="font-display text-sm font-semibold text-white mb-1">
              Subscribe for Aviation Updates
            </p>
            <p className="text-white/40 text-xs font-ui">
              Get exclusive empty leg deals and luxury aviation news.
            </p>
          </div>
          {subscribed ? (
            <p
              data-ocid="footer.newsletter_success_state"
              className="text-luxury-gold text-xs font-ui font-semibold tracking-wider"
            >
              ✓ You're subscribed!
            </p>
          ) : (
            <div className="flex gap-2 w-full md:w-auto">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSubscribe()}
                placeholder="Your email address"
                data-ocid="footer.newsletter_input"
                className="flex-1 md:w-64 px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-xs placeholder:text-white/30 focus:outline-none focus:border-luxury-gold/50 transition-colors font-ui"
              />
              <button
                type="button"
                onClick={handleSubscribe}
                disabled={subscribeMutation.isPending}
                data-ocid="footer.newsletter_submit"
                className="btn-gold px-5 py-2.5 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {subscribeMutation.isPending ? "Subscribing…" : "Subscribe"}
              </button>
            </div>
          )}
        </div>

        {/* WhatsApp CTA */}
        <div className="flex justify-center mb-10">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="footer.whatsapp_cta"
            className="btn-gold flex items-center gap-2 px-8 py-3.5 rounded-xl text-sm font-ui font-semibold uppercase tracking-wider"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp Now — 24/7 Concierge
          </a>
        </div>

        {/* Aviation disclaimer */}
        <div className="border border-luxury-gold/10 rounded-lg p-4 mb-8 bg-luxury-gold/[0.03]">
          <p className="text-white/35 text-[10px] font-ui leading-relaxed text-center">
            ⚠️ <strong className="text-white/50">Aviation Disclaimer:</strong>{" "}
            Sky Charter India works with independent operator partners across
            India. Aircraft availability, routing, scheduling, and pricing are
            subject to operator confirmation and operational approvals. Sky
            Charter India is a marketplace platform and is not an airline or
            aircraft owner.
          </p>
        </div>

        {/* Copyright */}
        <div className="section-divider mb-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-[11px] font-ui">
            &copy; {currentYear} Sky Charter India. All rights reserved.
          </p>
          <p className="text-white/25 text-[11px] font-ui">
            Sky Charter India — Premium Aviation Marketplace
          </p>
        </div>
      </div>
    </footer>
  );
}

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "#070707" }}
    >
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppPopupWidget />
    </div>
  );
}
