import type { BlogPostId, CreateBlogPostArgs } from "@/backend";
import {
  useCreateBlogPost,
  useDeleteBlogPost,
  useGetBlogPosts,
  useUpdateBlogPost,
} from "@/hooks/useQueries";
import type { FrontendBlogPost } from "@/types";
import {
  Bold,
  Check,
  Edit,
  FileText,
  Heading2,
  Italic,
  List,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { useRef, useState } from "react";

const CATEGORIES = [
  "Private Jet Guides",
  "Helicopter Tourism",
  "Wedding Aviation",
  "Rajasthan Luxury Travel",
  "Aviation Insights",
];

type DraftPost = {
  title: string;
  excerpt: string;
  content: string;
  category: string;
  publishDate: string;
  isPublished: boolean;
  seoTitle: string;
  seoDescription: string;
  slug: string;
  tags: string;
  authorName: string;
  imageUrl: string;
  authorBio: string;
};

const EMPTY_DRAFT: DraftPost = {
  title: "",
  excerpt: "",
  content: "",
  category: CATEGORIES[0],
  publishDate: new Date().toISOString().slice(0, 10),
  isPublished: false,
  seoTitle: "",
  seoDescription: "",
  slug: "",
  tags: "",
  authorName: "Sky Charter India Editorial",
  imageUrl: "/og-image.jpg",
  authorBio:
    "Aviation insights and luxury travel expertise from India's premium private jet and helicopter booking marketplace.",
};

function FieldLabel({
  htmlFor,
  children,
}: { htmlFor: string; children: React.ReactNode }) {
  return (
    <label
      htmlFor={htmlFor}
      className="block text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/80 mb-1.5"
    >
      {children}
    </label>
  );
}

function FieldInput({
  ocid,
  id,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { ocid: string }) {
  return (
    <input
      id={id}
      data-ocid={ocid}
      className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-luxury-gold/60 transition-colors font-ui"
      {...props}
    />
  );
}

export function AdminBlogCMS() {
  const { data: posts = [], isLoading } = useGetBlogPosts();
  const createMutation = useCreateBlogPost();
  const updateMutation = useUpdateBlogPost();
  const deleteMutation = useDeleteBlogPost();

  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<BlogPostId | null>(null);
  const [draft, setDraft] = useState<DraftPost>(EMPTY_DRAFT);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const contentRef = useRef<HTMLTextAreaElement>(null);

  const set =
    (field: keyof DraftPost) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) =>
      setDraft((p) => ({ ...p, [field]: e.target.value }));

  const openNew = () => {
    setDraft(EMPTY_DRAFT);
    setEditId(null);
    setShowForm(true);
  };

  const toggleSelect = (id: BlogPostId) => {
    const key = id.toString();
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (selectedIds.size === posts.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(posts.map((p) => p.id.toString())));
    }
  };

  const bulkPublish = (publish: boolean) => {
    for (const idStr of selectedIds) {
      const id = BigInt(idStr) as BlogPostId;
      updateMutation.mutate({ id, args: { isPublished: publish } });
    }
    setSelectedIds(new Set());
  };

  const insertFormat = (prefix: string, suffix = "") => {
    const el = contentRef.current;
    if (!el) return;
    const start = el.selectionStart ?? 0;
    const end = el.selectionEnd ?? 0;
    const before = draft.content.slice(0, start);
    const selected = draft.content.slice(start, end);
    const after = draft.content.slice(end);
    const newContent = before + prefix + selected + suffix + after;
    setDraft((p) => ({ ...p, content: newContent }));
    requestAnimationFrame(() => {
      el.focus();
      const cursor = start + prefix.length + selected.length + suffix.length;
      el.setSelectionRange(cursor, cursor);
    });
  };

  const insertTemplate = (name: string) => {
    const templates: Record<string, string> = {
      "Aviation Guide": `## Introduction to Private Aviation in India

Private jet charter has transformed luxury travel across India. From business executives to families seeking comfort, charter flights offer unmatched flexibility and privacy.

### Why Choose Private Jet Charter?

- **Time Efficiency**: Skip long security queues and board directly
- **Privacy**: Conduct confidential meetings at 40,000 feet
- **Flexibility**: Fly on your schedule, not the airline's

### Popular Routes

Delhi to Mumbai remains the busiest private jet corridor in India. Other popular routes include Mumbai to Dubai and Delhi to London.

### Booking Process

1. Submit your inquiry with route and date
2. Receive aircraft options within 15 minutes
3. Confirm and receive your flight itinerary

## Conclusion

Private aviation is no longer just for the ultra-wealthy. With competitive pricing and flexible options, more travelers are discovering the benefits of charter flights across India.`,
      "Rajasthan Tour": `## Rajasthan Helicopter Tourism: A Bird's Eye View

Rajasthan's majestic forts, palaces, and desert landscapes take on a whole new dimension when viewed from above. Helicopter tourism is rapidly becoming the most exclusive way to experience the Land of Kings.

### Jodhpur Aerial Tour

Soar over the Blue City and witness Mehrangarh Fort in all its glory. The aerial perspective reveals the city's unique blue-painted houses stretching to the horizon.

### Jaisalmer Desert Safari

Experience the golden sands of the Thar Desert like never before. A helicopter safari over Jaisalmer offers panoramic views of the ancient fort and surrounding dunes.

### Udaipur Palace Flyover

The City of Lakes becomes even more magical from the sky. See Lake Pichola, Jag Mandir, and the iconic Taj Lake Palace in a single breathtaking flight.

### Booking Your Rajasthan Helicopter Tour

Contact Sky Charter India for customized helicopter tourism packages across Rajasthan. Our operator network ensures safe, memorable aerial experiences.`,
      "Wedding Helicopter": `## Royal Wedding Helicopter Entry: Make Your Day Unforgettable

A helicopter arrival at your wedding venue creates a cinematic moment that guests will remember forever. Sky Charter India specializes in coordinating royal wedding helicopter experiences across Rajasthan.

### Groom Entry Options

- **Grand Arrival**: Helicopter lands at the venue with flower shower
- **Aerial Photography**: Capture stunning pre-wedding shots from the sky
- **VIP Transfer**: Seamless transport from airport to wedding venue

### Popular Wedding Destinations

**Jodhpur**: Umaid Bhawan Palace and Mehrangarh Fort provide iconic backdrops for helicopter arrivals.

**Jaipur**: Rambagh Palace and Samode Palace offer royal settings for grand entries.

**Udaipur**: The City of Lakes provides the most romantic helicopter wedding experience in India.

### Safety & Coordination

All wedding helicopter services are coordinated through DGCA-licensed operator partners. Weather contingency plans and ground crew coordination ensure a smooth, safe experience.

### Book Your Wedding Helicopter

Contact Sky Charter India at 8000978809 to discuss your royal wedding helicopter requirements.`,
    };
    const text = templates[name] || "";
    setDraft((p) => ({
      ...p,
      content: p.content ? `${p.content}\n\n${text}` : text,
    }));
  };

  const wordCount = draft.content.trim().split(/\s+/).filter(Boolean).length;
  const readingTime = Math.max(1, Math.round(wordCount / 200));

  const openEdit = (post: FrontendBlogPost) => {
    setDraft({
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      category: post.category,
      publishDate: post.publishDate,
      isPublished: post.isPublished,
      seoTitle: post.seoMeta.metaTitle ?? "",
      seoDescription: post.seoMeta.metaDescription ?? "",
      slug: post.slug ?? "",
      tags: post.tags?.join(", ") ?? "",
      authorName: post.authorName ?? "Sky Charter India Editorial",
      imageUrl: post.imageUrl ?? "/og-image.jpg",
      authorBio: post.authorBio ?? "",
    });
    setEditId(post.id);
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const args: CreateBlogPostArgs = {
      title: draft.title,
      excerpt: draft.excerpt,
      content: draft.content,
      category: draft.category,
      publishDate: draft.publishDate,
      isPublished: draft.isPublished,
      seoMeta: {
        metaTitle: draft.seoTitle,
        metaDescription: draft.seoDescription,
      },
      slug:
        draft.slug ||
        draft.title
          .toLowerCase()
          .replace(/\s+/g, "-")
          .replace(/[^a-z0-9-]/g, ""),
      tags: draft.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      authorName: draft.authorName,
      imageUrl: draft.imageUrl,
      authorBio: draft.authorBio,
    };
    if (editId !== null) {
      updateMutation.mutate(
        { id: editId, args },
        { onSuccess: () => setShowForm(false) },
      );
    } else {
      createMutation.mutate(args, { onSuccess: () => setShowForm(false) });
    }
  };

  const seoChecks = [
    {
      label: "Title 30-60 chars",
      pass: draft.seoTitle.length >= 30 && draft.seoTitle.length <= 60,
    },
    {
      label: "Description 120-160 chars",
      pass:
        draft.seoDescription.length >= 120 &&
        draft.seoDescription.length <= 160,
    },
    { label: "Content 500+ words", pass: wordCount >= 500 },
    {
      label: "Has featured image",
      pass: !!draft.imageUrl && draft.imageUrl !== "/og-image.jpg",
    },
    {
      label: "Has tags",
      pass:
        draft.tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean).length > 0,
    },
    { label: "Has slug", pass: !!draft.slug || !!draft.title },
  ];

  const serpTitle = draft.seoTitle || draft.title || "Untitled Article";
  const serpDesc = draft.seoDescription || draft.excerpt || "";
  const serpSlug =
    draft.slug ||
    draft.title
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "");

  return (
    <div data-ocid="admin.blog_section" className="space-y-6">
      <div className="flex items-center justify-between">
        <div />
        <button
          type="button"
          onClick={openNew}
          data-ocid="admin.blog.new_post_button"
          className="btn-gold flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider"
        >
          <Plus className="w-3.5 h-3.5" />
          New Article
        </button>
      </div>

      {/* Article form */}
      {showForm && (
        <div className="glass-card p-6 space-y-5">
          <h3 className="font-display text-lg font-semibold text-white">
            {editId !== null ? "Edit Article" : "New Article"}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <FieldLabel htmlFor="blog-title">Title</FieldLabel>
                <FieldInput
                  id="blog-title"
                  ocid="admin.blog.title_input"
                  type="text"
                  value={draft.title}
                  onChange={(e) => {
                    set("title")(e);
                    if (!draft.slug) {
                      setDraft((p) => ({
                        ...p,
                        slug: e.target.value
                          .toLowerCase()
                          .replace(/\s+/g, "-")
                          .replace(/[^a-z0-9-]/g, ""),
                      }));
                    }
                  }}
                  required
                />
              </div>
              <div className="sm:col-span-2">
                <FieldLabel htmlFor="blog-slug">Slug</FieldLabel>
                <FieldInput
                  id="blog-slug"
                  ocid="admin.blog.slug_input"
                  type="text"
                  value={draft.slug}
                  onChange={set("slug")}
                  placeholder="auto-generated-from-title"
                />
              </div>
              <div>
                <FieldLabel htmlFor="blog-category">Category</FieldLabel>
                <select
                  id="blog-category"
                  value={draft.category}
                  onChange={set("category")}
                  data-ocid="admin.blog.category_select"
                  className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-luxury-gold/60 transition-colors font-ui"
                  style={{ backgroundColor: "#111111" }}
                >
                  {CATEGORIES.map((c) => (
                    <option
                      key={c}
                      value={c}
                      style={{ backgroundColor: "#111111" }}
                    >
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <FieldLabel htmlFor="blog-publish-date">
                  Publish Date
                </FieldLabel>
                <FieldInput
                  id="blog-publish-date"
                  ocid="admin.blog.date_input"
                  type="date"
                  value={draft.publishDate}
                  onChange={set("publishDate")}
                  required
                />
              </div>
              <div>
                <FieldLabel htmlFor="blog-author">Author Name</FieldLabel>
                <FieldInput
                  id="blog-author"
                  ocid="admin.blog.author_input"
                  type="text"
                  value={draft.authorName}
                  onChange={set("authorName")}
                />
              </div>
              <div>
                <FieldLabel htmlFor="blog-image">Featured Image URL</FieldLabel>
                <FieldInput
                  id="blog-image"
                  ocid="admin.blog.image_input"
                  type="text"
                  value={draft.imageUrl}
                  onChange={set("imageUrl")}
                  placeholder="/og-image.jpg"
                />
              </div>
              <div className="sm:col-span-2">
                <FieldLabel htmlFor="blog-tags">
                  Tags (comma-separated)
                </FieldLabel>
                <FieldInput
                  id="blog-tags"
                  ocid="admin.blog.tags_input"
                  type="text"
                  value={draft.tags}
                  onChange={set("tags")}
                  placeholder="private jet, rajasthan, luxury travel"
                />
                {draft.tags && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {draft.tags
                      .split(",")
                      .map((t) => t.trim())
                      .filter(Boolean)
                      .map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-full text-[10px] font-ui font-medium bg-luxury-gold/15 text-luxury-gold border border-luxury-gold/20"
                        >
                          {tag}
                        </span>
                      ))}
                  </div>
                )}
              </div>
              <div className="sm:col-span-2">
                <FieldLabel htmlFor="blog-author-bio">Author Bio</FieldLabel>
                <textarea
                  id="blog-author-bio"
                  value={draft.authorBio}
                  onChange={set("authorBio")}
                  rows={2}
                  data-ocid="admin.blog.author_bio_textarea"
                  className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-luxury-gold/60 transition-colors font-ui resize-none"
                />
              </div>
              <div className="flex items-center gap-3 pt-2">
                <input
                  type="checkbox"
                  id="isPublished"
                  checked={draft.isPublished}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, isPublished: e.target.checked }))
                  }
                  data-ocid="admin.blog.published_toggle"
                  className="w-4 h-4 accent-luxury-gold"
                />
                <label
                  htmlFor="isPublished"
                  className="text-white/70 text-sm font-ui"
                >
                  Published
                </label>
              </div>
            </div>
            <div>
              <FieldLabel htmlFor="blog-excerpt">Excerpt</FieldLabel>
              <textarea
                id="blog-excerpt"
                value={draft.excerpt}
                onChange={set("excerpt")}
                rows={2}
                data-ocid="admin.blog.excerpt_textarea"
                className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-luxury-gold/60 transition-colors font-ui resize-none"
                required
              />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <FieldLabel htmlFor="blog-content">Content</FieldLabel>
                <div className="flex items-center gap-1">
                  {[
                    {
                      icon: Bold,
                      action: () => insertFormat("**", "**"),
                      label: "Bold",
                    },
                    {
                      icon: Italic,
                      action: () => insertFormat("*", "*"),
                      label: "Italic",
                    },
                    {
                      icon: Heading2,
                      action: () => insertFormat("## "),
                      label: "H2",
                    },
                    {
                      icon: List,
                      action: () => insertFormat("- "),
                      label: "List",
                    },
                  ].map(({ icon: Icon, action, label }) => (
                    <button
                      key={label}
                      type="button"
                      onClick={action}
                      title={label}
                      className="p-1.5 rounded-md bg-white/5 border border-white/10 text-white/60 hover:text-luxury-gold hover:border-luxury-gold/40 transition-colors"
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </button>
                  ))}
                </div>
              </div>
              <textarea
                id="blog-content"
                ref={contentRef}
                value={draft.content}
                onChange={set("content")}
                rows={10}
                data-ocid="admin.blog.content_textarea"
                className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-luxury-gold/60 transition-colors font-ui resize-none"
                required
              />
              <div className="flex items-center justify-between mt-1.5">
                <p className="text-[10px] font-ui text-white/40">
                  Words: {wordCount} | ~{readingTime} min read
                </p>
                <div className="flex gap-2">
                  {[
                    "Aviation Guide",
                    "Rajasthan Tour",
                    "Wedding Helicopter",
                  ].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => insertTemplate(t)}
                      className="px-2.5 py-1 rounded-md text-[10px] font-ui font-medium bg-white/5 border border-white/10 text-white/60 hover:text-luxury-gold hover:border-luxury-gold/40 transition-colors"
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <FieldLabel htmlFor="blog-seo-title">SEO Meta Title</FieldLabel>
                <FieldInput
                  id="blog-seo-title"
                  ocid="admin.blog.seo_title_input"
                  type="text"
                  value={draft.seoTitle}
                  onChange={set("seoTitle")}
                />
              </div>
              <div>
                <FieldLabel htmlFor="blog-seo-desc">
                  SEO Meta Description
                </FieldLabel>
                <FieldInput
                  id="blog-seo-desc"
                  ocid="admin.blog.seo_desc_input"
                  type="text"
                  value={draft.seoDescription}
                  onChange={set("seoDescription")}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {/* SERP Preview */}
              <div className="lg:col-span-2 glass-card p-4 space-y-3">
                <h4 className="text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/80">
                  Google SERP Preview
                </h4>
                <div className="space-y-1">
                  <p
                    className="text-[#8ab4f8] text-base font-medium truncate cursor-pointer hover:underline"
                    style={{ color: "#8ab4f8" }}
                  >
                    {serpTitle.slice(0, 60)}
                    {serpTitle.length > 60 ? "..." : ""}
                  </p>
                  <p className="text-[#dadce0] text-xs">
                    <span className="text-[#bdc1c6]">skycharterindia.com</span>
                    <span className="text-[#bdc1c6]"> › blog › {serpSlug}</span>
                  </p>
                  <p className="text-[#bdc1c6] text-sm leading-relaxed">
                    {serpDesc.slice(0, 160)}
                    {serpDesc.length > 160 ? "..." : ""}
                  </p>
                </div>
                <div className="flex gap-4 text-[10px] font-ui">
                  <span
                    className={
                      draft.seoTitle.length >= 30 && draft.seoTitle.length <= 60
                        ? "text-green-400"
                        : draft.seoTitle.length > 0 &&
                            draft.seoTitle.length < 30
                          ? "text-yellow-400"
                          : draft.seoTitle.length > 60
                            ? "text-red-400"
                            : "text-white/40"
                    }
                  >
                    Title: {draft.seoTitle.length}/60
                    {draft.seoTitle.length >= 30 && draft.seoTitle.length <= 60
                      ? " ✓"
                      : draft.seoTitle.length > 60
                        ? " (too long)"
                        : draft.seoTitle.length > 0
                          ? " (too short)"
                          : ""}
                  </span>
                  <span
                    className={
                      draft.seoDescription.length >= 120 &&
                      draft.seoDescription.length <= 160
                        ? "text-green-400"
                        : draft.seoDescription.length > 0 &&
                            draft.seoDescription.length < 120
                          ? "text-yellow-400"
                          : draft.seoDescription.length > 160
                            ? "text-red-400"
                            : "text-white/40"
                    }
                  >
                    Desc: {draft.seoDescription.length}/160
                    {draft.seoDescription.length >= 120 &&
                    draft.seoDescription.length <= 160
                      ? " ✓"
                      : draft.seoDescription.length > 160
                        ? " (too long)"
                        : draft.seoDescription.length > 0
                          ? " (too short)"
                          : ""}
                  </span>
                </div>
              </div>
              {/* SEO Health Checklist */}
              <div className="glass-card p-4 space-y-3">
                <h4 className="text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/80">
                  SEO Health
                </h4>
                <div className="space-y-2">
                  {seoChecks.map(({ label, pass }) => (
                    <div key={label} className="flex items-center gap-2">
                      {pass ? (
                        <Check className="w-3.5 h-3.5 text-green-400 shrink-0" />
                      ) : (
                        <X className="w-3.5 h-3.5 text-red-400 shrink-0" />
                      )}
                      <span
                        className={`text-[11px] font-ui ${pass ? "text-white/70" : "text-white/40"}`}
                      >
                        {label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                data-ocid="admin.blog.cancel_button"
                className="flex-1 btn-gold-outline py-2.5 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={createMutation.isPending || updateMutation.isPending}
                data-ocid="admin.blog.save_button"
                className="flex-1 btn-gold py-2.5 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider disabled:opacity-50"
              >
                {createMutation.isPending || updateMutation.isPending
                  ? "Saving…"
                  : editId !== null
                    ? "Update"
                    : "Publish"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Post list */}
      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-14 bg-white/5 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : posts.length === 0 ? (
        <div
          data-ocid="admin.blog.empty_state"
          className="glass-card p-10 text-center"
        >
          <FileText className="w-10 h-10 text-luxury-gold/40 mx-auto mb-3" />
          <p className="font-display text-lg text-white">No articles yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {selectedIds.size > 0 && (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => bulkPublish(true)}
                data-ocid="admin.blog.bulk_publish_button"
                className="px-4 py-2 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider bg-green-500/15 text-green-400 border border-green-500/30 hover:bg-green-500/25 transition-colors"
              >
                Publish Selected ({selectedIds.size})
              </button>
              <button
                type="button"
                onClick={() => bulkPublish(false)}
                data-ocid="admin.blog.bulk_unpublish_button"
                className="px-4 py-2 rounded-lg text-xs font-ui font-semibold uppercase tracking-wider bg-white/5 text-white/60 border border-white/10 hover:bg-white/10 transition-colors"
              >
                Unpublish Selected
              </button>
            </div>
          )}
          <div className="glass-card overflow-x-auto">
            <table className="w-full min-w-[700px]">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="px-4 py-3 text-left">
                    <input
                      type="checkbox"
                      checked={
                        selectedIds.size === posts.length && posts.length > 0
                      }
                      onChange={toggleSelectAll}
                      data-ocid="admin.blog.select_all_checkbox"
                      className="w-4 h-4 accent-luxury-gold"
                    />
                  </th>
                  {[
                    "Title",
                    "Category",
                    "Date",
                    "Views",
                    "Status",
                    "Actions",
                  ].map((h) => (
                    <th
                      key={h}
                      className="px-4 py-3 text-left text-[10px] font-ui font-semibold uppercase tracking-widest text-luxury-gold/60"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {posts.map((post, idx) => (
                  <tr
                    key={post.id.toString()}
                    data-ocid={`admin.blog.post.item.${idx + 1}`}
                    className="border-t border-white/5 hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        checked={selectedIds.has(post.id.toString())}
                        onChange={() => toggleSelect(post.id)}
                        data-ocid={`admin.blog.checkbox.${idx + 1}`}
                        className="w-4 h-4 accent-luxury-gold"
                      />
                    </td>
                    <td className="px-4 py-3 text-white text-sm font-ui max-w-[200px] truncate">
                      {post.title}
                    </td>
                    <td className="px-4 py-3 text-white/60 text-xs font-ui">
                      {post.category}
                    </td>
                    <td className="px-4 py-3 text-white/60 text-xs font-ui">
                      {post.publishDate}
                    </td>
                    <td className="px-4 py-3 text-white/60 text-xs font-ui">
                      {post.viewCount}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-ui font-semibold border ${
                          post.isPublished
                            ? "bg-green-500/15 text-green-400 border-green-500/30"
                            : "bg-white/5 text-white/40 border-white/10"
                        }`}
                      >
                        {post.isPublished ? "Published" : "Draft"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEdit(post)}
                          data-ocid={`admin.blog.edit_button.${idx + 1}`}
                          className="text-luxury-gold hover:opacity-70 transition-opacity"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            updateMutation.mutate({
                              id: post.id,
                              args: { isPublished: !post.isPublished },
                            })
                          }
                          data-ocid={`admin.blog.toggle_publish.${idx + 1}`}
                          className="text-white/40 hover:text-white transition-colors text-[10px] font-ui"
                        >
                          {post.isPublished ? "Unpublish" : "Publish"}
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteMutation.mutate(post.id)}
                          data-ocid={`admin.blog.delete_button.${idx + 1}`}
                          className="text-red-400/60 hover:text-red-400 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
