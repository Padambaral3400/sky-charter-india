import type { BlogPost as BackendBlogPost } from "@/backend";

export interface BlogPost {
  id: bigint;
  title: string;
  content: string;
  isPublished: boolean;
  seoMeta: {
    metaDescription?: string;
    keywords?: string;
    metaTitle?: string;
  };
  wordCount: number;
  authorId: import("@icp-sdk/core/principal").Principal;
  publishDate: string;
  createdAt: bigint;
  slug: string;
  tags: string[];
  authorName: string;
  readingTimeMinutes: number;
  updatedAt: bigint;
  imageUrl: string;
  viewCount: number;
  excerpt: string;
  category: string;
  authorBio: string;
}

export function normalizeBlogPost(post: BackendBlogPost): BlogPost {
  return {
    ...post,
    wordCount: Number(post.wordCount ?? 0n),
    readingTimeMinutes: Number(post.readingTimeMinutes ?? 0n),
    viewCount: Number(post.viewCount ?? 0n),
  };
}

export function normalizeBlogPosts(posts: BackendBlogPost[]): BlogPost[] {
  return posts.map(normalizeBlogPost);
}

export type FrontendBlogPost = BlogPost;
