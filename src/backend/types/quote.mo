import Common "common";

module {
  public type Quote = {
    id : Common.QuoteId;
    inquiryId : Common.InquiryId;
    operatorId : Common.OperatorId;
    aircraftType : Text;
    notes : ?Text;
    validUntil : Text;
    createdAt : Common.Timestamp;
  };

  public type CreateQuoteArgs = {
    inquiryId : Common.InquiryId;
    operatorId : Common.OperatorId;
    aircraftType : Text;
    notes : ?Text;
    validUntil : Text;
  };
};
