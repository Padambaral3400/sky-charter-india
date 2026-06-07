import Common "../types/common";
import ContactTypes "../types/contact";
import Map "mo:core/Map";
import List "mo:core/List";
import ContactLib "../lib/contact";
import RolesLib "../lib/roles";
import Runtime "mo:core/Runtime";

mixin (
  contacts : Map.Map<Common.ContactFormId, ContactTypes.ContactForm>,
  contactState : { var nextContactId : Nat },
  subscribers : List.List<ContactTypes.NewsletterSubscriber>,
  roles : Map.Map<Common.UserId, Common.Role>,
) {
  public shared (_) func submitContactForm(args : ContactTypes.ContactFormArgs) : async Common.ContactFormId {
    ContactLib.submitContact(contacts, contactState, args);
  };

  public shared query ({ caller }) func getContactForms() : async [ContactTypes.ContactForm] {
    if (not RolesLib.isAdmin(roles, caller)) {
      Runtime.trap("Unauthorized: admin only");
    };
    ContactLib.getAllContacts(contacts);
  };

  public shared (_) func subscribeNewsletter(email : Text) : async () {
    ContactLib.subscribeNewsletter(subscribers, email);
  };

  public shared query ({ caller }) func getNewsletterSubscribers() : async [ContactTypes.NewsletterSubscriber] {
    if (not RolesLib.isAdmin(roles, caller)) {
      Runtime.trap("Unauthorized: admin only");
    };
    ContactLib.getSubscribers(subscribers);
  };
};
