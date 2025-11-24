// 5 - Builder design pattern in JavaScript(also known as optional chaining)
// https://learnersbucket.com/examples/frontend-system-design/builder-design-pattern-in-javascript/

// The Builder Design Pattern is a creational pattern used in software design to construct a complex object step by step.
//  It allows the construction of a product in a step-by-step manner, where the construction process can change based on
//  the type of product being built. This pattern separates the construction of a complex object from its representation,
//  allowing the same construction process to create different representations.

// issue without builder
// 1 - constructor overloading - eg, we have 5 properties we can load using contructor and in which 3 are options so object
// can be creating either constructor(prop1,prop2) , constructor(prop1,prop2,prop3) and so on ............
// so in this way we have to define a lot of constructor

// Used to stop doing constructor overloading

// Types
// 1 - Normal Builder
// 2 - Builder with Director - means builder has a director who store frequestly use builder template and if user ask for them then
// there user can direclty use that template.
// 3 - Step Builder - build in some specific steps like building a house, first base then walls and then roof in this order only

// USED IN OR STANDARD QUESTION (Real Life Example)
// 1 - Fluent APIs, like a UI form builder (form.setField(...).setRules(...).submit()).

// Interview Q: Have you ever used or designed a fluent API for component configuration?

class Calculator {
  constructor(amount = 0, currency = "$") {
    this.amount = amount;
    this.currency = currency;
  }

  addAmount(value) {
    this.amount += value;
    return this;
  }

  substractAmount(value) {
    this.amount -= value;
    return this;
  }

  multiplyAmount(value) {
    this.amount *= value;
    return this;
  }

  divideAmount(value) {
    this.amount /= value;
    return this;
  }

  addCurrency(currency) {
    this.currency = currency;
    return this;
  }

  equal() {
    return this.amount;
  }
}

// using normal object
const calc = new Calculator();

const value = calc
  .addAmount(100)
  .addAmount(1000)
  .substractAmount(300)
  .multiplyAmount(3)
  .divideAmount(2)
  .equal();
console.log(value);

const Calculator = {
  amount: 0,
  currency: "$",

  addAmount: function (value) {
    this.amount += value;
    return this;
  },

  substractAmount: function (value) {
    this.amount -= value;
    return this;
  },

  multiplyAmount: function (value) {
    this.amount *= value;
    return this;
  },

  divideAmount: function (value) {
    this.amount /= value;
    return this;
  },

  addCurrency: function (currency) {
    this.currency = currency;
    return this;
  },

  equal: function () {
    return this.currency + this.amount;
  },
};

const value1 = Calculator.addAmount(100)
  .addAmount(1000)
  .substractAmount(300)
  .multiplyAmount(3)
  .divideAmount(2)
  .addCurrency("₹")
  .equal();
console.log(value1);

// -----------------------------------------------------------

class HttpRequest {
  constructor(request = "get") {
    this.request = request;
  }

  setUrl(url) {
    this.url = url;
    return this;
  }
  setRequestType(request) {
    this.request = request;
    return this;
  }
  setHeader(header) {
    this.header = header;
    return this;
  }
  setBody(body) {
    this.body = body;
    return this;
  }
  call() {
    if (!this.url) throw new Error("Url is required");
    if (!this.request) throw new Error("Request type is required");
    console.log(`API calling!!!!!!!!!`);
    console.log(`Url: ${this.url}`);
    console.log(`Request Type: ${this.request}`);
    console.log(`Headers: ${this.header}`);
    console.log(`Body: ${this.body}`);
  }
}

const http = new HttpRequest();
http.setRequestType("Post").setBody("body").call();
