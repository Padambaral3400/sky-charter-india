import Map "mo:core/Map";
import List "mo:core/List";
import Common "types/common";
import InquiryTypes "types/inquiry";
import BlogTypes "types/blog";
import EmptyLegTypes "types/emptylegs";
import OperatorTypes "types/operator";
import ContactTypes "types/contact";
import QuoteTypes "types/quote";
import InquiryApi "mixins/inquiry-api";
import BlogApi "mixins/blog-api";
import EmptyLegsApi "mixins/emptylegs-api";
import OperatorApi "mixins/operator-api";
import ContactApi "mixins/contact-api";
import QuoteApi "mixins/quote-api";
import RolesApi "mixins/roles-api";



actor {
  // Shared role store
  let roles = Map.empty<Common.UserId, Common.Role>();

  // Bootstrap admin lock — only the first caller can become admin once
  let adminBootstrapState = { var bootstrapped : Bool = false };

  // Inquiry domain state
  let inquiries = Map.empty<Common.InquiryId, InquiryTypes.Inquiry>();
  let inquiryState = { var nextInquiryId : Nat = 0 };

  // Blog domain state
  let posts = Map.empty<Common.BlogPostId, BlogTypes.BlogPost>();
  let blogState = { var nextBlogPostId : Nat = 0 };

  // Empty leg deals state
  let deals = Map.empty<Common.EmptyLegDealId, EmptyLegTypes.EmptyLegDeal>();
  let dealState = { var nextDealId : Nat = 0 };

  // Operator domain state
  let operators = Map.empty<Common.OperatorId, OperatorTypes.Operator>();
  let operatorState = { var nextOperatorId : Nat = 0 };

  // Contact / newsletter state
  let contacts = Map.empty<Common.ContactFormId, ContactTypes.ContactForm>();
  let contactState = { var nextContactId : Nat = 0 };
  let subscribers = List.empty<ContactTypes.NewsletterSubscriber>();

  // Quote domain state
  let quotes = Map.empty<Common.QuoteId, QuoteTypes.Quote>();
  let quoteState = { var nextQuoteId : Nat = 0 };

  // Admin bootstrap functions
  public shared ({ caller }) func bootstrapAdmin() : async () {
    if (adminBootstrapState.bootstrapped) {
      return;
    };
    roles.add(caller, #admin);
    adminBootstrapState.bootstrapped := true;
  };

  public query func isAdminBootstrapped() : async Bool {
    adminBootstrapState.bootstrapped;
  };

  public shared ({ caller }) func resetAndClaimAdmin() : async () {
    for ((principal, role) in roles.entries()) {
      switch (role) {
        case (#admin) {
          roles.add(principal, #customer);
        };
        case _ {};
      };
    };
    roles.add(caller, #admin);
    adminBootstrapState.bootstrapped := true;
  };

  // Mixin composition
  include RolesApi(roles);
  include InquiryApi(inquiries, inquiryState, roles);
  include BlogApi(posts, blogState, roles);
  include EmptyLegsApi(deals, dealState, roles);
  include OperatorApi(operators, operatorState, roles);
  include ContactApi(contacts, contactState, subscribers, roles);
  include QuoteApi(quotes, quoteState, inquiries, roles);
};

