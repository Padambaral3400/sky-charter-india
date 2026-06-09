import { createActor } from "@/backend";
import type {
  BlogPost,
  BlogPostId,
  ContactFormArgs,
  CreateBlogPostArgs,
  CreateEmptyLegDealArgs,
  CreateQuoteArgs,
  EmptyLegDeal,
  EmptyLegDealId,
  Inquiry,
  InquiryId,
  InquiryStatus,
  Operator,
  OperatorId,
  OperatorStatus,
  Quote,
  RegisterOperatorArgs,
  Role,
  UpdateBlogPostArgs,
  UpdateEmptyLegDealArgs,
  UpdateOperatorProfileArgs,
} from "@/backend";
import { type BlogPost as FrontendBlogPost, normalizeBlogPost } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import type { Principal } from "@icp-sdk/core/principal";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

// ── Blog Posts ──────────────────────────────────────────────────────────────
export function useGetBlogPosts() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<FrontendBlogPost[]>({
    queryKey: ["blogPosts"],
    queryFn: async () => {
      if (!actor) return [];
      const posts = await actor.getBlogPosts();
      return posts.map(normalizeBlogPost);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetBlogPost(id: BlogPostId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<FrontendBlogPost | null>({
    queryKey: ["blogPost", id.toString()],
    queryFn: async () => {
      if (!actor) return null;
      const post = await actor.getBlogPost(id);
      return post ? normalizeBlogPost(post) : null;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateBlogPost() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (args: CreateBlogPostArgs) => {
      if (!actor) throw new Error("Not connected");
      return actor.createBlogPost(args);
    },
    onSuccess: () => {
      toast.success("Article published!");
      qc.invalidateQueries({ queryKey: ["blogPosts"] });
    },
    onError: () => toast.error("Failed to publish article."),
  });
}

export function useUpdateBlogPost() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      args,
    }: { id: BlogPostId; args: UpdateBlogPostArgs }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateBlogPost(id, args);
    },
    onSuccess: () => {
      toast.success("Article updated!");
      qc.invalidateQueries({ queryKey: ["blogPosts"] });
    },
    onError: () => toast.error("Failed to update article."),
  });
}

export function useDeleteBlogPost() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: BlogPostId) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteBlogPost(id);
    },
    onSuccess: () => {
      toast.success("Article deleted.");
      qc.invalidateQueries({ queryKey: ["blogPosts"] });
    },
    onError: () => toast.error("Failed to delete article."),
  });
}

// ── Inquiries ───────────────────────────────────────────────────────────────
export function useGetMyInquiries() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Inquiry[]>({
    queryKey: ["myInquiries"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyInquiries();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAllInquiries() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Inquiry[]>({
    queryKey: ["allInquiries"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getInquiries();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateInquiryStatus() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      status,
    }: { id: InquiryId; status: InquiryStatus }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateInquiryStatus(id, status);
    },
    onSuccess: () => {
      toast.success("Status updated.");
      qc.invalidateQueries({ queryKey: ["allInquiries"] });
    },
    onError: () => toast.error("Failed to update status."),
  });
}

// ── Quotes ───────────────────────────────────────────────────────────────────
export function useGetMyQuotes(inquiryId: InquiryId, enabled = true) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Quote[]>({
    queryKey: ["myQuotes", inquiryId.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyQuotes(inquiryId);
    },
    enabled: !!actor && !isFetching && enabled,
  });
}

export function useCreateQuote() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (args: CreateQuoteArgs) => {
      if (!actor) throw new Error("Not connected");
      return actor.createQuote(args);
    },
    onSuccess: () => {
      toast.success("Quote submitted!");
      qc.invalidateQueries({ queryKey: ["allInquiries"] });
    },
    onError: () => toast.error("Failed to create quote."),
  });
}

// ── Operators ────────────────────────────────────────────────────────────────
export function useGetOperators() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Operator[]>({
    queryKey: ["operators"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getOperators();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetMyOperatorProfile() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Operator | null>({
    queryKey: ["myOperatorProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyOperatorProfile();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRegisterOperator() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (args: RegisterOperatorArgs) => {
      if (!actor) throw new Error("Not connected");
      return actor.registerOperator(args);
    },
    onSuccess: () => {
      toast.success("Registration submitted! We will contact you shortly.");
      qc.invalidateQueries({ queryKey: ["operators"] });
      qc.invalidateQueries({ queryKey: ["myOperatorProfile"] });
    },
    onError: () => toast.error("Registration failed. Please try again."),
  });
}

export function useUpdateOperatorProfile() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (args: UpdateOperatorProfileArgs) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateOperatorProfile(args);
    },
    onSuccess: () => {
      toast.success("Profile updated!");
      qc.invalidateQueries({ queryKey: ["myOperatorProfile"] });
    },
    onError: () => toast.error("Failed to update profile."),
  });
}

