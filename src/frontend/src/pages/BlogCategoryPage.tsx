import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { SeoHead } from "@/components/SeoHead";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetBlogPosts } from "@/hooks/useQueries";
import type { BlogPost } from "@/types";
import { createBreadcrumbSchema, createFaqSchema } from "@/utils/seoSchemas";
import { Link, useParams } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Calendar, Clock, Tag } from "lucide-react";
import { motion } from "motion/react";

type CategorySlug =
  | "private-jet-guides"
  | "helicopter-tourism"
  | "wedding-aviation"
  | "rajasthan-luxury-travel"
  | "aviation-insights";

const CATEGORY_META: Record<
  CategorySlug,
  {
    label: string;
    color: string;
    description: string;
    metaTitle: string;
    metaDescription: string;
    faqs: Array<{ question: string; answer: string }>;
  }
> = {
  "private-jet-guides": {
    label: "Private Jet Guides",
    color: "#4A90D9",
    description:
      "Comprehensive guides on private jet charter in India — from selecting the right aircraft category to understanding the booking process through a trusted operator marketplace. Everything you need to know before your first charter flight.",
    metaTitle:
      "Private Jet Charter Guides India | Expert Aviation Tips | Sky Charter India",
    metaDescription:
      "Expert private jet charter guides for India. Aircraft selection, booking process, routes, costs, and insider tips from Sky Charter India's aviation concierge team.",
    faqs: [
      {
        question: "How does private jet charter booking work in India?",
        answer:
          "You submit an inquiry with your route, date, and passenger count. Sky Charter India coordinates availability through our trusted operator network and provides aircraft options within 15 minutes. Once you confirm, the operator handles all scheduling and logistics.",
      },
      {
        question:
          "What types of private jets are available for charter in India?",
        answer:
          "India's charter market offers Light Jets (4-7 passengers), Midsize Jets (6-9 passengers), Super Midsize Jets (8-12 passengers), Heavy Jets (10-16 passengers), and Ultra Long Range Jets (12-19 passengers) for international routes like Delhi to Dubai or Mumbai to London.",
      },
      {
        question: "What is the most popular private jet route in India?",
        answer:
          "Delhi to Mumbai is the busiest private jet corridor in India, followed by Mumbai to Dubai for international travel. Within Rajasthan, Delhi to Jaipur and Jodhpur to Jaisalmer are popular for luxury tourism and royal events.",
      },
    ],
  },
  "helicopter-tourism": {
    label: "Helicopter Tourism",
    color: "#7B68EE",
    description:
      "Discover India's most breathtaking landscapes from the sky. Our helicopter tourism guides cover aerial tours of Rajasthan's royal forts, Himalayan pilgrimage routes, desert safaris, and exclusive aerial sightseeing experiences available through India's premium charter marketplace.",
    metaTitle:
      "Helicopter Tourism India | Rajasthan Aerial Tours Guide | Sky Charter India",
    metaDescription:
      "Helicopter tourism guides for India — Rajasthan aerial tours, Jodhpur, Jaisalmer, Udaipur, Kedarnath helicopter rides. Book through Sky Charter India's operator network.",
    faqs: [
      {
        question:
          "Which are the best helicopter tour destinations in Rajasthan?",
        answer:
          "Jodhpur (Blue City aerial tour), Jaisalmer (desert safari), Udaipur (palace and lake flyover), and Jodhpur-Jaisalmer corridor are the most sought-after helicopter tourism experiences in Rajasthan. Each offers a unique perspective of India's royal heritage.",
      },
      {
        question:
          "How long does a helicopter tour in Rajasthan typically last?",
        answer:
          "Most Rajasthan helicopter tours range from 15-minute joyrides (Jodhpur fort circuit) to multi-hour experiences (Jodhpur to Jaisalmer corridor). Full-day aerial safaris covering multiple destinations are also available through Sky Charter India's operator network.",
      },
      {
        question: "Are helicopter tourism services available at Kedarnath?",
        answer:
          "Yes. Helicopter services to Kedarnath from Phata and Sirsi helipad are a popular alternative to the 16 km trek. Sky Charter India coordinates bookings through certified operator partners for pilgrimage helicopter transfers throughout the year (subject to weather and DGCA approvals).",
      },
    ],
  },
  "wedding-aviation": {
    label: "Wedding Aviation",
    color: "#E8A0BF",
    description:
      "Transform your wedding into a royal cinematic experience. Our wedding aviation guides cover groom baraat arrivals by helicopter, aerial photography over palace venues, flower showers, and exclusive wedding helicopter packages across Rajasthan's most iconic heritage destinations.",
    metaTitle:
      "Wedding Helicopter Services India | Royal Baraat Arrival Guide | Sky Charter India",
    metaDescription:
      "Wedding helicopter guides for India — groom baraat arrival, flower shower, aerial photography, palace venue transfers. Book royal wedding aviation through Sky Charter India.",
    faqs: [
      {
        question: "How is a helicopter groom entry at a wedding arranged?",
        answer:
          "Sky Charter India coordinates with a certified operator partner to plan the helicopter's arrival time, landing zone at the venue, flower shower logistics, and photography coordination. All arrangements are subject to operator availability, weather conditions, and venue accessibility approvals.",
      },
      {
        question:
          "Which wedding venues in Rajasthan are best suited for helicopter arrivals?",
        answer:
          "Umaid Bhawan Palace (Jodhpur), Mehrangarh Fort (Jodhpur), Rambagh Palace (Jaipur), Samode Palace (Jaipur), and venues around Udaipur's Lake Pichola are popular for helicopter wedding entries due to their large open grounds and iconic aerial backdrops.",
      },
      {
        question: "How far in advance should a wedding helicopter be booked?",
        answer:
          "We recommend submitting your inquiry at least 4-8 weeks before the wedding date to ensure operator availability, proper ground coordination, and time for necessary approvals. Peak wedding season (October to February) books up quickly in Rajasthan.",
      },
    ],
  },
  "rajasthan-luxury-travel": {
    label: "Rajasthan Luxury Travel",
    color: "#D4AF37",
    description:
      "The Land of Kings deserves a royal arrival. Our Rajasthan luxury travel guides combine aerial exploration with palace stays, heritage experiences, and curated itineraries that blend helicopter tours, private jet transfers, and chauffeur-driven journeys through India's most spectacular royal state.",
    metaTitle:
      "Rajasthan Luxury Aviation Travel Guide | Palace Stays & Aerial Tours | Sky Charter India",
    metaDescription:
      "Rajasthan luxury travel guides combining helicopter tours, private jet charter, palace stays, and heritage experiences. Curated aerial itineraries by Sky Charter India.",
    faqs: [
      {
        question:
          "What makes Rajasthan the best destination for luxury aviation travel?",
        answer:
          "Rajasthan's combination of Thar Desert landscapes, UNESCO-listed forts, royal palace hotels, and spiritual pilgrimages creates unmatched aerial scenery. Flying over the Blue City of Jodhpur, golden sands of Jaisalmer, or lakes of Udaipur offers perspectives impossible from ground transport.",
      },
      {
        question:
          "Can private jet and helicopter travel be combined for a Rajasthan tour?",
        answer:
          "Yes. A popular luxury itinerary involves flying into Jaipur by private jet, transferring to Jodhpur by helicopter, continuing to Jaisalmer via helicopter, and returning to Delhi by private jet — all coordinated through Sky Charter India's operator network.",
      },
      {
        question:
          "Are there luxury resort and helicopter package deals in Rajasthan?",
        answer:
          "Sky Charter India works with concierge partners to arrange integrated packages combining helicopter transfers to palace hotels (SUJÁN Sher Bagh, Serai Jaisalmer, Taj Lake Palace, Umaid Bhawan) with in-destination aerial sightseeing experiences.",
      },
    ],
  },
  "aviation-insights": {
    label: "Aviation Insights",
    color: "#5CBA7A",
    description:
      "Industry perspectives, market intelligence, and expert commentary on India's private aviation sector. From DGCA regulations to aircraft technology, charter market trends, and the evolution of luxury air travel — curated insights from Sky Charter India's aviation marketplace.",
    metaTitle:
      "India Aviation Industry Insights | Private Charter Market News | Sky Charter India",
    metaDescription:
      "Expert aviation insights for India's private jet and helicopter market. Industry trends, DGCA updates, charter market analysis, and luxury aviation perspectives from Sky Charter India.",
    faqs: [
      {
        question: "What is the current state of private aviation in India?",
        answer:
          "India's private aviation market is growing rapidly, driven by increasing HNI and UHNI populations, improving infrastructure, and growing awareness of charter advantages over commercial travel. The DGCA has streamlined charter approvals, making on-demand aviation more accessible than ever.",
      },
      {
        question:
          "What are the DGCA rules for private charter flights in India?",
        answer:
          "All private charter flights in India operate under DGCA's Non-Scheduled Operator Permit (NSOP) regulations. Aircraft must be operated by DGCA-licensed operators, and all flights require proper documentation including passenger manifests and flight plans filed with ATC.",
      },
      {
        question:
          "How is the luxury aviation market in India different from international markets?",
        answer:
          "India's charter market is predominantly dominated by domestic routes with strong leisure and religious pilgrimage demand — unique globally. The Rajasthan tourism corridor, Kedarnath pilgrimage routes, and wedding season in Jodhpur create demand patterns not seen in Western markets.",
      },
    ],
  },
};

