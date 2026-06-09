import Common "../types/common";
import InquiryTypes "../types/inquiry";
import Map "mo:core/Map";
import InquiryLib "../lib/inquiry";
import RolesLib "../lib/roles";
import Runtime "mo:core/Runtime";
import EmailClient "mo:caffeineai-email/emailClient";

mixin (
  inquiries : Map.Map<Common.InquiryId, InquiryTypes.Inquiry>,
  inquiryState : { var nextInquiryId : Nat },
  roles : Map.Map<Common.UserId, Common.Role>,
) {
  /// submitInquiry — public entry point for charter inquiry submission.
  /// `args.passengers` must be a Nat (unsigned integer). The Candid encoding
  /// maps this to a JS `bigint` on the frontend; the React InquiryForm must call
  /// `Number(passengers)` before building the args object, or pass it directly
  /// as `BigInt(passengerCount)` — never as a plain JS number string.
  /// Sends an admin-notification email to padambaral3400@gmail.com on success.
  public shared ({ caller }) func submitInquiry(args : InquiryTypes.CreateInquiryArgs) : async Common.InquiryId {
    let inquiryId = InquiryLib.submit(inquiries, inquiryState, caller, args);
    let returnDate = switch (args.returnDate) {
      case (?d) d;
      case null "N/A";
    };
    let whatsapp = switch (args.whatsapp) {
      case (?w) w;
      case null "N/A";
    };
    let budgetPreference = switch (args.budgetPreference) {
      case (?b) b;
      case null "N/A";
    };
    let htmlBody = "<h2>New Charter Inquiry — Sky Charter India</h2>" #
      "<table style='border-collapse:collapse;width:100%;font-family:Arial,sans-serif'>" #
      "<tr><td style='padding:8px;border:1px solid #ddd;background:#f5f5f5'><strong>Name</strong></td><td style='padding:8px;border:1px solid #ddd'>" # args.name # "</td></tr>" #
      "<tr><td style='padding:8px;border:1px solid #ddd;background:#f5f5f5'><strong>Email</strong></td><td style='padding:8px;border:1px solid #ddd'>" # args.email # "</td></tr>" #
      "<tr><td style='padding:8px;border:1px solid #ddd;background:#f5f5f5'><strong>Phone</strong></td><td style='padding:8px;border:1px solid #ddd'>" # args.phone # "</td></tr>" #
      "<tr><td style='padding:8px;border:1px solid #ddd;background:#f5f5f5'><strong>WhatsApp</strong></td><td style='padding:8px;border:1px solid #ddd'>" # whatsapp # "</td></tr>" #
      "<tr><td style='padding:8px;border:1px solid #ddd;background:#f5f5f5'><strong>From</strong></td><td style='padding:8px;border:1px solid #ddd'>" # args.from # "</td></tr>" #
      "<tr><td style='padding:8px;border:1px solid #ddd;background:#f5f5f5'><strong>To</strong></td><td style='padding:8px;border:1px solid #ddd'>" # args.to # "</td></tr>" #
      "<tr><td style='padding:8px;border:1px solid #ddd;background:#f5f5f5'><strong>Departure Date</strong></td><td style='padding:8px;border:1px solid #ddd'>" # args.departureDate # "</td></tr>" #
      "<tr><td style='padding:8px;border:1px solid #ddd;background:#f5f5f5'><strong>Return Date</strong></td><td style='padding:8px;border:1px solid #ddd'>" # returnDate # "</td></tr>" #
      "<tr><td style='padding:8px;border:1px solid #ddd;background:#f5f5f5'><strong>Passengers</strong></td><td style='padding:8px;border:1px solid #ddd'>" # debug_show(args.passengers) # "</td></tr>" #
      "<tr><td style='padding:8px;border:1px solid #ddd;background:#f5f5f5'><strong>Aircraft Type</strong></td><td style='padding:8px;border:1px solid #ddd'>" # args.aircraftType # "</td></tr>" #
      "<tr><td style='padding:8px;border:1px solid #ddd;background:#f5f5f5'><strong>Budget Preference</strong></td><td style='padding:8px;border:1px solid #ddd'>" # budgetPreference # "</td></tr>" #
      "</table>";
    try {
      ignore await EmailClient.sendServiceEmail(
        "noreply",
        ["padambaral3400@gmail.com"],
        "New Charter Inquiry — Sky Charter India",
        htmlBody,
      );
    } catch (_) {};
    inquiryId;
  };

  /// getInquiries — returns all inquiries. Restricted to admin and operator roles.
  public shared query ({ caller }) func getInquiries() : async [InquiryTypes.Inquiry] {
    if (not RolesLib.isAdmin(roles, caller) and not RolesLib.isOperator(roles, caller)) {
      Runtime.trap("Unauthorized");
    };
    InquiryLib.getAll(inquiries);
  };

  /// getMyInquiries — returns only the caller's own inquiries. No role restriction.
  public shared query ({ caller }) func getMyInquiries() : async [InquiryTypes.Inquiry] {
    InquiryLib.getMine(inquiries, caller);
  };

  /// updateInquiryStatus — allows admin or operator to advance an inquiry through its lifecycle.
  public shared ({ caller }) func updateInquiryStatus(id : Common.InquiryId, status : Common.InquiryStatus) : async Bool {
    if (not RolesLib.isAdmin(roles, caller) and not RolesLib.isOperator(roles, caller)) {
      Runtime.trap("Unauthorized");
    };
    InquiryLib.updateStatus(inquiries, id, status);
  };
};
