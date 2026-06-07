import Common "../types/common";
import Map "mo:core/Map";
import RolesLib "../lib/roles";
import Runtime "mo:core/Runtime";

mixin (
  roles : Map.Map<Common.UserId, Common.Role>,
) {
  public shared query ({ caller }) func getMyRole() : async Common.Role {
    RolesLib.getRole(roles, caller);
  };

  public shared ({ caller }) func setUserRole(target : Common.UserId, role : Common.Role) : async () {
    if (not RolesLib.isAdmin(roles, caller)) {
      Runtime.trap("Unauthorized: admin only");
    };
    switch (role) {
      case (#admin) {
        Runtime.trap("Admin role can only be set via bootstrapAdmin");
      };
      case _ {};
    };
    RolesLib.setRole(roles, target, role);
  };
};
