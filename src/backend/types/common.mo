import Time "mo:core/Time";

module {
  public type UserId = Principal;
  public type Timestamp = Int;
  public type InquiryId = Nat;
  public type BlogPostId = Nat;
  public type EmptyLegDealId = Nat;
  public type OperatorId = Nat;
  public type ContactFormId = Nat;
  public type QuoteId = Nat;

  public type Role = {
    #admin;
    #operator;
    #customer;
  };

  public type InquiryStatus = {
    #pending;
    #quoted;
    #confirmed;
    #cancelled;
    #completed;
  };

  public type OperatorStatus = {
    #pending;
    #approved;
    #suspended;
  };

  public type AvailabilityStatus = {
    #available;
    #reserved;
    #sold;
  };
};
