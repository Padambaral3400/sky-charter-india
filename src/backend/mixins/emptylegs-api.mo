import Common "../types/common";
import EmptyLegTypes "../types/emptylegs";
import Map "mo:core/Map";
import EmptyLegsLib "../lib/emptylegs";
import RolesLib "../lib/roles";
import Runtime "mo:core/Runtime";

mixin (
  deals : Map.Map<Common.EmptyLegDealId, EmptyLegTypes.EmptyLegDeal>,
  dealState : { var nextDealId : Nat },
  roles : Map.Map<Common.UserId, Common.Role>,
) {
  public shared ({ caller }) func createEmptyLegDeal(args : EmptyLegTypes.CreateEmptyLegDealArgs) : async Common.EmptyLegDealId {
    if (not RolesLib.isAdmin(roles, caller)) {
      Runtime.trap("Unauthorized: admin only");
    };
    EmptyLegsLib.create(deals, dealState, args);
  };

  public query func getEmptyLegDeals() : async [EmptyLegTypes.EmptyLegDeal] {
    EmptyLegsLib.getAll(deals);
  };

  public shared ({ caller }) func updateEmptyLegDeal(id : Common.EmptyLegDealId, args : EmptyLegTypes.UpdateEmptyLegDealArgs) : async Bool {
    if (not RolesLib.isAdmin(roles, caller)) {
      Runtime.trap("Unauthorized: admin only");
    };
    EmptyLegsLib.update(deals, id, args);
  };

  public shared ({ caller }) func deleteEmptyLegDeal(id : Common.EmptyLegDealId) : async Bool {
    if (not RolesLib.isAdmin(roles, caller)) {
      Runtime.trap("Unauthorized: admin only");
    };
    EmptyLegsLib.delete(deals, id);
  };
};
