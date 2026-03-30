import Map "mo:core/Map";
import Nat "mo:core/Nat";

module {
  type Product = {
    id : Nat;
    name : Text;
    category : Text;
    price : Nat;
    description : Text;
  };

  type Cart = {
    var items : [Nat];
  };

  type Actor = {
    products : Map.Map<Nat, Product>;
    carts : Map.Map<Text, Cart>;
    nextProductId : Nat;
  };

  public func run(_old : {}) : Actor {
    {
      products = Map.empty<Nat, Product>();
      carts = Map.empty<Text, Cart>();
      nextProductId = 1;
    };
  };
};
