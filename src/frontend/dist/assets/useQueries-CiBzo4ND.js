import { e as useActor, l as useQueryClient, f as useMutation, m as useQuery, g as ue, h as createActor } from "./index-DfXKYmCk.js";
function useGetBlogPosts() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["blogPosts"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getBlogPosts();
    },
    enabled: !!actor && !isFetching
  });
}
function useGetBlogPost(id) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["blogPost", id.toString()],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getBlogPost(id);
    },
    enabled: !!actor && !isFetching
  });
}
function useCreateBlogPost() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (args) => {
      if (!actor) throw new Error("Not connected");
      return actor.createBlogPost(args);
    },
    onSuccess: () => {
      ue.success("Article published!");
      qc.invalidateQueries({ queryKey: ["blogPosts"] });
    },
    onError: () => ue.error("Failed to publish article.")
  });
}
function useUpdateBlogPost() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      args
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateBlogPost(id, args);
    },
    onSuccess: () => {
      ue.success("Article updated!");
      qc.invalidateQueries({ queryKey: ["blogPosts"] });
    },
    onError: () => ue.error("Failed to update article.")
  });
}
function useDeleteBlogPost() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteBlogPost(id);
    },
    onSuccess: () => {
      ue.success("Article deleted.");
      qc.invalidateQueries({ queryKey: ["blogPosts"] });
    },
    onError: () => ue.error("Failed to delete article.")
  });
}
function useGetMyInquiries() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["myInquiries"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyInquiries();
    },
    enabled: !!actor && !isFetching
  });
}
function useGetAllInquiries() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["allInquiries"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getInquiries();
    },
    enabled: !!actor && !isFetching
  });
}
function useUpdateInquiryStatus() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      status
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateInquiryStatus(id, status);
    },
    onSuccess: () => {
      ue.success("Status updated.");
      qc.invalidateQueries({ queryKey: ["allInquiries"] });
    },
    onError: () => ue.error("Failed to update status.")
  });
}
function useGetMyQuotes(inquiryId, enabled = true) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["myQuotes", inquiryId.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyQuotes(inquiryId);
    },
    enabled: !!actor && !isFetching && enabled
  });
}
function useCreateQuote() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (args) => {
      if (!actor) throw new Error("Not connected");
      return actor.createQuote(args);
    },
    onSuccess: () => {
      ue.success("Quote submitted!");
      qc.invalidateQueries({ queryKey: ["allInquiries"] });
    },
    onError: () => ue.error("Failed to create quote.")
  });
}
function useGetOperators() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["operators"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getOperators();
    },
    enabled: !!actor && !isFetching
  });
}
function useGetMyOperatorProfile() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["myOperatorProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyOperatorProfile();
    },
    enabled: !!actor && !isFetching
  });
}
function useRegisterOperator() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (args) => {
      if (!actor) throw new Error("Not connected");
      return actor.registerOperator(args);
    },
    onSuccess: () => {
      ue.success("Registration submitted! We will contact you shortly.");
      qc.invalidateQueries({ queryKey: ["operators"] });
      qc.invalidateQueries({ queryKey: ["myOperatorProfile"] });
    },
    onError: () => ue.error("Registration failed. Please try again.")
  });
}
function useUpdateOperatorProfile() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (args) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateOperatorProfile(args);
    },
    onSuccess: () => {
      ue.success("Profile updated!");
      qc.invalidateQueries({ queryKey: ["myOperatorProfile"] });
    },
    onError: () => ue.error("Failed to update profile.")
  });
}
function useUpdateOperatorStatus() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      status
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateOperatorStatus(id, status);
    },
    onSuccess: () => {
      ue.success("Operator status updated.");
      qc.invalidateQueries({ queryKey: ["operators"] });
    },
    onError: () => ue.error("Failed to update operator status.")
  });
}
function useGetMyRole() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["myRole"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyRole();
    },
    enabled: !!actor && !isFetching
  });
}
function useResetAndClaimAdmin() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      return actor.resetAndClaimAdmin();
    },
    onSuccess: () => {
      ue.success("Admin access granted! Welcome to Sky Control.");
      qc.invalidateQueries({ queryKey: ["myRole"] });
      qc.invalidateQueries({ queryKey: ["adminBootstrapped"] });
    },
    onError: () => ue.error("Failed to claim admin access. Please try again.")
  });
}
function useGetEmptyLegDeals() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["emptyLegDeals"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getEmptyLegDeals();
    },
    enabled: !!actor && !isFetching
  });
}
function useCreateEmptyLegDeal() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (args) => {
      if (!actor) throw new Error("Not connected");
      return actor.createEmptyLegDeal(args);
    },
    onSuccess: () => {
      ue.success("Empty leg deal created!");
      qc.invalidateQueries({ queryKey: ["emptyLegDeals"] });
    },
    onError: () => ue.error("Failed to create deal.")
  });
}
function useUpdateEmptyLegDeal() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      args
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateEmptyLegDeal(id, args);
    },
    onSuccess: () => {
      ue.success("Deal updated!");
      qc.invalidateQueries({ queryKey: ["emptyLegDeals"] });
    },
    onError: () => ue.error("Failed to update deal.")
  });
}
function useDeleteEmptyLegDeal() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteEmptyLegDeal(id);
    },
    onSuccess: () => {
      ue.success("Deal deleted.");
      qc.invalidateQueries({ queryKey: ["emptyLegDeals"] });
    },
    onError: () => ue.error("Failed to delete deal.")
  });
}
function useSubmitContactForm() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async (args) => {
      if (!actor) throw new Error("Not connected");
      return actor.submitContactForm(args);
    },
    onSuccess: () => ue.success("Message sent! We will get back to you shortly."),
    onError: () => ue.error("Failed to send message. Please try again.")
  });
}
export {
  useGetBlogPosts as a,
  useGetBlogPost as b,
  useSubmitContactForm as c,
  useGetMyInquiries as d,
  useGetMyQuotes as e,
  useGetMyRole as f,
  useGetAllInquiries as g,
  useCreateQuote as h,
  useGetMyOperatorProfile as i,
  useUpdateOperatorProfile as j,
  useCreateBlogPost as k,
  useUpdateBlogPost as l,
  useDeleteBlogPost as m,
  useGetEmptyLegDeals as n,
  useCreateEmptyLegDeal as o,
  useUpdateEmptyLegDeal as p,
  useDeleteEmptyLegDeal as q,
  useResetAndClaimAdmin as r,
  useGetOperators as s,
  useUpdateInquiryStatus as t,
  useRegisterOperator as u,
  useUpdateOperatorStatus as v
};