const PLACEHOLDER_POSTS: Record<CategorySlug, BlogPost[]> = {
  "private-jet-guides": [
    {
      id: 1n,
      title: "How Private Charter Booking Works",
      excerpt:
        "A complete guide to booking your first private jet charter through a luxury aviation marketplace — from inquiry to departure.",
      category: "Private Jet Guides",
      publishDate: "2024-11-15",
      content: "",
      isPublished: true,
      seoMeta: {},
      authorId: "" as unknown as import("@dfinity/principal").Principal,
      createdAt: 0n,
      updatedAt: 0n,
      wordCount: 1200,
      slug: "how-private-charter-booking-works",
      tags: ["private jet", "charter", "guide"],
      authorName: "Sky Charter India Editorial",
      readingTimeMinutes: 5,
      imageUrl: "/og-image.jpg",
      viewCount: 0,
      authorBio:
        "Aviation insights and luxury travel expertise from India's premium aviation marketplace.",
    },
  ],
  "helicopter-tourism": [
    {
      id: 2n,
      title: "Best Helicopter Tours in Rajasthan",
      excerpt:
        "Explore Rajasthan from the sky — Jodhpur's blue city, Jaisalmer's golden sands, and Udaipur's lakes like never before.",
      category: "Helicopter Tourism",
      publishDate: "2024-12-01",
      content: "",
      isPublished: true,
      seoMeta: {},
      authorId: "" as unknown as import("@dfinity/principal").Principal,
      createdAt: 0n,
      updatedAt: 0n,
      wordCount: 1500,
      slug: "best-helicopter-tours-rajasthan",
      tags: ["helicopter", "rajasthan", "tourism"],
      authorName: "Sky Charter India Editorial",
      readingTimeMinutes: 6,
      imageUrl: "/og-image.jpg",
      viewCount: 0,
      authorBio:
        "Aviation insights and luxury travel expertise from India's premium aviation marketplace.",
    },
  ],
  "wedding-aviation": [
    {
      id: 3n,
      title: "Royal Wedding Helicopter Ideas",
      excerpt:
        "From grand baraat arrivals to flower showers over palace courtyards — how helicopter services elevate royal wedding experiences.",
      category: "Wedding Aviation",
      publishDate: "2024-12-10",
      content: "",
      isPublished: true,
      seoMeta: {},
      authorId: "" as unknown as import("@dfinity/principal").Principal,
      createdAt: 0n,
      updatedAt: 0n,
      wordCount: 1300,
      slug: "royal-wedding-helicopter-ideas",
      tags: ["wedding", "helicopter", "rajasthan"],
      authorName: "Sky Charter India Editorial",
      readingTimeMinutes: 5,
      imageUrl: "/og-image.jpg",
      viewCount: 0,
      authorBio:
        "Aviation insights and luxury travel expertise from India's premium aviation marketplace.",
    },
  ],
  "rajasthan-luxury-travel": [
    {
      id: 4n,
      title: "Rajasthan Luxury Aviation Experiences",
      excerpt:
        "Discover curated luxury aviation itineraries across Rajasthan — combining heritage hotels, palace stays, and aerial exploration.",
      category: "Rajasthan Luxury Travel",
      publishDate: "2025-01-05",
      content: "",
      isPublished: true,
      seoMeta: {},
      authorId: "" as unknown as import("@dfinity/principal").Principal,
      createdAt: 0n,
      updatedAt: 0n,
      wordCount: 1400,
      slug: "rajasthan-luxury-aviation-experiences",
      tags: ["rajasthan", "luxury", "aviation"],
      authorName: "Sky Charter India Editorial",
      readingTimeMinutes: 6,
      imageUrl: "/og-image.jpg",
      viewCount: 0,
      authorBio:
        "Aviation insights and luxury travel expertise from India's premium aviation marketplace.",
    },
  ],
  "aviation-insights": [
    {
      id: 5n,
      title: "India's Private Aviation Market in 2025",
      excerpt:
        "An expert look at India's fast-growing charter market — trends, demand drivers, regulatory changes, and what they mean for luxury travelers.",
      category: "Aviation Insights",
      publishDate: "2025-01-20",
      content: "",
      isPublished: true,
      seoMeta: {},
      authorId: "" as unknown as import("@dfinity/principal").Principal,
      createdAt: 0n,
      updatedAt: 0n,
      wordCount: 1600,
      slug: "india-private-aviation-market-2025",
      tags: ["aviation", "india", "market"],
      authorName: "Sky Charter India Editorial",
      readingTimeMinutes: 7,
      imageUrl: "/og-image.jpg",
      viewCount: 0,
      authorBio:
        "Aviation insights and luxury travel expertise from India's premium aviation marketplace.",
    },
  ],
};

