import Common "common";

module {
  public type EmptyLegDeal = {
    id : Common.EmptyLegDealId;
    route : Text;
    aircraftCategory : Text;
    departureWindow : Text;
    availabilityStatus : Common.AvailabilityStatus;
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
  };

  public type CreateEmptyLegDealArgs = {
    route : Text;
    aircraftCategory : Text;
    departureWindow : Text;
    availabilityStatus : Common.AvailabilityStatus;
  };

  public type UpdateEmptyLegDealArgs = {
    route : ?Text;
    aircraftCategory : ?Text;
    departureWindow : ?Text;
    availabilityStatus : ?Common.AvailabilityStatus;
  };
};
