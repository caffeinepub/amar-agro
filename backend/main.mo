import Map "mo:core/Map";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";
import Nat "mo:core/Nat";

actor {
  // Agricultural Product Type
  type ProductId = Nat;

  type Product = {
    id : ProductId;
    name : Text;
    category : Text;
    description : Text;
    price : Float;
    unit : Text; // e.g., "kg", "liter"
    stockQuantity : Nat;
    imageFilename : Text;
  };

  var nextProductId = 1;

  module Product {
    public func compare(p1 : Product, p2 : Product) : Order.Order {
      Nat.compare(p1.id, p2.id);
    };
  };

  let products = Map.empty<ProductId, Product>();

  // Product API

  public shared ({ caller }) func addProduct(
    name : Text,
    category : Text,
    description : Text,
    price : Float,
    unit : Text,
    stockQuantity : Nat,
    imageFilename : Text,
  ) : async ProductId {
    let product : Product = {
      id = nextProductId;
      name;
      category;
      description;
      price;
      unit;
      stockQuantity;
      imageFilename;
    };
    products.add(nextProductId, product); // Use new id for key
    let assignedId = nextProductId; // Store current id to return
    nextProductId := nextProductId + 1; // Increment for next use
    assignedId;
  };

  public shared ({ caller }) func editProduct(
    id : ProductId,
    name : Text,
    category : Text,
    description : Text,
    price : Float,
    unit : Text,
    stockQuantity : Nat,
    imageFilename : Text,
  ) : async () {
    switch (products.get(id)) {
      case (null) {
        Runtime.trap("Product not found");
      };
      case (?_) {
        let updatedProduct : Product = {
          id;
          name;
          category;
          description;
          price;
          unit;
          stockQuantity;
          imageFilename;
        };
        products.add(id, updatedProduct);
      };
    };
  };

  public shared ({ caller }) func removeProduct(id : ProductId) : async () {
    if (not products.containsKey(id)) {
      Runtime.trap("Product not found");
    };
    products.remove(id);
  };

  public query ({ caller }) func getProduct(id : ProductId) : async Product {
    switch (products.get(id)) {
      case (null) {
        Runtime.trap("Product not found");
      };
      case (?product) {
        product;
      };
    };
  };

  public query ({ caller }) func getAllProducts() : async [Product] {
    products.values().toArray().sort();
  };

  public query ({ caller }) func getProductsByCategory(category : Text) : async [Product] {
    products.values().toArray().filter(
      func(product) {
        Text.equal(product.category, category);
      }
    );
  };

  public query ({ caller }) func getLowStockProducts(threshold : Nat) : async [Product] {
    products.values().toArray().filter(
      func(product) {
        product.stockQuantity <= threshold;
      }
    );
  };
};
