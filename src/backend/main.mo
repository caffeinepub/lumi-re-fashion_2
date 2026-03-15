import Map "mo:core/Map";
import Array "mo:core/Array";
import Int "mo:core/Int";
import Order "mo:core/Order";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";
import Time "mo:core/Time";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  module Category {
    public type Category = {
      #dresses;
      #tops;
      #hoodies;
      #streetwear;
      #casual;
    };

    public func toText(category : Category) : Text {
      switch (category) {
        case (#dresses) { "dresses" };
        case (#tops) { "tops" };
        case (#hoodies) { "hoodies" };
        case (#streetwear) { "streetwear" };
        case (#casual) { "casual" };
      };
    };
  };

  module Product {
    public type Product = {
      id : Nat;
      name : Text;
      price : Nat; // Price in cents
      category : Category.Category;
      description : Text;
      imageUrl : Text;
      isNew : Bool;
      isBestSeller : Bool;
      isFeatured : Bool;
    };
  };

  module Review {
    public type Review = {
      id : Nat;
      name : Text;
      rating : Nat;
      comment : Text;
      productCategory : Category.Category;
    };

    public func compare(review1 : Review, review2 : Review) : Order.Order {
      Nat.compare(review1.id, review2.id);
    };
  };

  module Cart {
    public type Item = {
      productId : Nat;
      quantity : Nat;
      price : Nat;
    };

    public type Cart = {
      items : [Item];
      totalAmount : Nat;
      totalCount : Nat;
    };
  };

  module OrderInfo {
    public type Order = {
      id : Nat;
      items : [Cart.Item];
      customerName : Text;
      email : Text;
      address : Text;
      total : Nat;
      timestamp : Time.Time;
      userId : Principal;
    };

    public func compare(order1 : Order, order2 : Order) : Order.Order {
      Int.compare(order1.timestamp, order2.timestamp);
    };
  };

  public type UserProfile = {
    name : Text;
  };

  let products = Map.empty<Nat, Product.Product>();
  let reviews = Map.empty<Nat, Review.Review>();
  let ordersMap = Map.empty<Nat, OrderInfo.Order>();
  let carts = Map.empty<Principal, [Cart.Item]>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  var nextProductId : Nat = 1;
  var nextReviewId : Nat = 1;
  var nextOrderId : Nat = 1;

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  public query ({ caller }) func getAllCategories() : async [Category.Category] {
    [#dresses, #tops, #hoodies, #streetwear, #casual];
  };

  public query ({ caller }) func getCategoryText(category : Category.Category) : async Text {
    Category.toText(category);
  };

  public query ({ caller }) func getProductsByCategory(category : Category.Category) : async [Product.Product] {
    products.values().toArray().filter(
      func(product) { product.category == category }
    );
  };

  public query ({ caller }) func getProductById(productId : Nat) : async Product.Product {
    switch (products.get(productId)) {
      case (null) {
        Runtime.trap("Product " # productId.toText() # " not found!");
      };
      case (?product) { product };
    };
  };

  public query ({ caller }) func getProductRecommendations(category : Category.Category) : async [Product.Product] {
    products.values().toArray().filter(
      func(product) { product.category == category and product.isFeatured }
    );
  };

  public query ({ caller }) func getNewArrivals() : async [Product.Product] {
    products.values().toArray().filter(
      func(product) { product.isNew }
    );
  };

  public query ({ caller }) func getBestSellers() : async [Product.Product] {
    products.values().toArray().filter(
      func(product) { product.isBestSeller }
    );
  };

  public shared ({ caller }) func addProduct(
    name : Text,
    price : Nat,
    category : Category.Category,
    description : Text,
    imageUrl : Text,
    isNew : Bool,
    isBestSeller : Bool,
    isFeatured : Bool
  ) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add products");
    };

    let productId = nextProductId;
    nextProductId += 1;

    let product : Product.Product = {
      id = productId;
      name;
      price;
      category;
      description;
      imageUrl;
      isNew;
      isBestSeller;
      isFeatured;
    };

    products.add(productId, product);
    productId;
  };

  public shared ({ caller }) func updateProduct(
    productId : Nat,
    name : Text,
    price : Nat,
    category : Category.Category,
    description : Text,
    imageUrl : Text,
    isNew : Bool,
    isBestSeller : Bool,
    isFeatured : Bool
  ) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update products");
    };

    switch (products.get(productId)) {
      case (null) {
        Runtime.trap("Product " # productId.toText() # " not found!");
      };
      case (?_) {
        let product : Product.Product = {
          id = productId;
          name;
          price;
          category;
          description;
          imageUrl;
          isNew;
          isBestSeller;
          isFeatured;
        };
        products.add(productId, product);
      };
    };
  };

  public shared ({ caller }) func deleteProduct(productId : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete products");
    };

    products.remove(productId);
  };

  public query ({ caller }) func getReviews() : async [Review.Review] {
    reviews.values().toArray().sort();
  };

  public shared ({ caller }) func addReview(
    name : Text,
    rating : Nat,
    comment : Text,
    productCategory : Category.Category
  ) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add reviews");
    };

    if (rating < 1 or rating > 5) {
      Runtime.trap("Rating must be between 1 and 5");
    };

    let reviewId = nextReviewId;
    nextReviewId += 1;

    let review : Review.Review = {
      id = reviewId;
      name;
      rating;
      comment;
      productCategory;
    };

    reviews.add(reviewId, review);
    reviewId;
  };

  public query ({ caller }) func getCart() : async Cart.Cart {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access cart");
    };

    let cartItems = switch (carts.get(caller)) {
      case (null) { [] };
      case (?items) { items };
    };

    let totalAmount = cartItems.foldLeft(
      0,
      func(acc, item) { acc + (item.quantity * item.price) }
    );
    let totalCount = cartItems.foldLeft(
      0,
      func(acc, item) { acc + item.quantity }
    );

    {
      items = cartItems;
      totalAmount;
      totalCount;
    };
  };

  public shared ({ caller }) func addToCart(productId : Nat, quantity : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add to cart");
    };

    if (quantity == 0) {
      Runtime.trap("Quantity must be greater than 0");
    };

    let product = switch (products.get(productId)) {
      case (null) {
        Runtime.trap("Product " # productId.toText() # " not found!");
      };
      case (?p) { p };
    };

    let currentCart = switch (carts.get(caller)) {
      case (null) { [] };
      case (?items) { items };
    };

    let existsInCart = currentCart.any(func(item) { item.productId == productId });

    if (existsInCart) {
      let updatedCart = currentCart.map(
        func(item) {
          if (item.productId == productId) {
            {
              productId = item.productId;
              quantity = item.quantity + quantity;
              price = item.price;
            };
          } else {
            item;
          };
        }
      );
      carts.add(caller, updatedCart);
    } else {
      let newItem : Cart.Item = {
        productId;
        quantity;
        price = product.price;
      };
      carts.add(caller, currentCart.concat([newItem]));
    };
  };

  public shared ({ caller }) func removeFromCart(productId : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can remove from cart");
    };

    let currentCart = switch (carts.get(caller)) {
      case (null) { [] };
      case (?items) { items };
    };

    let updatedCart = currentCart.filter(
      func(item) { item.productId != productId }
    );

    carts.add(caller, updatedCart);
  };

  public shared ({ caller }) func updateCartQuantity(productId : Nat, quantity : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update cart");
    };

    if (quantity == 0) {
      Runtime.trap("Quantity must be greater than 0. Use removeFromCart to remove items.");
    };

    let currentCart = switch (carts.get(caller)) {
      case (null) {
        Runtime.trap("Cart is empty");
      };
      case (?items) { items };
    };

    var found = false;
    let updatedCart = currentCart.map(
      func(item) {
        if (item.productId == productId) {
          found := true;
          {
            productId = item.productId;
            quantity;
            price = item.price;
          };
        } else {
          item;
        };
      }
    );

    if (not found) {
      Runtime.trap("Product " # productId.toText() # " not found in cart");
    };

    carts.add(caller, updatedCart);
  };

  public shared ({ caller }) func clearCart() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can clear cart");
    };

    carts.add(caller, []);
  };

  public shared ({ caller }) func submitOrder(
    items : [Cart.Item],
    customerName : Text,
    email : Text,
    address : Text,
    total : Nat
  ) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can submit orders");
    };

    if (items.size() == 0) {
      Runtime.trap("Cannot submit empty order");
    };

    let orderId = nextOrderId;
    nextOrderId += 1;

    let order : OrderInfo.Order = {
      id = orderId;
      items;
      customerName;
      email;
      address;
      total;
      timestamp = Time.now();
      userId = caller;
    };

    ordersMap.add(orderId, order);
    carts.add(caller, []);
    orderId;
  };

  public query ({ caller }) func getOrderById(orderId : Nat) : async OrderInfo.Order {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view orders");
    };

    switch (ordersMap.get(orderId)) {
      case (null) {
        Runtime.trap("Order " # orderId.toText() # " not found!");
      };
      case (?order) {
        if (order.userId != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only view your own orders");
        };
        order;
      };
    };
  };

  public query ({ caller }) func getMyOrders() : async [OrderInfo.Order] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view orders");
    };

    ordersMap.values().toArray().filter(
      func(order) { order.userId == caller }
    ).sort();
  };

  public query ({ caller }) func getOrders() : async [OrderInfo.Order] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all orders");
    };

    ordersMap.values().toArray().sort();
  };
};
