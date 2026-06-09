import { SeoHead } from "@/components/SeoHead";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Home, Plane } from "lucide-react";

const GOLD = "#D4AF37";

const quickLinks = [
  { label: "Home", path: "/" },
  { label: "Private Jets", path: "/private-jets" },
  { label: "Services", path: "/services" },
  { label: "Helicopters", path: "/helicopters" },
  { label: "Contact", path: "/contact" },
];

export default function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found | Sky Charter India"
        description="The page you are looking for does not exist. Explore Sky Charter India's premium aviation services."
        canonicalUrl="https://skycharterindia.com/404"
      />
      <meta name="robots" content="noindex, nofollow" />

      <section className="relative min-h-[80vh] flex items-center justify-center bg-[#070707] overflow-hidden">
        {/* Decorative gold glow */}

        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10 pointer-events-none"
          role="img"
          aria-label="Sky Charter India — page not found, return to India's premium private jet and helicopter booking marketplace"
          style={{
            background: `radial-gradient(circle, ${GOLD} 0%, transparent 70%)`,
          }}
        />
        <div className="relative z-10 text-center px-6 max-w-2xl mx-auto">
          {/* Icon */}
          <div className="flex justify-center mb-8">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center border"
              style={{ borderColor: `${GOLD}40` }}
            >
              <Plane className="w-10 h-10" style={{ color: GOLD }} />
            </div>
          </div>

          {/* Code */}
          <h1
            className="font-display text-8xl md:text-9xl font-bold tracking-tight mb-4"
            style={{ color: GOLD }}
          >
            404
          </h1>

          {/* Message */}
          <h2 className="font-display text-2xl md:text-3xl text-white mb-4">
            Page Not Found
          </h2>
          <p className="text-white/60 font-body text-base md:text-lg max-w-md mx-auto mb-10 leading-relaxed">
            The page you are looking for may have been moved or no longer
            exists. Let us guide you back to luxury aviation.
          </p>

          {/* CTA */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-body text-sm font-semibold tracking-wide uppercase transition-all duration-300 hover:scale-105"
            style={{
              background: `linear-gradient(135deg, ${GOLD}, #F5D37A, ${GOLD})`,
              color: "#070707",
            }}
            data-ocid="notfound.home_button"
          >
            <Home className="w-4 h-4" />
            Back to Home
          </Link>

          {/* Quick links */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            {quickLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="group inline-flex items-center gap-1.5 text-sm font-body text-white/50 hover:text-white transition-colors duration-200"
                data-ocid={`notfound.link.${link.label.toLowerCase().replace(/\s+/g, "_")}`}
              >
                {link.label}
                <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
