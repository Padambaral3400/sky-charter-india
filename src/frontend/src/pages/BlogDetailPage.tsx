import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetBlogPost, useGetBlogPosts } from "@/hooks/useQueries";
import { Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Calendar, User } from "lucide-react";
import { motion } from "motion/react";

const CATEGORY_COLORS: Record<string, string> = {
  "Private Jet Guides": "#4A90D9",
  "Helicopter Tourism": "#7B68EE",
  "Wedding Aviation": "#E8A0BF",
  "Rajasthan Luxury Travel": "#D4AF37",
  "Aviation Insights": "#5CBA7A",
};

function ArticleSkeleton() {
  return (
    <div className="space-y-6" data-ocid="blog_detail.loading_state">
      <Skeleton className="h-8 w-32 bg-white/10" />
      <Skeleton className="h-12 w-full bg-white/10" />
      <Skeleton className="h-12 w-3/4 bg-white/10" />
      <div className="flex gap-4">
        <Skeleton className="h-5 w-24 bg-white/10" />
        <Skeleton className="h-5 w-24 bg-white/10" />
      </div>
      <Skeleton className="h-px w-full bg-white/10" />
      {[
        { id: "sk-a", w: 85 },
        { id: "sk-b", w: 90 },
        { id: "sk-c", w: 95 },
        { id: "sk-d", w: 85 },
        { id: "sk-e", w: 90 },
      ].map(({ id, w }) => (
        <Skeleton
          key={id}
          className="h-4 bg-white/10"
          style={{ width: `${w}%` }}
        />
      ))}
    </div>
  );
}

export default function BlogDetailPage() {
  const { id } = useParams({ strict: false }) as { id: string };
  const postId = BigInt(id ?? "0");
  const { data: post, isLoading } = useGetBlogPost(postId);
  const { data: allPosts } = useGetBlogPosts();

  const related = allPosts?.filter((p) => p.id !== postId).slice(0, 3) ?? [];
  const color = post ? CATEGORY_COLORS[post.category] || "#D4AF37" : "#D4AF37";

  return (
    <div className="min-h-screen bg-[#070707]">
      <div className="container mx-auto px-6 py-20 max-w-4xl">
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-[#D4AF37] transition-smooth text-sm uppercase tracking-wider mb-12"
            data-ocid="blog_detail.back_link"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Insights
          </Link>
        </motion.div>

        {isLoading ? (
          <ArticleSkeleton />
        ) : !post ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-32"
            data-ocid="blog_detail.error_state"
          >
            <p className="text-muted-foreground text-xl mb-6">
              Article not found.
            </p>
            <Link
              to="/blog"
              className="text-[#D4AF37] hover:underline text-sm uppercase tracking-widest"
            >
              Browse all articles
            </Link>
          </motion.div>
        ) : (
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            {/* Category badge */}
            <span
              className="inline-block text-xs px-4 py-1.5 rounded-full font-medium uppercase tracking-wider mb-8"
              style={{
                background: `${color}18`,
                color,
                border: `1px solid ${color}30`,
              }}
            >
              {post.category}
            </span>

            {/* Title */}
            <h1
              className="text-4xl md:text-6xl font-bold text-foreground leading-tight mb-8"
              style={{ fontFamily: '"Playfair Display", serif' }}
            >
              {post.title}
            </h1>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-6 mb-10">
              <div className="flex items-center gap-2 text-muted-foreground text-sm">
                <Calendar className="w-4 h-4 text-[#D4AF37]/60" />
                <span>{post.publishDate}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground text-sm">
                <User className="w-4 h-4 text-[#D4AF37]/60" />
                <span>Sky Charter India Editorial</span>
              </div>
              <Badge className="border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37] text-xs">
                {post.category}
              </Badge>
            </div>

            {/* Divider */}
            <div
              className="h-px w-full mb-10"
              style={{
                background: "linear-gradient(90deg, #D4AF37, transparent)",
              }}
            />

            {/* Excerpt */}
            {post.excerpt && (
              <p className="text-lg text-foreground/80 leading-relaxed mb-8 font-medium border-l-2 border-[#D4AF37]/50 pl-6">
                {post.excerpt}
              </p>
            )}

            {/* Content */}
            <div className="prose prose-invert max-w-none">
              {post.content.split("\n\n").map((paragraph) => (
                <p
                  key={paragraph.slice(0, 30) || Math.random().toString()}
                  className="text-foreground/80 leading-relaxed mb-6 text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <div className="glass-card p-8 border-[#D4AF37]/20 mt-16 text-center">
              <p className="text-muted-foreground mb-4 text-sm uppercase tracking-wider">
                Interested in our services?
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
                data-ocid="blog_detail.whatsapp_cta"
              >
                WhatsApp Now
              </a>
            </div>
          </motion.article>
        )}

        {/* Related Articles */}
        {related.length > 0 && (
          <section className="mt-24" data-ocid="blog_detail.related_section">
            <h2
              className="text-2xl font-bold mb-8"
              style={{ fontFamily: '"Playfair Display", serif' }}
            >
              Related <span className="gold-gradient-text">Insights</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((article, i) => {
                const c = CATEGORY_COLORS[article.category] || "#D4AF37";
                return (
                  <motion.div
                    key={article.id.toString()}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="glass-card p-6 hover:border-[#D4AF37]/30 transition-smooth group"
                    data-ocid={`blog_detail.related.${i + 1}`}
                  >
                    <span
                      className="text-xs px-2.5 py-1 rounded-full font-medium uppercase tracking-wider mb-3 inline-block"
                      style={{
                        background: `${c}18`,
                        color: c,
                        border: `1px solid ${c}30`,
                      }}
                    >
                      {article.category}
                    </span>
                    <h3
                      className="font-bold text-foreground mb-3 leading-snug group-hover:text-[#D4AF37] transition-smooth"
                      style={{ fontFamily: '"Playfair Display", serif' }}
                    >
                      {article.title}
                    </h3>
                    <Link
                      to="/blog/$id"
                      params={{ id: article.id.toString() }}
                      className="inline-flex items-center gap-1 text-[#D4AF37]/70 text-xs uppercase tracking-widest hover:text-[#D4AF37] transition-smooth"
                      data-ocid={`blog_detail.related_link.${i + 1}`}
                    >
                      Read <ArrowRight className="w-3 h-3" />
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
