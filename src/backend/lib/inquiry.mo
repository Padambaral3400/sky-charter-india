import Common "../types/common";
import InquiryTypes "../types/inquiry";
import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";

module {
  /// submit — creates a new Inquiry record and stores it.
  /// `passengers` is stored as Nat — the frontend must send an integer (no bigint coercion needed).
  /// Returns the assigned InquiryId (monotonically increasing Nat).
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

  /// getAll — returns every inquiry. Callers must verify admin/operator role before calling.
  public func getAll(
    inquiries : Map.Map<Common.InquiryId, InquiryTypes.Inquiry>,
  ) : [InquiryTypes.Inquiry] {
    let result = List.empty<InquiryTypes.Inquiry>();
    for ((_, inq) in inquiries.entries()) {
      result.add(inq);
    };
    result.toArray();
  };

  /// getMine — returns only the inquiries whose customerId matches `caller`.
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

  /// updateStatus — transitions an inquiry to a new InquiryStatus.
  /// Returns false when the inquiry id does not exist.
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
