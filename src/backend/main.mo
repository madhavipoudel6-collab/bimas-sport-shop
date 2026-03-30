import Map "mo:core/Map";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Runtime "mo:core/Runtime";
import Migration "migration";

(with migration = Migration.run)

actor {
  type Product = {
    id : Nat;
    name : Text;
    category : Text;
    price : Nat;
    description : Text;
  };

  var nextProductId = 4;
  type Cart = {
    var items : [Nat];
  };

  let products = Map.fromIter<Nat, Product>(
    [
      (1, { id = 1; name = "Football Shoes"; category = "Shoes"; price = 150_000; description = "High performance football shoes with superior grip." }),
      (2, { id = 2; name = "Running Shoes"; category = "Shoes"; price = 120_000; description = "Lightweight running shoes for long distances" }),
      (3, { id = 3; name = "Tennis Racket"; category = "Equipment"; price = 200_000; description = "Professional tennis racket with enhanced control." }),
    ].values(),
  );

  let carts = Map.empty<Text, Cart>();

  public shared ({ caller }) func addProduct(name : Text, category : Text, price : Nat, description : Text) : async Nat {
    let id = nextProductId;
    nextProductId += 1;

    let product : Product = {
      id;
      name;
      category;
      price;
      description;
    };
    products.add(id, product);
    id;
  };

  public shared ({ caller }) func addToCart(sessionId : Text, productId : Nat) : async () {
    if (not products.containsKey(productId)) {
      Runtime.trap("Product with id " # productId.toText() # " not found");
    };

    switch (carts.get(sessionId)) {
      case (null) {
        let cart = { var items = [productId] };
        carts.add(sessionId, cart);
      };
      case (?cart) {
        cart.items := cart.items.concat([productId]);
      };
    };
  };

  public shared ({ caller }) func removeFromCart(sessionId : Text, productId : Nat) : async () {
    switch (carts.get(sessionId)) {
      case (null) { Runtime.trap("No cart exists for this session id") };
      case (?cart) {
        cart.items := cart.items.filter(func(id) { id != productId });
      };
    };
  };

  public shared ({ caller }) func clearCart(sessionId : Text) : async () {
    switch (carts.get(sessionId)) {
      case (null) { Runtime.trap("No cart exists for this session id") };
      case (?cart) {
        cart.items := [];
      };
    };
  };

  public shared ({ caller }) func getCart(sessionId : Text) : async [Product] {
    switch (carts.get(sessionId)) {
      case (null) { Runtime.trap("No cart exists for this session id") };
      case (?cart) {
        cart.items.map(
          func(id) {
            switch (products.get(id)) {
              case (null) {
                Runtime.trap("Product with id " # id.toText() # " not found");
              };
              case (?product) { product };
            };
          }
        );
      };
    };
  };

  public query ({ caller }) func getProducts() : async [Product] {
    products.toArray().map(
      func((_, product)) { product }
    );
  };

  public query ({ caller }) func getProductsByCategory(category : Text) : async [Product] {
    products.toArray().map(func((_, p)) { p }).filter(
      func(product) {
        Text.equal(product.category, category);
      }
    );
  };
};