function BlogCard({
  post,
  color,
  index,
}: { post: BlogPost; color: string; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      className="glass-card overflow-hidden group hover:border-[#D4AF37]/30 transition-smooth flex flex-col"
      data-ocid={`blog_category.item.${index + 1}`}
    >
      <div
        className="h-1"
        style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}
      />
      <div className="p-7 flex flex-col flex-1">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
            <Calendar className="w-3 h-3" />
            <span>{post.publishDate}</span>
          </div>
          {post.readingTimeMinutes > 0 && (
            <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
              <Clock className="w-3 h-3" />
              <span>{post.readingTimeMinutes} min read</span>
            </div>
          )}
        </div>
        <h3
          className="text-xl font-bold text-foreground mb-3 leading-snug group-hover:text-[#D4AF37] transition-smooth"
          style={{ fontFamily: '"Playfair Display", serif' }}
        >
          {post.title}
        </h3>
        <p className="text-muted-foreground leading-relaxed text-sm flex-1 mb-4">
          {post.excerpt}
        </p>
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full font-medium uppercase tracking-wider border border-[#D4AF37]/30 text-[#D4AF37] bg-[#D4AF37]/10"
              >
                <Tag className="w-2.5 h-2.5" />
                {tag}
              </span>
            ))}
          </div>
        )}
        <Link
          to="/blog/$id"
          params={{ id: post.id.toString() }}
          className="inline-flex items-center gap-2 text-[#D4AF37] text-sm font-medium uppercase tracking-widest hover:gap-3 transition-smooth"
          data-ocid={`blog_category.read_more.${index + 1}`}
        >
          Read More <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </motion.article>
  );
}

