import Common "../types/common";
import BlogTypes "../types/blog";
import Map "mo:core/Map";
import Time "mo:core/Time";
import List "mo:core/List";

module {
  public func create(
    posts : Map.Map<Common.BlogPostId, BlogTypes.BlogPost>,
    state : { var nextBlogPostId : Nat },
    caller : Common.UserId,
    args : BlogTypes.CreateBlogPostArgs,
  ) : Common.BlogPostId {
    let id = state.nextBlogPostId;
    state.nextBlogPostId += 1;
    let now = Time.now();
    posts.add(id, {
      id;
      authorId = caller;
      title = args.title;
      content = args.content;
      category = args.category;
      excerpt = args.excerpt;
      publishDate = args.publishDate;
      isPublished = args.isPublished;
      seoMeta = args.seoMeta;
      createdAt = now;
      updatedAt = now;
    });
    id;
  };

  public func getPublished(
    posts : Map.Map<Common.BlogPostId, BlogTypes.BlogPost>,
  ) : [BlogTypes.BlogPost] {
    let result = List.empty<BlogTypes.BlogPost>();
    for ((_, post) in posts.entries()) {
      if (post.isPublished) { result.add(post) };
    };
    result.toArray();
  };

  public func getById(
    posts : Map.Map<Common.BlogPostId, BlogTypes.BlogPost>,
    id : Common.BlogPostId,
  ) : ?BlogTypes.BlogPost {
    posts.get(id);
  };

  public func update(
    posts : Map.Map<Common.BlogPostId, BlogTypes.BlogPost>,
    id : Common.BlogPostId,
    args : BlogTypes.UpdateBlogPostArgs,
  ) : Bool {
    switch (posts.get(id)) {
      case null false;
      case (?post) {
        let updated = {
          post with
          title = switch (args.title) { case (?t) t; case null post.title };
          content = switch (args.content) { case (?c) c; case null post.content };
          category = switch (args.category) { case (?c) c; case null post.category };
          excerpt = switch (args.excerpt) { case (?e) e; case null post.excerpt };
          publishDate = switch (args.publishDate) { case (?d) d; case null post.publishDate };
          isPublished = switch (args.isPublished) { case (?p) p; case null post.isPublished };
          seoMeta = switch (args.seoMeta) { case (?s) s; case null post.seoMeta };
          updatedAt = Time.now();
        };
        posts.add(id, updated);
        true;
      };
    };
  };

  public func delete(
    posts : Map.Map<Common.BlogPostId, BlogTypes.BlogPost>,
    id : Common.BlogPostId,
  ) : Bool {
    switch (posts.get(id)) {
      case null false;
      case _ { posts.remove(id); true };
    };
  };
};
