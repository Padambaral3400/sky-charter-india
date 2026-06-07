import Common "common";

module {
  public type ContactForm = {
    id : Common.ContactFormId;
    name : Text;
    email : Text;
    phone : Text;
    message : Text;
    createdAt : Common.Timestamp;
  };

  public type ContactFormArgs = {
    name : Text;
    email : Text;
    phone : Text;
    message : Text;
  };

  public type NewsletterSubscriber = {
    email : Text;
    subscribedAt : Common.Timestamp;
  };
};
