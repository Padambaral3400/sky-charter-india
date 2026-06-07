import Common "../types/common";
import OperatorTypes "../types/operator";
import Map "mo:core/Map";
import OperatorLib "../lib/operator";
import RolesLib "../lib/roles";
import Runtime "mo:core/Runtime";

mixin (
  operators : Map.Map<Common.OperatorId, OperatorTypes.Operator>,
  operatorState : { var nextOperatorId : Nat },
  roles : Map.Map<Common.UserId, Common.Role>,
) {
  public shared ({ caller }) func registerOperator(args : OperatorTypes.RegisterOperatorArgs) : async Common.OperatorId {
    OperatorLib.register(operators, operatorState, caller, args);
  };

  public shared query ({ caller }) func getOperators() : async [OperatorTypes.Operator] {
    if (not RolesLib.isAdmin(roles, caller)) {
      Runtime.trap("Unauthorized: admin only");
    };
    OperatorLib.getAll(operators);
  };

  public shared query ({ caller }) func getMyOperatorProfile() : async ?OperatorTypes.Operator {
    OperatorLib.getMyProfile(operators, caller);
  };

  public shared ({ caller }) func updateOperatorStatus(id : Common.OperatorId, status : Common.OperatorStatus) : async Bool {
    if (not RolesLib.isAdmin(roles, caller)) {
      Runtime.trap("Unauthorized: admin only");
    };
    OperatorLib.updateStatus(operators, id, status);
  };

  public shared ({ caller }) func updateOperatorProfile(args : OperatorTypes.UpdateOperatorProfileArgs) : async Bool {
    if (not RolesLib.isOperator(roles, caller)) {
      Runtime.trap("Unauthorized: operator only");
    };
    OperatorLib.updateProfile(operators, caller, args);
  };
};
