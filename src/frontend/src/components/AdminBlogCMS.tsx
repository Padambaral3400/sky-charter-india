import type { BlogPost, BlogPostId, CreateBlogPostArgs } from "@/backend";
import {
  useCreateBlogPost,
  useDeleteBlogPost,
  useGetBlogPosts,
  useUpdateBlogPost,
} from "@/hooks/useQueries";
import { Edit, FileText, Plus, Trash2 } from "lucide-react";
import { useState } from "react";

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

  const openEdit = (post: BlogPost) => {
    setDraft({
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      category: post.category,
      publishDate: post.publishDate,
      isPublished: post.isPublished,
      seoTitle: post.seoMeta.metaTitle ?? "",
      seoDescription: post.seoMeta.metaDescription ?? "",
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
              <div>
                <FieldLabel htmlFor="blog-title">Title</FieldLabel>
                <FieldInput
                  id="blog-title"
                  ocid="admin.blog.title_input"
                  type="text"
                  value={draft.title}
                  onChange={set("title")}
                  required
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
              <div className="flex items-center gap-3 pt-6">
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
              <FieldLabel htmlFor="blog-content">Content</FieldLabel>
              <textarea
                id="blog-content"
                value={draft.content}
                onChange={set("content")}
                rows={8}
                data-ocid="admin.blog.content_textarea"
                className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-luxury-gold/60 transition-colors font-ui resize-none"
                required
              />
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
        <div className="glass-card overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="border-b border-white/10">
                {["Title", "Category", "Date", "Status", "Actions"].map((h) => (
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
              {(posts as BlogPost[]).map((post, idx) => (
                <tr
                  key={post.id.toString()}
                  data-ocid={`admin.blog.post.item.${idx + 1}`}
                  className="border-t border-white/5 hover:bg-white/[0.02] transition-colors"
                >
                  <td className="px-4 py-3 text-white text-sm font-ui max-w-[200px] truncate">
                    {post.title}
                  </td>
                  <td className="px-4 py-3 text-white/60 text-xs font-ui">
                    {post.category}
                  </td>
                  <td className="px-4 py-3 text-white/60 text-xs font-ui">
                    {post.publishDate}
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
      )}
    </div>
  );
}
