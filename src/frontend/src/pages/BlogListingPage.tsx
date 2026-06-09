import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { SeoHead } from "@/components/SeoHead";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useBlogCategories, useGetBlogPosts } from "@/hooks/useQueries";
import type { BlogPost } from "@/types";
import { createCollectionPageSchema } from "@/utils/seoSchemas";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Calendar, Clock, Tag } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const PLACEHOLDER_POSTS: BlogPost[] = [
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
      "Aviation insights and luxury travel expertise from India's premium private jet and helicopter booking marketplace.",
  },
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
      "Aviation insights and luxury travel expertise from India's premium private jet and helicopter booking marketplace.",
  },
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
      "Aviation insights and luxury travel expertise from India's premium private jet and helicopter booking marketplace.",
  },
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
      "Aviation insights and luxury travel expertise from India's premium private jet and helicopter booking marketplace.",
  },
];

const CATEGORY_COLORS: Record<string, string> = {
  "Private Jet Guides": "#4A90D9",
  "Helicopter Tourism": "#7B68EE",
  "Wedding Aviation": "#E8A0BF",
  "Rajasthan Luxury Travel": "#D4AF37",
  "Aviation Insights": "#5CBA7A",
};

function BlogCard({ post, index }: { post: BlogPost; index: number }) {
  const color = CATEGORY_COLORS[post.category] || "#D4AF37";
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      className="glass-card overflow-hidden group hover:border-[#D4AF37]/30 transition-smooth flex flex-col"
      data-ocid={`blog.item.${index + 1}`}
    >
      {/* Color accent bar */}
      <div
        className="h-1"
        style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}
      />
      <div className="p-7 flex flex-col flex-1">
        <div className="flex items-center gap-3 mb-4">
          <span
            className="text-xs px-3 py-1 rounded-full font-medium uppercase tracking-wider"
            style={{
              background: `${color}18`,
              color,
              border: `1px solid ${color}30`,
            }}
          >
            {post.category}
          </span>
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
          data-ocid={`blog.read_more.${index + 1}`}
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

export default function BlogListingPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const { data: posts, isLoading } = useGetBlogPosts();
  const { data: categories } = useBlogCategories();

  const displayPosts = (
    posts && posts.length > 0 ? posts : PLACEHOLDER_POSTS
  ).filter((p) => activeCategory === "All" || p.category === activeCategory);

  const allCategories =
    categories && categories.length > 0
      ? ["All", ...categories]
      : [
          "All",
          "Private Jet Guides",
          "Helicopter Tourism",
          "Wedding Aviation",
          "Rajasthan Luxury Travel",
          "Aviation Insights",
        ];

  const collectionSchema = createCollectionPageSchema(
    "Aviation Blog & Insights | Sky Charter India",
    "Expert guides on private jet charter, helicopter tourism, wedding aviation and Rajasthan luxury travel from India's premium charter marketplace.",
    "https://skycharterindia.com/blog",
    displayPosts.map((p) => ({
      name: p.title,
      url: `https://skycharterindia.com/blog/${p.id.toString()}`,
    })),
  );

  return (
    <div className="min-h-screen bg-[#070707]">
      <SeoHead
        title="Aviation Blog & Insights | Private Jets & Helicopters | Sky Charter India"
        description="Guides on private jet charter, helicopter tourism, wedding aviation and Rajasthan luxury travel. Expert aviation insights from Sky Charter India."
        keywords="aviation blog India, private jet guide, helicopter tourism India"
        canonicalUrl="https://skycharterindia.com/blog"
        schema={collectionSchema}
      />
      <PageBreadcrumb
        items={[{ label: "Home", href: "/" }, { label: "Blog & Media" }]}
      />
      {/* Hero */}
      <section className="relative py-32 overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          role="img"
          aria-label="Sky Charter India Blog — aviation guides covering private jet charter, helicopter tourism, wedding aviation, and Rajasthan luxury travel"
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
              Blog & Media
            </Badge>
            <h1
              className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
              style={{ fontFamily: '"Playfair Display", serif' }}
            >
              <span className="gold-gradient-text">Aviation Insights</span>
              <br />
              <span className="text-foreground">&amp; Luxury Travel</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Expert guides, destination stories, and aviation wisdom from
              India's premium charter marketplace.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 border-y border-white/5 sticky top-[72px] z-20 bg-[#070707]/95 backdrop-blur-xl">
        <div className="container mx-auto px-6">
          <div
            className="flex gap-3 overflow-x-auto pb-1 scrollbar-none"
            data-ocid="blog.category_filter"
          >
            {allCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium uppercase tracking-wider whitespace-nowrap transition-smooth border ${
                  activeCategory === cat
                    ? "border-[#D4AF37]/60 text-[#D4AF37] bg-[#D4AF37]/10"
                    : "border-white/10 text-muted-foreground hover:border-white/20 hover:text-foreground"
                }`}
                data-ocid={`blog.filter.${cat.toLowerCase().replace(/\s+/g, "_")}.tab`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          {isLoading ? (
            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              data-ocid="blog.loading_state"
            >
              {([1, 2, 3, 4, 5, 6] as const).map((n) => (
                <SkeletonCard key={`skel-${n}`} />
              ))}
            </div>
          ) : displayPosts.length === 0 ? (
            <div className="text-center py-20" data-ocid="blog.empty_state">
              <BookOpen className="w-12 h-12 text-[#D4AF37]/40 mx-auto mb-4" />
              <p className="text-muted-foreground text-lg">
                No articles in this category yet.
              </p>
            </div>
          ) : (
            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              data-ocid="blog.list"
            >
              {displayPosts.map((post, i) => (
                <BlogCard key={post.id.toString()} post={post} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Related Services / Quick Links */}
      <section className="py-16" data-ocid="blog.related_services">
        <div className="container mx-auto px-6">
          <h2
            className="text-2xl font-bold mb-8 text-center"
            style={{ fontFamily: '"Playfair Display", serif' }}
          >
            Quick <span className="gold-gradient-text">Links</span>
          </h2>
          <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
            {[
              { label: "Back to Home", href: "/" },
              { label: "Our Services", href: "/private-jets" },
              { label: "About Us", href: "/about" },
            ].map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="px-6 py-2.5 rounded-full border border-[#D4AF37]/30 text-[#D4AF37] text-sm uppercase tracking-widest hover:bg-[#D4AF37]/10 transition-smooth"
                data-ocid={`blog.quick_link.${link.label.toLowerCase().replace(/[^a-z0-9]+/g, "_")}`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 bg-[#111111]">
        <div className="container mx-auto px-6">
          <div className="glass-card p-12 text-center border-[#D4AF37]/20 max-w-2xl mx-auto">
            <h3
              className="text-2xl font-bold mb-3"
              style={{ fontFamily: '"Playfair Display", serif' }}
            >
              Stay <span className="gold-gradient-text">Informed</span>
            </h3>
            <p className="text-muted-foreground mb-6">
              Aviation insights, luxury travel stories, and exclusive updates
              delivered to your inbox.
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
              data-ocid="blog.whatsapp_cta"
            >
              Connect on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
