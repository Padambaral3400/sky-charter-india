import Common "../types/common";
import InquiryTypes "../types/inquiry";
import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";

module {
  public func submit(
    inquiries : Map.Map<Common.InquiryId, InquiryTypes.Inquiry>,
    state : { var nextInquiryId : Nat },
    caller : Common.UserId,
    args : InquiryTypes.CreateInquiryArgs,
  ) : Common.InquiryId {
    let id = state.nextInquiryId;
    state.nextInquiryId += 1;
    let now = Time.now();
    inquiries.add(id, {
      id;
      customerId = caller;
      name = args.name;
      email = args.email;
      from = args.from;
      to = args.to;
      departureDate = args.departureDate;
      returnDate = args.returnDate;
      passengers = args.passengers;
      aircraftType = args.aircraftType;
      budgetPreference = args.budgetPreference;
      phone = args.phone;
      whatsapp = args.whatsapp;
      status = #pending;
      createdAt = now;
      updatedAt = now;
    });
    id;
  };

  public func getAll(
    inquiries : Map.Map<Common.InquiryId, InquiryTypes.Inquiry>,
  ) : [InquiryTypes.Inquiry] {
    let result = List.empty<InquiryTypes.Inquiry>();
    for ((_, inq) in inquiries.entries()) {
      result.add(inq);
    };
    result.toArray();
  };

  public func getMine(
    inquiries : Map.Map<Common.InquiryId, InquiryTypes.Inquiry>,
    caller : Common.UserId,
  ) : [InquiryTypes.Inquiry] {
    let result = List.empty<InquiryTypes.Inquiry>();
    for ((_, inq) in inquiries.entries()) {
      if (inq.customerId == caller) { result.add(inq) };
    };
    result.toArray();
  };

  public func updateStatus(
    inquiries : Map.Map<Common.InquiryId, InquiryTypes.Inquiry>,
    id : Common.InquiryId,
    status : Common.InquiryStatus,
  ) : Bool {
    switch (inquiries.get(id)) {
      case null false;
      case (?inq) {
        inquiries.add(id, { inq with status; updatedAt = Time.now() });
        true;
      };
    };
  };
};
