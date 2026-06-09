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
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";





actor {
  // Shared role store: maps Principal → Role
  let roles = Map.empty<Common.UserId, Common.Role>();

  // Bootstrap admin lock — true after the designated admin has claimed their seat
  let adminBootstrapState = { var bootstrapped : Bool = false };

  // Audit log for admin-claim attempts (principal text → timestamp)
  let adminAuditLog = List.empty<(Text, Common.Timestamp)>();

  // ─── Domain state ────────────────────────────────────────────────────────────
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

  // ─── Admin bootstrap & security ────────────────────────────────────────────

  /// bootstrapAdmin — one-shot admin claim.
  /// The very first caller becomes admin permanently.
  /// Subsequent calls are no-ops (bootstrap flag is already set).
  /// Security: once bootstrapped, no one — not even another admin — can
  /// replace the admin via this path; use setUserRole for role management.
  public shared ({ caller }) func bootstrapAdmin() : async () {
    // Record every attempt for audit purposes
    adminAuditLog.add((caller.toText(), Time.now()));
    if (adminBootstrapState.bootstrapped) {
      // Already bootstrapped — silently ignore
      return;
    };
    roles.add(caller, #admin);
    adminBootstrapState.bootstrapped := true;
  };

  /// isAdminBootstrapped — lightweight query used by the frontend
  /// to decide whether to show the "Claim Admin Access" button.
  public query func isAdminBootstrapped() : async Bool {
    adminBootstrapState.bootstrapped;
  };

  /// resetAndClaimAdmin — allows the current admin to reclaim admin access,
  /// for example after an accidental lock-out.
  /// Security hardening:
  ///   • If no admin exists yet (bootstrapped = false), behaves like bootstrapAdmin.
  ///   • If an admin already exists, ONLY the existing admin may call this.
  ///   • Any other caller receives a trap — the attempt is still audit-logged.
  public shared ({ caller }) func resetAndClaimAdmin() : async () {
    // Audit-log every attempt before any authorization check
    adminAuditLog.add((caller.toText(), Time.now()));

    if (adminBootstrapState.bootstrapped) {
      // An admin already exists — only allow the current admin to call this
      let isCurrentAdmin = switch (roles.get(caller)) {
        case (? #admin) true;
        case _ false;
      };
      if (not isCurrentAdmin) {
        Runtime.trap("Unauthorized: only the current admin may invoke resetAndClaimAdmin");
      };
    };

    // Demote every existing admin to customer, then promote caller
    for ((principal, role) in roles.entries()) {
      switch (role) {
        case (#admin) { roles.add(principal, #customer) };
        case _ {};
      };
    };
    roles.add(caller, #admin);
    adminBootstrapState.bootstrapped := true;
  };

  /// getAdminAuditLog — returns recent admin-claim attempts.
  /// Visible only to the current admin.
  public shared query ({ caller }) func getAdminAuditLog() : async [(Text, Common.Timestamp)] {
    let isCurrentAdmin = switch (roles.get(caller)) {
      case (? #admin) true;
      case _ false;
    };
    if (not isCurrentAdmin) {
      Runtime.trap("Unauthorized: admin only");
    };
    adminAuditLog.toArray();
  };

  // ─── Mixin composition ──────────────────────────────────────────────────────
  include RolesApi(roles);
  include InquiryApi(inquiries, inquiryState, roles);
  include BlogApi(posts, blogState, roles);
  include EmptyLegsApi(deals, dealState, roles);
  include OperatorApi(operators, operatorState, roles);
  include ContactApi(contacts, contactState, subscribers, roles);
  include QuoteApi(quotes, quoteState, inquiries, roles);
};

