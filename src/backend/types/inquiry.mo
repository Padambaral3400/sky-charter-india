import Common "common";

module {
  public type Inquiry = {
    id : Common.InquiryId;
    customerId : Common.UserId;
    name : Text;
    email : Text;
    from : Text;
    to : Text;
    departureDate : Text;
    returnDate : ?Text;
    passengers : Nat;
    aircraftType : Text;
    budgetPreference : ?Text;
    phone : Text;
    whatsapp : ?Text;
    status : Common.InquiryStatus;
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
  };

  public type CreateInquiryArgs = {
    name : Text;
    email : Text;
    from : Text;
    to : Text;
    departureDate : Text;
    returnDate : ?Text;
    passengers : Nat;
    aircraftType : Text;
    budgetPreference : ?Text;
    phone : Text;
    whatsapp : ?Text;
  };
};
