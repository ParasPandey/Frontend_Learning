// 22 Facade Design Pattern in JavaScript(hide complex implementation with 1 facade layer)
// Order submit - expose 1 api which internally call multiple apis to handle it,
// https://medium.com/@artemkhrenov/the-facade-pattern-in-modern-javascript-simplifying-complex-systems-df4de098529b
// https://www.geeksforgeeks.org/system-design/facade-design-patterns-javascript-design-pattern/

// The Facade Design Pattern provides a simplified interface to a complex subsystem.
//  This pattern hides the complexities of the system and provides an interface to the client
//  that can access the system in a much easier way. It is particularly useful when dealing with complex libraries
//  or frameworks where you only need to expose a subset of functionality to the client.
//  This helps in reducing the learning curve and increasing the usability of the system.

// STANDARD QUESTION (Real Life Example)
// 1 - Gaming Start button to load everything
// 1 - Payment Gateway may be to handle different-2 scenario while payment

// Use-case: Abstracting multiple useX hooks into a single useCheckout hook.

// Interview Q: When would you use a Facade pattern in a React component that uses multiple services or hooks?

const data = {
  products: [
    { name: "phone", price: 123 },
    { name: "laptop", price: 1000 },
  ],
  token: "12331332",
  totalAmmount: 1123,
  user: { userId: "123123", name: "Paul" },
};

function OrderFacade({ products, token, totalAmmount, user }) {
  try {
    const isAuthenticated = authentication(token);
    if (isAuthenticated) {
      const order = createOrder(products);
      const paymentRes = payment(totalAmmount, user, order.orderId);
      const invoice = createInvoice(paymentRes.paymentId);
      notification();
    } else throw new Error("User is not authenticated");
  } catch (err) {
    console.error(`Error: ${err}`);
  }
}

function authentication(token) {
  if (token === "" || token.length <= 4) {
    // throw new Error('Please select at least 1 product before creating order');
    return false;
  }
  console.log(`User is authenticated`);
  return true;
}

function createOrder(products) {
  if (products.length === 0) {
    throw new Error("Please select at least 1 product before creating order");
    return;
  }
  const order = {
    orderId: 1,
    products: products,
  };
  console.log(`Order is created`);
  return { orderId: order.orderId, message: "success" };
}

function payment(ammount, user, orderId) {
  if (!ammount || !user) {
    throw new Error("Something went wrong while processing payment");
    return;
  }
  console.log(`Payment is done`);
  return { paymentId: 1, message: "success", orderId };
}

function createInvoice(paymentId) {
  if (!paymentId) {
    throw new Error("Something went wrong while creating invoice");
    return;
  }
  console.log(`Invoice is created`);
  return { invoiceId: 1, message: "success" };
}

function notification() {
  console.log("Order Sumbitted!!!!");
}

OrderFacade(data);
