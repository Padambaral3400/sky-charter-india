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
  };

  public type CreateBlogPostArgs = {
    title : Text;
    content : Text;
    category : Text;
    excerpt : Text;
    publishDate : Text;
    isPublished : Bool;
    seoMeta : SeoMeta;
  };

  public type UpdateBlogPostArgs = {
    title : ?Text;
    content : ?Text;
    category : ?Text;
    excerpt : ?Text;
    publishDate : ?Text;
    isPublished : ?Bool;
    seoMeta : ?SeoMeta;
  };
};
