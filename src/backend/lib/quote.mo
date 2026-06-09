import Common "../types/common";
import QuoteTypes "../types/quote";
import Map "mo:core/Map";
import Time "mo:core/Time";
import List "mo:core/List";
import InquiryTypes "../types/inquiry";

module {
  /// create — stores a new Quote linked to an inquiry and operator.
  /// `validUntil` is a human-readable date string (e.g. "2026-07-01").
  /// Returns the assigned QuoteId.
  public func create(
    quotes : Map.Map<Common.QuoteId, QuoteTypes.Quote>,
    state : { var nextQuoteId : Nat },
    args : QuoteTypes.CreateQuoteArgs,
  ) : Common.QuoteId {
    let id = state.nextQuoteId;
    state.nextQuoteId += 1;
    quotes.add(id, {
      id;
      inquiryId = args.inquiryId;
      operatorId = args.operatorId;
      aircraftType = args.aircraftType;
      notes = args.notes;
      validUntil = args.validUntil;
      createdAt = Time.now();
    });
    id;
  };

  /// getForInquiry — returns all quotes linked to a specific inquiry.
  /// Authorization must be enforced by the mixin before calling.
  public func getForInquiry(
    quotes : Map.Map<Common.QuoteId, QuoteTypes.Quote>,
    inquiryId : Common.InquiryId,
  ) : [QuoteTypes.Quote] {
    let result = List.empty<QuoteTypes.Quote>();
    for ((_, q) in quotes.entries()) {
      if (q.inquiryId == inquiryId) { result.add(q) };
    };
    result.toArray();
  };

  /// getMineByInquiry — returns quotes for an inquiry only when `caller` owns it.
  /// Prevents a customer from reading another customer's quotes by guessing an inquiryId.
  public func getMineByInquiry(
    quotes : Map.Map<Common.QuoteId, QuoteTypes.Quote>,
    inquiryId : Common.InquiryId,
    caller : Common.UserId,
    inquiries : Map.Map<Common.InquiryId, InquiryTypes.Inquiry>,
  ) : [QuoteTypes.Quote] {
    // Only return quotes if the caller owns the inquiry
    switch (inquiries.get(inquiryId)) {
      case null [];
      case (?inq) {
        if (inq.customerId != caller) return [];
        let result = List.empty<QuoteTypes.Quote>();
        for ((_, q) in quotes.entries()) {
          if (q.inquiryId == inquiryId) { result.add(q) };
        };
        result.toArray();
      };
    };
  };
};
