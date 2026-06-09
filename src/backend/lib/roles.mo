import Common "../types/common";
import Map "mo:core/Map";

module {
  /// getRole — returns the Role for `caller`.
  /// Defaults to #customer when no explicit role has been assigned,
  /// so unauthenticated or unknown callers always get the least-privileged role.
  public func getRole(
    roles : Map.Map<Common.UserId, Common.Role>,
    caller : Common.UserId,
  ) : Common.Role {
    switch (roles.get(caller)) {
      case (?role) role;
      case null #customer;
    };
  };

  /// setRole — unconditionally writes `role` for `target`.
  /// Authorization must be enforced by the caller (e.g. mixins/roles-api.mo).
  public func setRole(
    roles : Map.Map<Common.UserId, Common.Role>,
    target : Common.UserId,
    role : Common.Role,
  ) : () {
    roles.add(target, role);
  };

  /// isAdmin — returns true iff `caller` holds the #admin role.
  public func isAdmin(
    roles : Map.Map<Common.UserId, Common.Role>,
    caller : Common.UserId,
  ) : Bool {
    switch (roles.get(caller)) {
      case (? #admin) true;
      case _ false;
    };
  };

  /// isOperator — returns true iff `caller` holds the #operator role.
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
