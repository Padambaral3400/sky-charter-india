import Common "../types/common";
import EmptyLegTypes "../types/emptylegs";
import Map "mo:core/Map";
import Time "mo:core/Time";
import List "mo:core/List";

module {
  public func create(
    deals : Map.Map<Common.EmptyLegDealId, EmptyLegTypes.EmptyLegDeal>,
    state : { var nextDealId : Nat },
    args : EmptyLegTypes.CreateEmptyLegDealArgs,
  ) : Common.EmptyLegDealId {
    let id = state.nextDealId;
    state.nextDealId += 1;
    let now = Time.now();
    deals.add(id, {
      id;
      route = args.route;
      aircraftCategory = args.aircraftCategory;
      departureWindow = args.departureWindow;
      availabilityStatus = args.availabilityStatus;
      createdAt = now;
      updatedAt = now;
    });
    id;
  };

  public func getAll(
    deals : Map.Map<Common.EmptyLegDealId, EmptyLegTypes.EmptyLegDeal>,
  ) : [EmptyLegTypes.EmptyLegDeal] {
    let result = List.empty<EmptyLegTypes.EmptyLegDeal>();
    for ((_, deal) in deals.entries()) {
      result.add(deal);
    };
    result.toArray();
  };

  public func update(
    deals : Map.Map<Common.EmptyLegDealId, EmptyLegTypes.EmptyLegDeal>,
    id : Common.EmptyLegDealId,
    args : EmptyLegTypes.UpdateEmptyLegDealArgs,
  ) : Bool {
    switch (deals.get(id)) {
      case null false;
      case (?deal) {
        let updated = {
          deal with
          route = switch (args.route) { case (?r) r; case null deal.route };
          aircraftCategory = switch (args.aircraftCategory) { case (?a) a; case null deal.aircraftCategory };
          departureWindow = switch (args.departureWindow) { case (?d) d; case null deal.departureWindow };
          availabilityStatus = switch (args.availabilityStatus) { case (?s) s; case null deal.availabilityStatus };
          updatedAt = Time.now();
        };
        deals.add(id, updated);
        true;
      };
    };
  };

  public func delete(
    deals : Map.Map<Common.EmptyLegDealId, EmptyLegTypes.EmptyLegDeal>,
    id : Common.EmptyLegDealId,
  ) : Bool {
    switch (deals.get(id)) {
      case null false;
      case _ { deals.remove(id); true };
    };
  };
};