function SkeletonCard() {
  return (
    <div className="glass-card p-7 space-y-4">
      <div className="flex gap-3">
        <Skeleton className="h-5 w-28 bg-white/10" />
        <Skeleton className="h-5 w-20 bg-white/10" />
      </div>
      <Skeleton className="h-6 w-full bg-white/10" />
      <Skeleton className="h-4 w-full bg-white/10" />
      <Skeleton className="h-4 w-3/4 bg-white/10" />
      <Skeleton className="h-4 w-24 bg-white/10" />
    </div>
  );
}

export default function BlogCategoryPage() {
  const { slug } = useParams({ strict: false }) as { slug: string };
  const categorySlug = slug as CategorySlug;
  const meta = CATEGORY_META[categorySlug];

  const { data: posts, isLoading } = useGetBlogPosts();

  if (!meta) {
    return (
      <div className="min-h-screen bg-[#070707] flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground text-xl mb-4">
            Category not found.
          </p>
          <Link
            to="/blog"
            className="text-[#D4AF37] hover:underline text-sm uppercase tracking-widest"
          >
            Browse all articles
          </Link>
        </div>
      </div>
    );
  }

  const filteredPosts =
    posts && posts.length > 0
      ? posts.filter((p) => p.category === meta.label)
      : (PLACEHOLDER_POSTS[categorySlug] ?? []);

  const canonicalUrl = `https://skycharterindia.com/blog/category/${categorySlug}`;

  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Home", url: "https://skycharterindia.com/" },
    { name: "Blog", url: "https://skycharterindia.com/blog" },
    { name: meta.label, url: canonicalUrl },
  ]);

  const faqSchema = createFaqSchema(meta.faqs);

  return (
    <div className="min-h-screen bg-[#070707]">
      <SeoHead
        title={meta.metaTitle}
        description={meta.metaDescription}
        keywords={`${meta.label.toLowerCase()}, aviation India, Sky Charter India`}
        canonicalUrl={canonicalUrl}
        schema={[breadcrumbSchema, faqSchema]}
      />
      <PageBreadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: meta.label },
        ]}
      />

      {/* Hero */}
      <section className="relative py-32 overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background: `radial-gradient(ellipse 80% 50% at 50% 0%, ${meta.color} 0%, transparent 70%)`,
          }}
        />
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge
              className="mb-6 border text-xs px-4 py-1.5 uppercase tracking-widest"
              style={{
                borderColor: `${meta.color}50`,
                backgroundColor: `${meta.color}18`,
                color: meta.color,
              }}
            >
              Blog Category
            </Badge>
            <h1
              className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
              style={{ fontFamily: '"Playfair Display", serif' }}
            >
              <span style={{ color: meta.color }}>{meta.label}</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
              {meta.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between mb-10">
            <h2
              className="text-2xl font-bold"
              style={{ fontFamily: '"Playfair Display", serif' }}
            >
              Articles in{" "}
              <span style={{ color: meta.color }}>{meta.label}</span>
            </h2>
            <Link
              to="/blog"
              className="text-[#D4AF37]/70 text-xs uppercase tracking-widest hover:text-[#D4AF37] transition-smooth"
              data-ocid="blog_category.all_articles_link"
            >
              ← All Articles
            </Link>
          </div>

          {isLoading ? (
            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              data-ocid="blog_category.loading_state"
            >
              {([1, 2, 3] as const).map((n) => (
                <SkeletonCard key={`skel-${n}`} />
              ))}
            </div>
          ) : filteredPosts.length === 0 ? (
            <div
              className="text-center py-20"
              data-ocid="blog_category.empty_state"
            >
              <BookOpen
                className="w-12 h-12 mx-auto mb-4"
                style={{ color: `${meta.color}66` }}
              />
              <p className="text-muted-foreground text-lg">
                No articles published in this category yet.
              </p>
              <Link
                to="/blog"
                className="mt-4 inline-block text-[#D4AF37] text-sm uppercase tracking-widest hover:underline"
              >
                Browse all articles
              </Link>
            </div>
          ) : (
            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              data-ocid="blog_category.list"
            >
              {filteredPosts.map((post, i) => (
                <BlogCard
                  key={post.id.toString()}
                  post={post}
                  color={meta.color}
                  index={i}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* FAQ Section */}
      <section
        className="py-20 bg-[#111111]"
        data-ocid="blog_category.faq_section"
      >
        <div className="container mx-auto px-6 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2
              className="text-3xl font-bold mb-10 text-center"
              style={{ fontFamily: '"Playfair Display", serif' }}
            >
              Frequently Asked{" "}
              <span className="gold-gradient-text">Questions</span>
            </h2>
            <div className="space-y-4">
              {meta.faqs.map((faq, idx) => (
                <motion.div
                  key={faq.question}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass-card p-6"
                  data-ocid={`blog_category.faq.${idx + 1}`}
                >
                  <h3
                    className="font-semibold text-foreground mb-3 text-base"
                    style={{ fontFamily: '"Playfair Display", serif' }}
                  >
                    {faq.question}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Category Navigation */}
      <section className="py-16" data-ocid="blog_category.other_categories">
        <div className="container mx-auto px-6">
          <h2
            className="text-xl font-bold mb-6 text-center"
            style={{ fontFamily: '"Playfair Display", serif' }}
          >
            Explore Other <span className="gold-gradient-text">Categories</span>
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {(
              Object.entries(CATEGORY_META) as [
                CategorySlug,
                (typeof CATEGORY_META)[CategorySlug],
              ][]
            ).map(([catSlug, catMeta]) =>
              catSlug !== categorySlug ? (
                <Link
                  key={catSlug}
                  to="/blog/category/$slug"
                  params={{ slug: catSlug }}
                  className="px-5 py-2.5 rounded-full text-sm font-medium uppercase tracking-wider border transition-smooth"
                  style={{
                    borderColor: `${catMeta.color}40`,
                    color: catMeta.color,
                  }}
                  data-ocid={`blog_category.nav.${catSlug}`}
                >
                  {catMeta.label}
                </Link>
              ) : null,
            )}
            <Link
              to="/blog"
              className="px-5 py-2.5 rounded-full text-sm font-medium uppercase tracking-wider border border-[#D4AF37]/40 text-[#D4AF37] transition-smooth hover:bg-[#D4AF37]/10"
              data-ocid="blog_category.all_link"
            >
              All Articles
            </Link>
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="py-16 bg-[#0d0d0d]">
        <div className="container mx-auto px-6">
          <div className="glass-card p-10 text-center border-[#D4AF37]/20 max-w-xl mx-auto">
            <h3
              className="text-2xl font-bold mb-3"
              style={{ fontFamily: '"Playfair Display", serif' }}
            >
              Plan Your{" "}
              <span className="gold-gradient-text">Aviation Experience</span>
            </h3>
            <p className="text-muted-foreground mb-6 text-sm">
              Our aviation concierge team is available 24/7 to assist with
              bookings, availability, and personalized recommendations.
            </p>
            <a
              href="https://wa.me/918000978809"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full text-sm font-semibold uppercase tracking-widest transition-smooth"
              style={{
                background:
                  "linear-gradient(135deg, #D4AF37, #F5D37A, #D4AF37)",
                color: "#070707",
              }}
              data-ocid="blog_category.whatsapp_cta"
            >
              WhatsApp Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
