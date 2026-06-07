import Common "../types/common";
import Map "mo:core/Map";

module {
  public func getRole(
    roles : Map.Map<Common.UserId, Common.Role>,
    caller : Common.UserId,
  ) : Common.Role {
    switch (roles.get(caller)) {
      case (?role) role;
      case null #customer;
    };
  };

  public func setRole(
    roles : Map.Map<Common.UserId, Common.Role>,
    target : Common.UserId,
    role : Common.Role,
  ) : () {
    roles.add(target, role);
  };

  public func isAdmin(
    roles : Map.Map<Common.UserId, Common.Role>,
    caller : Common.UserId,
  ) : Bool {
    switch (roles.get(caller)) {
      case (? #admin) true;
      case _ false;
    };
  };

  public func isOperator(
    roles : Map.Map<Common.UserId, Common.Role>,
    caller : Common.UserId,
  ) : Bool {
    switch (roles.get(caller)) {
      case (? #operator) true;
      case _ false;
    };
  };
};
