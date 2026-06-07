import Common "../types/common";
import ContactTypes "../types/contact";
import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";

module {
  public func submitContact(
    contacts : Map.Map<Common.ContactFormId, ContactTypes.ContactForm>,
    state : { var nextContactId : Nat },
    args : ContactTypes.ContactFormArgs,
  ) : Common.ContactFormId {
    let id = state.nextContactId;
    state.nextContactId += 1;
    contacts.add(id, {
      id;
      name = args.name;
      email = args.email;
      phone = args.phone;
      message = args.message;
      createdAt = Time.now();
    });
    id;
  };

  public func getAllContacts(
    contacts : Map.Map<Common.ContactFormId, ContactTypes.ContactForm>,
  ) : [ContactTypes.ContactForm] {
    let result = List.empty<ContactTypes.ContactForm>();
    for ((_, form) in contacts.entries()) {
      result.add(form);
    };
    result.toArray();
  };

  public func subscribeNewsletter(
    subscribers : List.List<ContactTypes.NewsletterSubscriber>,
    email : Text,
  ) : () {
    let alreadySubscribed = switch (subscribers.find(func(s : ContactTypes.NewsletterSubscriber) : Bool { s.email == email })) {
      case (?_) true;
      case null false;
    };
    if (not alreadySubscribed) {
      subscribers.add({ email; subscribedAt = Time.now() });
    };
  };

  public func getSubscribers(
    subscribers : List.List<ContactTypes.NewsletterSubscriber>,
  ) : [ContactTypes.NewsletterSubscriber] {
    subscribers.toArray();
  };
};
