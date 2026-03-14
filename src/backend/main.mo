import Map "mo:core/Map";
import List "mo:core/List";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Nat32 "mo:core/Nat32";

actor {
  public type Perfume = {
    id : Nat;
    name : Text;
    tagline : Text;
    description : Text;
    priceCents : Nat;
    topNotes : [Text];
    heartNotes : [Text];
    baseNotes : [Text];
    volumeMilliLiters : Nat;
    imageFileName : Text;
  };

  public type CartItem = {
    perfumeId : Nat;
    quantity : Nat;
  };

  public type Cart = {
    sessionId : Text;
    items : [CartItem];
  };

  let perfumeCatalog = Map.empty<Nat, Perfume>();
  let carts = Map.empty<Text, List.List<CartItem>>();
  var nextPerfumeId = 1;

  public shared ({ caller }) func addPerfume(name : Text, tagline : Text, description : Text, priceCents : Nat, topNotes : [Text], heartNotes : [Text], baseNotes : [Text], volumeMilliLiters : Nat, imageFileName : Text) : async Nat {
    let perfume : Perfume = {
      id = nextPerfumeId;
      name;
      tagline;
      description;
      priceCents;
      topNotes;
      heartNotes;
      baseNotes;
      volumeMilliLiters;
      imageFileName;
    };
    perfumeCatalog.add(nextPerfumeId, perfume);
    nextPerfumeId += 1;
    nextPerfumeId - 1;
  };

  public query ({ caller }) func getAllPerfumes() : async [Perfume] {
    perfumeCatalog.values().toArray();
  };

  public query ({ caller }) func getPerfume(id : Nat) : async Perfume {
    switch (perfumeCatalog.get(id)) {
      case (?perfume) { perfume };
      case (null) { Runtime.trap("Perfume not found") };
    };
  };

  public shared ({ caller }) func addToCart(sessionId : Text, perfumeId : Nat, quantity : Nat) : async () {
    if (not perfumeCatalog.containsKey(perfumeId)) {
      Runtime.trap("Invalid perfume id");
    };

    switch (carts.get(sessionId)) {
      case (null) {
        let items = List.empty<CartItem>();
        items.add({ perfumeId; quantity });
        carts.add(sessionId, items);
      };
      case (?items) {
        let existingCartItem = items.values().find(func(item) { item.perfumeId == perfumeId });

        switch (existingCartItem) {
          case (null) {
            // If item does not exist, add it to the list
            items.add({ perfumeId; quantity });
          };
          case (?_) {
            Runtime.trap("Perfume already in cart");
          };
        };
      };
    };
  };

  public shared ({ caller }) func removeFromCart(sessionId : Text, perfumeId : Nat) : async () {
    switch (carts.get(sessionId)) {
      case (null) { Runtime.trap("Cart not found") };
      case (?items) {
        let filtered = items.filter(func(item) { item.perfumeId != perfumeId });
        carts.add(sessionId, filtered);
      };
    };
  };

  public query ({ caller }) func getCart(sessionId : Text) : async Cart {
    switch (carts.get(sessionId)) {
      case (null) { { sessionId; items = [] } };
      case (?items) {
        { sessionId; items = items.toArray() };
      };
    };
  };

  public shared ({ caller }) func clearCart(sessionId : Text) : async () {
    carts.remove(sessionId);
  };

  public shared ({ caller }) func updateCartItemQuantity(sessionId : Text, perfumeId : Nat, newQuantity : Nat) : async () {
    switch (carts.get(sessionId)) {
      case (null) { Runtime.trap("Cart not found") };
      case (?items) {
        let updatedList = List.empty<CartItem>();

        items.values().forEach(
          func(item) {
            if (item.perfumeId == perfumeId) {
              updatedList.add({ perfumeId = item.perfumeId; quantity = newQuantity });
            } else {
              updatedList.add(item);
            };
          }
        );

        if (updatedList.isEmpty()) {
          Runtime.trap("Item with perfumeId " # perfumeId.toText() # " not found in cart");
        };

        carts.add(sessionId, updatedList);
      };
    };
  };
};
