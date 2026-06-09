import Common "../types/common";
import BlogTypes "../types/blog";
import Map "mo:core/Map";
import BlogLib "../lib/blog";
import RolesLib "../lib/roles";
import Runtime "mo:core/Runtime";

mixin (
  posts : Map.Map<Common.BlogPostId, BlogTypes.BlogPost>,
  blogState : { var nextBlogPostId : Nat },
  roles : Map.Map<Common.UserId, Common.Role>,
) {
  public shared ({ caller }) func createBlogPost(args : BlogTypes.CreateBlogPostArgs) : async Common.BlogPostId {
    if (not RolesLib.isAdmin(roles, caller)) {
      Runtime.trap("Unauthorized: admin only");
    };
    BlogLib.create(posts, blogState, caller, args);
  };

  public query func getBlogPosts() : async [BlogTypes.BlogPost] {
    BlogLib.getPublished(posts);
  };

  public query func getBlogPost(id : Common.BlogPostId) : async ?BlogTypes.BlogPost {
    BlogLib.getById(posts, id);
  };

  public shared ({ caller }) func updateBlogPost(id : Common.BlogPostId, args : BlogTypes.UpdateBlogPostArgs) : async Bool {
    if (not RolesLib.isAdmin(roles, caller)) {
      Runtime.trap("Unauthorized: admin only");
    };
    BlogLib.update(posts, id, args);
  };

  public shared ({ caller }) func deleteBlogPost(id : Common.BlogPostId) : async Bool {
    if (not RolesLib.isAdmin(roles, caller)) {
      Runtime.trap("Unauthorized: admin only");
    };
    BlogLib.delete(posts, id);
  };

  public shared func incrementViewCount(id : Common.BlogPostId) : async () {
    BlogLib.incrementViewCount(posts, id);
  };

  public query func getRelatedPosts(id : Common.BlogPostId, limit : Nat) : async [BlogTypes.BlogPost] {
    BlogLib.getRelated(posts, id, limit);
  };

  public query func getBlogCategories() : async [Text] {
    BlogLib.getCategories(posts);
  };
};
