import Common "../types/common";
import BlogTypes "../types/blog";
import Map "mo:core/Map";
import Time "mo:core/Time";
import List "mo:core/List";
import Text "mo:core/Text";
import Char "mo:core/Char";
import Set "mo:core/Set";

module {
  // Derive a URL-safe slug from a title: lowercase, spaces→hyphens, remove non-alphanumeric
  public func slugify(title : Text) : Text {
    var result = "";
    for (c in title.chars()) {
      if (c.isAlphabetic() or c.isDigit()) {
        result #= Text.fromChar(c).toLower();
      } else if (c == ' ' or c == '-') {
        result #= "-";
      };
    };
    result;
  };

  // Count words by splitting on whitespace
  func countWords(content : Text) : Nat {
    var count = 0;
    var inWord = false;
    for (c in content.chars()) {
      if (c == ' ' or c == '\n' or c == '\t' or c == '\r') {
        inWord := false;
      } else {
        if (not inWord) { count += 1 };
        inWord := true;
      };
    };
    count;
  };

  func computeReadingTime(wc : Nat) : Nat {
    let mins = wc / 200;
    if (mins < 1) 1 else mins;
  };

  public func create(
    posts : Map.Map<Common.BlogPostId, BlogTypes.BlogPost>,
    state : { var nextBlogPostId : Nat },
    caller : Common.UserId,
    args : BlogTypes.CreateBlogPostArgs,
  ) : Common.BlogPostId {
    let id = state.nextBlogPostId;
    state.nextBlogPostId += 1;
    let now = Time.now();
    let wc = countWords(args.content);
    let derivedSlug = if (args.slug == "") slugify(args.title) else args.slug;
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
      slug = derivedSlug;
      authorName = args.authorName;
      authorBio = args.authorBio;
      imageUrl = args.imageUrl;
      tags = args.tags;
      wordCount = wc;
      readingTimeMinutes = computeReadingTime(wc);
      viewCount = 0;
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
        let newContent = switch (args.content) { case (?c) c; case null post.content };
        let newTitle = switch (args.title) { case (?t) t; case null post.title };
        let wc = countWords(newContent);
        let newSlug = switch (args.slug) {
          case (?s) if (s == "") slugify(newTitle) else s;
          case null post.slug;
        };
        let updated = {
          post with
          title = newTitle;
          content = newContent;
          category = switch (args.category) { case (?c) c; case null post.category };
          excerpt = switch (args.excerpt) { case (?e) e; case null post.excerpt };
          publishDate = switch (args.publishDate) { case (?d) d; case null post.publishDate };
          isPublished = switch (args.isPublished) { case (?p) p; case null post.isPublished };
          seoMeta = switch (args.seoMeta) { case (?s) s; case null post.seoMeta };
          slug = newSlug;
          authorName = switch (args.authorName) { case (?a) a; case null post.authorName };
          authorBio = switch (args.authorBio) { case (?b) b; case null post.authorBio };
          imageUrl = switch (args.imageUrl) { case (?u) u; case null post.imageUrl };
          tags = switch (args.tags) { case (?t) t; case null post.tags };
          wordCount = wc;
          readingTimeMinutes = computeReadingTime(wc);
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

  public func incrementViewCount(
    posts : Map.Map<Common.BlogPostId, BlogTypes.BlogPost>,
    id : Common.BlogPostId,
  ) : () {
    switch (posts.get(id)) {
      case null ();
      case (?post) {
        posts.add(id, { post with viewCount = post.viewCount + 1 });
      };
    };
  };

  public func getRelated(
    posts : Map.Map<Common.BlogPostId, BlogTypes.BlogPost>,
    id : Common.BlogPostId,
    limit : Nat,
  ) : [BlogTypes.BlogPost] {
    switch (posts.get(id)) {
      case null [];
      case (?target) {
        let result = List.empty<BlogTypes.BlogPost>();
        for ((_, post) in posts.entries()) {
          if (post.isPublished and post.id != id and post.category == target.category) {
            if (result.size() < limit) { result.add(post) };
          };
        };
        result.toArray();
      };
    };
  };

  public func getCategories(
    posts : Map.Map<Common.BlogPostId, BlogTypes.BlogPost>,
  ) : [Text] {
    let seen = Set.empty<Text>();
    let result = List.empty<Text>();
    for ((_, post) in posts.entries()) {
      if (post.isPublished and not seen.contains(post.category)) {
        seen.add(post.category);
        result.add(post.category);
      };
    };
    result.toArray();
  };
};
