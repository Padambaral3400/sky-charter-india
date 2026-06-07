import Common "common";

module {
  public type Operator = {
    id : Common.OperatorId;
    principalId : Common.UserId;
    companyName : Text;
    contactPerson : Text;
    phone : Text;
    email : Text;
    fleetDescription : Text;
    licenseRef : Text;
    status : Common.OperatorStatus;
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
  };

  public type RegisterOperatorArgs = {
    companyName : Text;
    contactPerson : Text;
    phone : Text;
    email : Text;
    fleetDescription : Text;
    licenseRef : Text;
  };

  public type UpdateOperatorProfileArgs = {
    companyName : ?Text;
    contactPerson : ?Text;
    phone : ?Text;
    email : ?Text;
    fleetDescription : ?Text;
    licenseRef : ?Text;
  };
};
