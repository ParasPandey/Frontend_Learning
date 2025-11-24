// / 1 - Singleton design pattern in JavaScript
// https://learnersbucket.com/examples/interview/singleton-design-pattern-in-javascript/

// Use-case: Shared state manager like Redux store or a custom analytics service.

// Interview Q: How would you ensure that only one instance of a global config or service is created in a React app?

// Logging system, database connection

const Singleton = (function () {
  let instance;

  function createInstance() {
    const object = new Object("I am the instance");
    return object;
  }

  return {
    getInstance: function () {
      if (!instance) {
        instance = createInstance();
      }
      return instance;
    },
  };
})();

// using class -> javascript don't have private constructor
class Singleton1 {
  constructor() {
    if (Singleton1.instance) {
      return Singleton1.instance;
    }
    console.log("constructor called");
    Singleton1.instance = this;
  }

  static getInstance() {
    return new Singleton1();
  }
}

const s1 = Singleton1.getInstance();
const s2 = Singleton1.getInstance();

console.log(s1 === s2);
