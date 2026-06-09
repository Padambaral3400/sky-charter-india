import Common "../types/common";
import QuoteTypes "../types/quote";
import InquiryTypes "../types/inquiry";
import Map "mo:core/Map";
import QuoteLib "../lib/quote";
import RolesLib "../lib/roles";
import Runtime "mo:core/Runtime";

mixin (
  quotes : Map.Map<Common.QuoteId, QuoteTypes.Quote>,
  quoteState : { var nextQuoteId : Nat },
  inquiries : Map.Map<Common.InquiryId, InquiryTypes.Inquiry>,
  roles : Map.Map<Common.UserId, Common.Role>,
) {
  /// createQuote — allows admin or operator to create a quote for an inquiry.
  /// `args.validUntil` is a date string (e.g. "2026-08-01").
  /// The linked inquiry's status should be updated to #quoted after this call.
  public shared ({ caller }) func createQuote(args : QuoteTypes.CreateQuoteArgs) : async Common.QuoteId {
    if (not RolesLib.isAdmin(roles, caller) and not RolesLib.isOperator(roles, caller)) {
      Runtime.trap("Unauthorized");
    };
    QuoteLib.create(quotes, quoteState, args);
  };

  /// getQuotesForInquiry — returns all quotes for an inquiry. Admin/operator only.
  public shared query ({ caller }) func getQuotesForInquiry(inquiryId : Common.InquiryId) : async [QuoteTypes.Quote] {
    if (not RolesLib.isAdmin(roles, caller) and not RolesLib.isOperator(roles, caller)) {
      Runtime.trap("Unauthorized");
    };
    QuoteLib.getForInquiry(quotes, inquiryId);
  };

  /// getMyQuotes — returns quotes for the given inquiry only when the caller owns it.
  /// Customers use this to download their quotation after an operator has responded.
  public shared query ({ caller }) func getMyQuotes(inquiryId : Common.InquiryId) : async [QuoteTypes.Quote] {
    QuoteLib.getMineByInquiry(quotes, inquiryId, caller, inquiries);
  };
};
