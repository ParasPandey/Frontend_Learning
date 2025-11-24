// Order Taking Model (Zomato/Swiggy)

class Restaurant {
  static #counter = 1;
  constructor(name, location) {
    this.Id = Restaurant.#counter++;
    this.name = name;
    this.location = location;
    this.menuItems = [];
  }

  addMenuItem(item) {
    this.menuItems.push(item);
  }
  addMenuItemsInBulk(items) {
    this.menuItems = [...this.menuItems, ...items];
  }

  removeMenuItem(name) {
    this.menuItems = this.menuItems.filter((item) => item.name !== name);
  }
}

class MenuItem {
  static #counter = 1;
  constructor(name, price) {
    this.Id = MenuItem.#counter++;
    this.name = name;
    this.price = price;
  }
}

class RestaurantManager {
  constructor() {
    if (RestaurantManager.instance) {
      return RestaurantManager.instance;
    }
    this.restaurants = [];
    RestaurantManager.instance = this;
  }
  addRestaurant(restaurant) {
    this.restaurants.push(restaurant);
  }

  removeRestaurant(res) {
    this.restaurants = this.restaurants.filter(
      (restaurant) => restaurant !== res
    );
  }

  getAllRestaurants() {
    this.restaurants.forEach((restaurant) => {
      console.log(`Name: ${restaurant.name}`);
      console.log(`Location: ${restaurant.location}`);
      console.log("Menu Items");
      restaurant.menuItems.forEach((item, index) => {
        console.log(`${index + 1} - ${item.name} - ${item.price}`);
      });
      console.log("-------------------------------------------------");
    });
  }

  getRestaurantByLocation(location) {
    return this.restaurants.filter(
      (restaurant) => restaurant.location === location
    );
  }
}

class User {
  static #counter = 1;
  constructor(name, mobile = "9991234567", address = "mbd") {
    this.Id = User.#counter++;
    this.name = name;
    this.mobile = mobile;
    this.address = address;
    this.cart = new Cart();
  }
}

class Cart {
  static #counter = 1;
  constructor() {
    this.Id = Cart.#counter++;
    this.restaurant = null;
    this.items = [];
  }

  addToCart(menuItem) {
    if (!this.restaurant) {
      console.log("Can't add item to cart without selecting a restaurant.");
      return;
    }
    // Check if menuItem belongs to cart's restaurant
    const belongsToRestaurant = this.restaurant.menuItems.some(
      (item) => item === menuItem
    );
    if (!belongsToRestaurant) {
      console.log(
        `Cannot add item '${menuItem.name}' as it does not belong to restaurant '${this.restaurant.name}'.`
      );
      return;
    }
    this.items.push(menuItem);
  }

  setRestaurant(restaurant) {
    if (
      this.restaurant &&
      this.restaurant !== restaurant &&
      this.items.length > 0
    ) {
      console.log(
        "Cannot switch restaurant while cart has items. Please clear cart first."
      );
      return;
    }
    this.restaurant = restaurant;
  }

  removeFromCart(menuItem) {
    this.items = this.items.filter((item) => item !== menuItem);
  }

  clearCart() {
    this.restaurant = null;
    this.items = [];
  }

  getTotal() {
    let total = 0;
    for (let item of this.items) {
      total += item.price;
    }
    return total;
  }
}

class IPayment {
  pay() {}
}

class UPIPaymentStrategy extends IPayment {
  constructor(amount, upiId) {
    super();
    this.amount = amount;
    this.upiId = upiId;
  }
  pay() {
    console.log(
      `Payment of ${this.amount} is completed by user using upiId:${this.upiId}`
    );
  }
}

class CardPaymentStrategy extends IPayment {
  constructor(amount, cardNumber) {
    super();
    this.amount = amount;
    this.cardNumber = cardNumber;
  }
  pay() {
    console.log(
      `Payment of ${this.amount} is completed by user using Card:${this.cardNumber}`
    );
  }
}