export function useUpdateOperatorStatus() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      status,
    }: { id: OperatorId; status: OperatorStatus }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateOperatorStatus(id, status);
    },
    onSuccess: () => {
      toast.success("Operator status updated.");
      qc.invalidateQueries({ queryKey: ["operators"] });
    },
    onError: () => toast.error("Failed to update operator status."),
  });
}

// ── Role ─────────────────────────────────────────────────────────────────────
export function useGetMyRole() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Role | null>({
    queryKey: ["myRole"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyRole();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSetUserRole() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ target, role }: { target: Principal; role: Role }) => {
      if (!actor) throw new Error("Not connected");
      return actor.setUserRole(target, role);
    },
    onSuccess: () => {
      toast.success("User role updated.");
      qc.invalidateQueries({ queryKey: ["myRole"] });
    },
    onError: () => toast.error("Failed to update role."),
  });
}

// ── Admin Bootstrap ──────────────────────────────────────────────────────────
export function useIsAdminBootstrapped() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<boolean>({
    queryKey: ["adminBootstrapped"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isAdminBootstrapped();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useBootstrapAdmin() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      return actor.bootstrapAdmin();
    },
    onSuccess: () => {
      toast.success("Admin access claimed! You are now the administrator.");
      qc.invalidateQueries({ queryKey: ["adminBootstrapped"] });
      qc.invalidateQueries({ queryKey: ["myRole"] });
    },
    onError: () => toast.error("Failed to claim admin access."),
  });
}

export function useResetAndClaimAdmin() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      return actor.resetAndClaimAdmin();
    },
    onSuccess: () => {
      toast.success("Admin access granted! Welcome to Sky Control.");
      qc.invalidateQueries({ queryKey: ["myRole"] });
      qc.invalidateQueries({ queryKey: ["adminBootstrapped"] });
    },
    onError: () =>
      toast.error("Failed to claim admin access. Please try again."),
  });
}

// ── Empty Leg Deals ──────────────────────────────────────────────────────────
export function useGetEmptyLegDeals() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<EmptyLegDeal[]>({
    queryKey: ["emptyLegDeals"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getEmptyLegDeals();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateEmptyLegDeal() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (args: CreateEmptyLegDealArgs) => {
      if (!actor) throw new Error("Not connected");
      return actor.createEmptyLegDeal(args);
    },
    onSuccess: () => {
      toast.success("Empty leg deal created!");
      qc.invalidateQueries({ queryKey: ["emptyLegDeals"] });
    },
    onError: () => toast.error("Failed to create deal."),
  });
}

export function useUpdateEmptyLegDeal() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      args,
    }: { id: EmptyLegDealId; args: UpdateEmptyLegDealArgs }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateEmptyLegDeal(id, args);
    },
    onSuccess: () => {
      toast.success("Deal updated!");
      qc.invalidateQueries({ queryKey: ["emptyLegDeals"] });
    },
    onError: () => toast.error("Failed to update deal."),
  });
}

export function useDeleteEmptyLegDeal() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: EmptyLegDealId) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteEmptyLegDeal(id);
    },
    onSuccess: () => {
      toast.success("Deal deleted.");
      qc.invalidateQueries({ queryKey: ["emptyLegDeals"] });
    },
    onError: () => toast.error("Failed to delete deal."),
  });
}

// ── Blog Views & Related ───────────────────────────────────────────────────
export function useIncrementViewCount() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async (id: BlogPostId) => {
      if (!actor) throw new Error("Not connected");
      return actor.incrementViewCount(id);
    },
  });
}

export function useRelatedPosts(id: BlogPostId, limit: number) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<FrontendBlogPost[]>({
    queryKey: ["relatedPosts", id.toString(), limit],
    queryFn: async () => {
      if (!actor) return [];
      const posts = await actor.getRelatedPosts(id, BigInt(limit));
      return posts.map(normalizeBlogPost);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useBlogCategories() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<string[]>({
    queryKey: ["blogCategories"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getBlogCategories();
    },
    enabled: !!actor && !isFetching,
  });
}

// ── Contact Form ─────────────────────────────────────────────────────────────
export function useSubmitContactForm() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async (args: ContactFormArgs) => {
      if (!actor) throw new Error("Not connected");
      return actor.submitContactForm(args);
    },
    onSuccess: () =>
      toast.success("Message sent! We will get back to you shortly."),
    onError: () => toast.error("Failed to send message. Please try again."),
  });
}
