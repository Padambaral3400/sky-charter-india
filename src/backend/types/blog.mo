import Common "common";

module {
  public type SeoMeta = {
    metaTitle : ?Text;
    metaDescription : ?Text;
    keywords : ?Text;
  };

  public type BlogPost = {
    id : Common.BlogPostId;
    authorId : Common.UserId;
    title : Text;
    content : Text;
    category : Text;
    excerpt : Text;
    publishDate : Text;
    isPublished : Bool;
    seoMeta : SeoMeta;
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
    // SEO & authorship fields
    slug : Text;
    authorName : Text;
    authorBio : Text;
    imageUrl : Text;
    tags : [Text];
    // Metrics
    wordCount : Nat;
    readingTimeMinutes : Nat;
    viewCount : Nat;
  };

  public type CreateBlogPostArgs = {
    title : Text;
    content : Text;
    category : Text;
    excerpt : Text;
    publishDate : Text;
    isPublished : Bool;
    seoMeta : SeoMeta;
    slug : Text;
    authorName : Text;
    authorBio : Text;
    imageUrl : Text;
    tags : [Text];
  };

  public type UpdateBlogPostArgs = {
    title : ?Text;
    content : ?Text;
    category : ?Text;
    excerpt : ?Text;
    publishDate : ?Text;
    isPublished : ?Bool;
    seoMeta : ?SeoMeta;
    slug : ?Text;
    authorName : ?Text;
    authorBio : ?Text;
    imageUrl : ?Text;
    tags : ?[Text];
  };
};
