//  Proxy design pattern in JavaScript
//https://learnersbucket.com/examples/interview/proxy-design-pattern-in-javascript/

// The Proxy Design Pattern a structural design pattern is a way to use a placeholder object to control access to another object.
//  Instead of interacting directly with the main object, the client talks to the proxy, which then manages the interaction.
//  This is useful for things like controlling access, delaying object creation until it's needed (lazy initialization),
//  logging, or adding security checks.

// 3 types
// 1 - Virtual -  protect the expensive method by not creating the object until the actual method get called
// 2 - Protected - like a subscription or paid thing, if user is paid to course then they can access it.
//  so it protects a special feature to be used by everyone
// 3 - Remote - like a mediater between another server, it can behaive like virtual proxy if lazy load.

// why we need this - for lady loading, caching, access AbortController, logging

// Even though proxies are very efficient in controlling the behavior of the object
// and can be used for many use cases such as intercepting, monitoring, alerting, etc.
// Overusing them can drastically hamper the performance of the application, thus they should be used in cognizance.

// BUT JAVASCRIPT ALREADY PROVIDE A PROXY METHOD TO IMPLEMENT PROXY DESIGN PATTERN

// STANDARD QUESTION (Real Life Example)
// 1 - Any Premiun feature - after buy like paid course

// Use-case: Intercept API requests for caching, rate-limiting, or logging.

// Interview Q: How would you design a wrapper around fetch that automatically adds auth tokens and retries failed requests?

const person = {
  name: "prashant",
  age: 28,
  gender: "male",
};

const proxiedPerson = new Proxy(person, {
  get(obj, prop) {
    if (prop === "gender") {
      console.log("Gender is a write only property be exposed!");
    } else {
      // return Reflect.get(obj, prop);
      return obj[prop];
    }
  },
  set(obj, prop, value) {
    if (prop === "age") {
      if (value < 18 || value > 50) {
        console.log("Age value should be between 18 and 50");
      } else {
        // Reflect.set(obj, prop, value);
        obj[prop] = value;
      }
    } else {
      // Reflect.set(obj, prop, value);
      obj[prop] = value;
    }
  },
});

console.log(proxiedPerson.gender);
// "Gender is a write only property be exposed!"
// undefined

proxiedPerson.age = 17;
// "Age value should be between 18 and 50"

console.log(proxiedPerson.age);
// 28

//////////////////////////////////////////////////////////////////
// In terms of design pattern
// Subject
class Image {
  display() {}
}

// RealSubject
class RealImage extends Image {
  constructor(filename) {
    this.filename = filename;
    loadImageFromDisk();
  }

  loadImageFromDisk() {
    System.out.println("Loading image: " + filename);
  }

  display() {
    System.out.println("Displaying image: " + filename);
  }
}

// Proxy
class ProxyImage extends Image {
  constructor(filename) {
    this.filename = filename;
    this.realImage = realImage;
  }

  display() {
    if (realImage == null) {
      realImage = new RealImage(filename);
    }
    realImage.display();
  }
}

const image = new ProxyImage("example.jpg");

// Image will be loaded from disk only when display() is called
image.display();

// Image will not be loaded again, as it has been cached in the Proxy
image.display();