class Order {
  static #counter = 1;
  constructor(user, restaurant, items, orderType) {
    this.Id = Order.#counter++;
    this.user = user;
    this.restaurant = restaurant;
    this.items = items;
    this.orderType = orderType;
    this.paymentStrategy = null;
  }

  selectPaymentMethod(strategy) {
    this.paymentStrategy = strategy;
  }

  payment() {
    this.paymentStrategy.pay();
    this.status = "Paid";

    // Notify involved parties
    const notifier = new NotificationService();

    notifier.notifyUser(
      this.user,
      `Your order #${this.Id} has been placed successfully!`
    );
    notifier.notifyRestaurant(
      this.restaurant,
      `New order #${this.Id} received.`
    );

    // Clear the user's cart
    this.user.cart.clearCart();
  }
}

class IOrderType {
  getType() {}
}

class DeliveryTypeOrder extends IOrderType {
  getType() {
    return "Delivery";
  }
}

class DinnerTypeOrder extends IOrderType {
  getType() {
    return "Dinner";
  }
}

class OrderManager {
  constructor() {
    if (OrderManager.instance) {
      return OrderManager.instance;
    }
    this.orders = [];
    OrderManager.instance = this;
  }
  createOrder(user, restaurant, items, orderType) {
    const order = new Order(user, restaurant, items, orderType);
    this.orders.push(order);
    return order;
  }
  getOrder(order) {
    return this.orders.filter((o) => o === order)[0] || null;
  }
}

class NotificationService {
  notifyUser(user, message) {
    console.log(`Notify User (${user.name}): ${message}`);
  }
  notifyRestaurant(restaurant, message) {
    console.log(`Notify Restaurant (${restaurant.name}): ${message}`);
  }
}

// ------------------- Usage -------------------

// Create RestaurantManager singleton instance
const restaurantManager = new RestaurantManager();

// Restaurant 1 & 2 (Same location: Moradabad)
const restaurant1 = new Restaurant("Chai Tapri", "Moradabad");
const item1 = new MenuItem("Masala Chai", 20);
restaurant1.addMenuItem(item1);
const item2 = new MenuItem("Elaichi Chai", 30);
const item3 = new MenuItem("Kesar Chai", 50);
const item4 = new MenuItem("Chocolate Chai", 25);
const item5 = new MenuItem("Bun Maska", 80);
restaurant1.addMenuItemsInBulk([item2, item3, item4, item5]);

const restaurant2 = new Restaurant("The Chai House", "Moradabad");
const item6 = new MenuItem("Adrak Chai", 80);
restaurant2.addMenuItemsInBulk([
  item6,
  new MenuItem("Lemon Chai", 18),
  new MenuItem("Samosa", 40),
]);

// Add all restaurants to the manager
restaurantManager.addRestaurant(restaurant1);
restaurantManager.addRestaurant(restaurant2);

restaurantManager.getAllRestaurants();

console.log("--------------------------------------");
console.log("Search restaurant by location");
const res = restaurantManager.getRestaurantByLocation("Moradabad") ?? [];
res.forEach((r, index) => {
  console.log(`${index + 1}: ${r.name}`);
});

console.log("--------------------------------------");
const user1 = new User("Paras");
user1.cart.setRestaurant(restaurant1);
user1.cart.addToCart(item5);
user1.cart.addToCart(item6); // This will print error message as item6 belongs to another restaurant
user1.cart.addToCart(item3);
console.log("Cart Total Price:");
console.log(user1.cart.getTotal());

console.log("--------------------------------------");
const orderType = new DeliveryTypeOrder();
const orderManager = new OrderManager();
const order = orderManager.createOrder(
  user1,
  user1.cart.restaurant,
  user1.cart.items,
  orderType
);
const payment = new UPIPaymentStrategy(
  user1.cart.getTotal(),
  "upi@hdfcbank.com"
);
order.selectPaymentMethod(payment);
console.log(order);
order.payment();
