import Common "../types/common";
import OperatorTypes "../types/operator";
import Map "mo:core/Map";
import Time "mo:core/Time";
import List "mo:core/List";

module {
  public func register(
    operators : Map.Map<Common.OperatorId, OperatorTypes.Operator>,
    state : { var nextOperatorId : Nat },
    caller : Common.UserId,
    args : OperatorTypes.RegisterOperatorArgs,
  ) : Common.OperatorId {
    let id = state.nextOperatorId;
    state.nextOperatorId += 1;
    let now = Time.now();
    operators.add(id, {
      id;
      principalId = caller;
      companyName = args.companyName;
      contactPerson = args.contactPerson;
      phone = args.phone;
      email = args.email;
      fleetDescription = args.fleetDescription;
      licenseRef = args.licenseRef;
      status = #pending;
      createdAt = now;
      updatedAt = now;
    });
    id;
  };

  public func getAll(
    operators : Map.Map<Common.OperatorId, OperatorTypes.Operator>,
  ) : [OperatorTypes.Operator] {
    let result = List.empty<OperatorTypes.Operator>();
    for ((_, op) in operators.entries()) {
      result.add(op);
    };
    result.toArray();
  };

  public func getMyProfile(
    operators : Map.Map<Common.OperatorId, OperatorTypes.Operator>,
    caller : Common.UserId,
  ) : ?OperatorTypes.Operator {
    var found : ?OperatorTypes.Operator = null;
    for ((_, op) in operators.entries()) {
      if (op.principalId == caller) { found := ?op };
    };
    found;
  };

  public func updateStatus(
    operators : Map.Map<Common.OperatorId, OperatorTypes.Operator>,
    id : Common.OperatorId,
    status : Common.OperatorStatus,
  ) : Bool {
    switch (operators.get(id)) {
      case null false;
      case (?op) {
        operators.add(id, { op with status; updatedAt = Time.now() });
        true;
      };
    };
  };

  public func updateProfile(
    operators : Map.Map<Common.OperatorId, OperatorTypes.Operator>,
    caller : Common.UserId,
    args : OperatorTypes.UpdateOperatorProfileArgs,
  ) : Bool {
    var updated = false;
    for ((id, op) in operators.entries()) {
      if (op.principalId == caller) {
        operators.add(id, {
          op with
          companyName = switch (args.companyName) { case (?v) v; case null op.companyName };
          contactPerson = switch (args.contactPerson) { case (?v) v; case null op.contactPerson };
          phone = switch (args.phone) { case (?v) v; case null op.phone };
          email = switch (args.email) { case (?v) v; case null op.email };
          fleetDescription = switch (args.fleetDescription) { case (?v) v; case null op.fleetDescription };
          licenseRef = switch (args.licenseRef) { case (?v) v; case null op.licenseRef };
          updatedAt = Time.now();
        });
        updated := true;
      };
    };
    updated;
  };
};
