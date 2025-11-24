// 1 - Singleton design pattern in JavaScript
// https://learnersbucket.com/examples/interview/singleton-design-pattern-in-javascript/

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

const object1 = singleton.getInstance();
const object2 = singleton.getInstance();

console.log(object1 === object2); //false

//----------------------------------------------------
//----------------------------------------------------
//----------------------------------------------------

// 2 Observer design pattern in JavaScript
// https://learnersbucket.com/examples/interview/observer-design-pattern-in-javascript/

function Observer() {
  this.observersList = [];

  this.subscribe = function (host) {
    this.observersList.push(host);
  };

  this.unsubscribe = function (host) {
    this.observersList = this.observersList.filter((obs) => host !== obs);
  };

  this.notify = function (data) {
    // console.log(data)
    this.observersList.forEach((obs) => {
      obs(data);
    });
  };
}

const observer = new Observer();

const event1 = function (data) {
  console.log("Event 1 triggered ", data);
};

const event2 = function (data) {
  console.log("Event 2 triggered ", data);
};

observer.subscribe(event1);
observer.notify("Something happed");

observer.unsubscribe(event1);
observer.notify("Not Run");

observer.subscribe(event1);
observer.subscribe(event2);
observer.notify("Something happed");

//----------------------------------------------------
//----------------------------------------------------
//----------------------------------------------------

//3 -  Circuit breaker Design Pattern in JavaScript
//https://learnersbucket.com/examples/interview/circuit-breaker-in-javascript/

function APICalling(fn, thresholdDelay = 200, failedCount = 3) {
  let failiers = 0;
  let isOpen = false;
  let lastFailed = 0;
  let isHalfOpen = false;

  return async function (...args) {
    const now = Date.now();

    if (isOpen) {
      if (now - lastFailed > thresholdDelay) {
        console.log("Trying half-open attempt...");
        isOpen = false;
        isHalfOpen = true;
      } else {
        console.log("🚫 Service Unavailable! Please try later.");
        return;
      }
    }

    try {
      const data = await fn(...args);
      console.log("✅ Success:", data);

      // If we succeed in half-open, circuit closes
      if (isHalfOpen) {
        console.log("Half-open success. Closing circuit.");
        isHalfOpen = false;
      }

      failiers = 0;
      return data;
    } catch (e) {
      console.log("❌", e);

      if (isHalfOpen) {
        console.log("Half-open attempt failed. Re-opening circuit.");
        isOpen = true;
        lastCalled = Date.now();
        isHalfOpen = false;
        return;
      }

      failiers++;
      lastFailed = Date.now();

      if (failiers >= failedCount) {
        isOpen = true;
        console.log(`🔌 Circuit opened after ${failiers} failures.`);
      }

      throw e;
    }
  };
}

function serviceWithFail() {
  let count = 0;
  return function () {
    count++;
    if (count < 4) {
      throw "API Failed";
    } else {
      return "Success!";
    }
  };
}

const service = serviceWithFail();
const calling = APICalling(service);

(async () => {
  try {
    await calling();
  } catch (e) {}
  try {
    await calling();
  } catch (e) {}
  try {
    await calling();
  } catch (e) {}

  try {
    await calling();
  } catch (e) {}
  try {
    await calling();
  } catch (e) {}
  try {
    await calling();
  } catch (e) {}

  setTimeout(async () => {
    try {
      await calling();
    } catch (e) {}
  }, 500);
})();

//----------------------------------------------------
//----------------------------------------------------
//----------------------------------------------------

//4 -  Proxy design pattern in JavaScript
//https://learnersbucket.com/examples/interview/proxy-design-pattern-in-javascript/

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

//----------------------------------------------------
//----------------------------------------------------
//----------------------------------------------------

// 5 - Builder design pattern in JavaScript(also known as optional chaining)
// https://learnersbucket.com/examples/frontend-system-design/builder-design-pattern-in-javascript/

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

//----------------------------------------------------
//----------------------------------------------------
//----------------------------------------------------

// 6 Provider design pattern for Reactjs (Context API)
// https://learnersbucket.com/examples/interview/provider-design-pattern-for-reactjs/

import { createContext } from "react";

export const MyContext = createContext("");

import { useState, React } from "react";
import { MyContext } from "./MyContext";
import MyComponent from "./MyComponent";

function App() {
  const [text, setText] = useState("");

  return (
    <div>
      <MyContext.Provider value={{ text, setText }}>
        <MyComponent />
      </MyContext.Provider>
    </div>
  );
}

import { useContext } from "react";
import { MyContext } from "./MyContext";

function MyComponent() {
  const { text, setText } = useContext(MyContext);

  return (
    <div>
      <h1>{text}</h1>
      <button onClick={() => setText("Hello, world!")}>Click me</button>
    </div>
  );
}

//----------------------------------------------------
//----------------------------------------------------
//----------------------------------------------------

// 7 Prototype design pattern in JavaScript
// https://learnersbucket.com/examples/javascript/prototype-design-pattern-in-javascript/

Array.prototype.append = function (str) {
  return this.map((e) => `${str} ${e}`);
};

const arr = [1, 2, 3, 4, 5];

console.log(arr.append("Hello"));
// Array(5) [ "Hello 1", "Hello 2", "Hello 3", "Hello 4", "Hello 5" ]

//----------------------------------------------------
//----------------------------------------------------
//----------------------------------------------------

// 8 Iterator design pattern in JavaScript
// https://learnersbucket.com/examples/interview/iterator-design-pattern-in-javascript/

function createIterator(collection) {
  let i = 0;
  return {
    next() {
      if (i < collection.length) {
        return { value: collection[i++], done: false };
      }

      return { value: null, done: true };
    },
  };
}

const arrr = [1, 2, 3];
const iterator = createIterator(arrr);
console.log(iterator.next());
// {"value": 1, "done": false }

console.log(iterator.next());
// {"value": 2, "done": false }

console.log(iterator.next());
// {"value": 3, "done": false }

console.log(iterator.next());
// {"value": null, "done": true }

function* Gen() {
  yield* ["a", "b", "c"];
}

const g = Gen();

console.log(g.next());
// { value: "a", done: false }

console.log(g.next());
// { value: "b", done: false }

console.log(g.next());
// { value: "c", done: false }

console.log(g.next());
// { value: undefined, done: true }

//----------------------------------------------------
//----------------------------------------------------
//----------------------------------------------------

// 9 Resource pool design pattern in JavaScript
// https://learnersbucket.com/examples/interview/resource-pool-design-pattern-in-javascript/

class ResouncePoolMember {
  constructor(data) {
    this.data = data;
    this.available = true;
  }
}

class ResourcePool {
  poolArr = null;
  createFn = () => {};
  resetFn = () => {};
  constructor(createFn, resetFn, limit = 1) {
    this.createFn = createFn;
    this.resetFn = resetFn;
    this.poolArr = new Array(limit).fill(0).map(() => this.createElement());
  }

  createElement() {
    const data = this.resetFn(this.createFn());
    return new ResouncePoolMember(data);
  }

  getElement() {
    for (let i = 0; i < this.poolArr.length; i++) {
      if (this.poolArr[i].available) {
        this.poolArr[i].available = false;
        // for automatic reset after some time
        setTimeout(() => {
          this.resetElement(this.poolArr[i]);
        }, 3000);
        return this.poolArr[i];
      }
    }

    // If none available, create a new one and add to pool
    console.warn("Pool exhausted, creating new element on demand!");
    const newElement = this.createElement();
    newElement.available = false;
    this.poolArr.push(newElement);
    return newElement;
  }

  resetElement(element) {
    element.available = true;
    this.resetFn(element.data);
  }
}

const createFn = () => {
  return { counter: 0 };
};

const resetFunc = (data) => {
  data.counter = 0;
  return data;
};

// use singleton design pattern
function createResoucePoolObj(createFn, resetFunc, limit) {
  let obj = null;
  return () => {
    if (!obj) {
      obj = new ResourcePool(createFn, resetFunc, limit);
    }
    return obj;
  };
}

const obj = createResoucePoolObj(createFn, resetFunc, 1)();

const element = obj.getElement();
element.data.counter++;
console.log(element);
// obj.resetElement(element)

const element2 = obj.getElement();
console.log(element2);

//----------------------------------------------------
//----------------------------------------------------
//----------------------------------------------------

// 10 Chain of responsibility design pattern in JavaScript (build logger or ATM)
// https://medium.com/@artemkhrenov/the-chain-of-responsibility-pattern-in-javascript-building-elegant-request-handlers-b9a72a16d7cc
// https://www.geeksforgeeks.org/system-design/chain-of-responsibility-method-design-pattern-in-javascript/

// Abstract base handler class
class Handler {
  constructor() {
    this.nextHandler = null;
  }

  // Method to set the next handler in the chain
  setNext(handler) {
    this.nextHandler = handler;
    // Return handler to allow chaining
    return handler;
  }

  // Method to handle requests
  handle(request) {
    // If this handler can't handle the request and there's another handler,
    // pass the request to the next handler
    if (this.nextHandler) return this.nextHandler.handle(request);

    // If there's no next handler, return null or a default response
    return null;
  }
}

// Concrete handler implementations
class EmailValidator extends Handler {
  handle(request) {
    // Check if the request has a valid email
    if (!request.email || !request.email.includes("@")) {
      return { valid: false, error: "Invalid email format" };
    }

    // If this handler validates successfully, pass to next handler
    return super.handle(request);
  }
}

class PasswordValidator extends Handler {
  handle(request) {
    // Check if password meets minimum requirements
    if (!request.password || request.password.length < 8) {
      return { valid: false, error: "Password must be at least 8 characters" };
    }

    // If this handler validates successfully, pass to next handler
    return super.handle(request);
  }
}

class UsernameValidator extends Handler {
  handle(request) {
    // Check if username exists and has valid length
    if (!request.username || request.username.length < 3) {
      return { valid: false, error: "Username must be at least 3 characters" };
    }

    // If all validations pass, return success
    return super.handle(request) || { valid: true };
  }
}

// Usage example
function validateForm(formData) {
  // Create handlers
  const emailValidator = new EmailValidator();
  const passwordValidator = new PasswordValidator();
  const usernameValidator = new UsernameValidator();

  // Set up the chain
  emailValidator.setNext(passwordValidator).setNext(usernameValidator);

  // Pass request through the chain
  return emailValidator.handle(formData);
}

// Test with valid data
const validForm = {
  email: "user@example.com",
  password: "securepass123",
  username: "johndoe",
};
console.log(validateForm(validForm)); // { valid: true }

// Test with invalid email
const invalidEmail = {
  email: "userexample.com", // Missing @ symbol
  password: "securepass123",
  username: "johndoe",
};
console.log(validateForm(invalidEmail)); // { valid: false, error: 'Invalid email format' }

// build logger
// abstract Handler
class Logger {
  nextHandler = null;

  next(handler) {
    this.nextHandler = handler;
    return this.nextHandler;
  }

  handle(action) {
    if (this.nextHandler) {
      this.nextHandler.handle(action);
    } else {
      console.warn("Not able to fulfill request");
    }
  }
}

class InfoLogger extends Logger {
  handle(action) {
    if (action.type === "INFO") {
      console.log(`Info - ${action.message}`);
    } else {
      super.handle(action);
    }
  }
}

class DebugLogger extends Logger {
  handle(action) {
    if (action.type === "DEBUG") {
      console.log(`DEBUG - ${action.message}`);
    } else {
      super.handle(action);
    }
  }
}

class ErrorLogger extends Logger {
  handle(action) {
    if (action.type === "ERROR") {
      console.error(`Error - ${action.message}`);
    } else {
      super.handle(action);
    }
  }
}

// use singleton design patter to create object
const logger = new Logger();
const infoLogge = new InfoLogger();
const debugLogge = new DebugLogger();
const errorLogge = new ErrorLogger();

logger.next(infoLogge);
infoLogge.next(debugLogge);
debugLogge.next(errorLogge);

const log1 = { type: "INFO", message: "User Logged in successfully" };

const log2 = {
  type: "DEBUG",
  message: "User Logged in successfully with 1 warning",
};

const log3 = { type: "ERROR", message: "User Logged in failed with error" };

logger.handle(log1);
logger.handle(log2);
logger.handle(log3);

//----------------------------------------------------
//----------------------------------------------------
//----------------------------------------------------

// 11 Visitor design pattern in JavaScript
// https://www.geeksforgeeks.org/system-design/visitor-pattern-javascript-design-patterns/

// VISITOR PATTERN
class CalculateVisiter {
  visitCircle(circle) {}
  visitSquare(square) {}
  visitTriangle(triangle) {}
}

// CONCREATE VISITERS
class AreaCalculater extends CalculateVisiter {
  visitCircle(circle) {
    return Math.PI * Math.pow(circle.radius, 2);
  }
  visitSquare(square) {
    return Math.pow(square.side, 2);
  }

  visitTriangle(triangle) {
    const s = (triangle.sideA + triangle.sideB + triangle.sideC) / 2;
    return Math.sqrt(
      s * (s - triangle.sideA) * (s - triangle.sideB) * (s - triangle.sideC)
    );
  }
}

class PerimeterCalculater extends CalculateVisiter {
  visitCircle(circle) {
    return 2 * Math.PI * circle.radius;
  }
  visitSquare(square) {
    return 4 * square.side;
  }

  visitTriangle(triangle) {
    return triangle.sideA + triangle.sideB + triangle.sideC;
  }
}

// Concrete Elements
class Circle {
  constructor(radius) {
    this.radius = radius;
  }

  accept(visitor) {
    return visitor.visitCircle(this);
  }
}

class Square {
  constructor(side) {
    this.side = side;
  }

  accept(visitor) {
    return visitor.visitSquare(this);
  }
}

class Triangle {
  constructor(sideA, sideB, sideC) {
    this.sideA = sideA;
    this.sideB = sideB;
    this.sideC = sideC;
  }

  accept(visitor) {
    return visitor.visitTriangle(this);
  }
}

const circle = new Circle(5);
const square = new Square(5);
const tri = new Triangle(5, 4, 5);

const area = new AreaCalculater();
const peri = new PerimeterCalculater();

console.log(circle.accept(area));
console.log(circle.accept(peri));

console.log(square.accept(area));
console.log(square.accept(peri));

console.log(tri.accept(area));
console.log(tri.accept(peri));

// Real World Example

// You’re building a collaborative document editor.
// Requirements keep changing: last sprint you needed to export to PDF,
//  this sprint you need spell check, next sprint you need to generate a summary.
// How would you design the system so you can add new behaviors without changing your core document classes?"

// Document
//  ├── Paragraph("Hello World")
//  ├── Image("cat.png")
//  ├── Table(3x3)
//  └── Paragraph("Bye")

//  HTMLExporter
//  ├── SpellChecker
//  ├── WordCounter

class DocumentVisitor {
  visitParagraph(para) {}
  visitImage(img) {}
  visitTable(table) {}
}

class HTMLExporter extends DocumentVisitor {
  visitParagraph(para) {
    console.log("Export para text in HTML", para.text);
  }
  visitImage(img) {
    console.log("Export img in HTML", img.name);
  }
  visitTable(table) {
    console.log("Export table in HTML", table.data);
  }
}

class WordCounter extends DocumentVisitor {
  visitParagraph(para) {
    return para.text.length;
  }
  visitImage(img) {
    return img.name.length;
  }
  visitTable(table) {
    return table.data.length;
  }
}

class SpellChecker extends DocumentVisitor {
  visitParagraph(para) {
    console.log("checking spell of Para", para.text);
  }
  visitImage(img) {
    console.log("checking spell of Image", img.name);
  }
  visitTable(table) {
    console.log("checking spell of table", table.data);
  }
}

class Paragraph {
  constructor(text) {
    this.text = text;
  }
  accept(visitor) {
    return visitor.visitParagraph(this);
  }
}

class Image {
  constructor(name, size) {
    this.name = name;
    this.size = size;
  }
  accept(visitor) {
    return visitor.visitImage(this);
  }
}

class Table {
  constructor(data) {
    this.data = data;
  }
  accept(visitor) {
    return visitor.visitTable(this);
  }
}

const para = new Paragraph("Paras is a good boy");
const img = new Image("img.png", 200);
const table = new Table("table data");

para.accept(new HTMLExporter());
para.accept(new SpellChecker());
console.log(para.accept(new WordCounter()));

console.log("------------------------");

img.accept(new HTMLExporter());
img.accept(new SpellChecker());
console.log(img.accept(new WordCounter()));

console.log("------------------------");

table.accept(new HTMLExporter());
table.accept(new SpellChecker());
console.log(table.accept(new WordCounter()));

//----------------------------------------------------
//----------------------------------------------------
//----------------------------------------------------

// 11 Command design pattern in JavaScript (AC remote or any remote / Text Editor---> best for undo,redo)
// https://www.geeksforgeeks.org/system-design/command-method-javascript-design-patterns/

// Text Editor

// components
// Client/main ----> Invoker/Sender ------> Commands -------> Receiver

// Command Abstract Class
class Command {
  execute() {
    console.log("it needs to me override");
  }

  undo() {
    console.log("it needs to me override");
  }
}

// Concrete Commands
class Insert extends Command {
  constructor(document, text) {
    super();
    this.text = text;
    this.document = document;
    this.backupContent = "";
  }
  execute() {
    this.document.insert(this.text);
    this.backupContent = this.text;
    console.log("--------- INSERT----------");
  }

  undo() {
    if (this.backupContent.length > 0) {
      let lastText = this.backupContent;
      let lastIndex = this.document.content.lastIndexOf(lastText);

      if (lastIndex !== -1) {
        // Remove it
        this.document.content =
          this.document.content.slice(0, lastIndex) +
          this.document.content.slice(lastIndex + lastText.length);
      }

      console.log("--------- UNDO----------");
    } else {
      console.log("--------- UNDO ERROR----------");
      console.log("undo command not available");
    }
  }
}

// delete last word
class Remove extends Command {
  constructor(document) {
    super();
    this.document = document;
    this.backupContent = "";
  }
  execute() {
    const removedWord = this.document.remove();
    if (removedWord) this.backupContent = removedWord;
    console.log("--------- REMOVE----------");
  }
  undo() {
    if (this.backupContent.length > 0) {
      this.document.content += " " + this.backupContent;
      console.log("--------- UNDO----------");
    } else {
      console.log("--------- UNDO ERROR----------");
      console.log("undo command not available");
    }
  }
}

// Receiver
class Document {
  constructor() {
    this.content = "";
  }
  insert(text) {
    this.content += text;
    return this.content;
  }
  remove() {
    if (this.content) {
      const textArr = this.content.split(" ");
      const removedWord = textArr.pop();
      this.content = textArr.join(" ");
      return removedWord;
    }
    console.log("No text available------");
  }
}

// Invoker
class TextEditor {
  constructor() {
    this.history = [];
    this.redoStack = [];
    this.command = null;
  }

  setCommand(command) {
    this.command = command;
  }

  execute() {
    if (!this.command) {
      throw "No command available";
    }
    this.history.push(this.command);
    this.command.execute();
  }

  undo() {
    if (this.history.length > 0) {
      const lastCommand = this.history.pop();
      this.redoStack.push(lastCommand);
      lastCommand.undo();
    } else {
      throw "No undo command available";
    }
  }

  redo() {
    if (this.redoStack.length > 0) {
      const lastCommand = this.redoStack.pop();
      this.history.push(lastCommand);
      lastCommand.execute();
    } else {
      throw "No redo command available";
    }
  }
}

const editer = new TextEditor();
const doc = new Document();
const insert = new Insert(doc, "Hello, Paras is a good boy.");
const insert2 = new Insert(doc, "He is bext");
const insert3 = new Insert(doc, "dadadada.");
const insert4 = new Insert(doc, "asdada");
const remove = new Remove(doc);
const remove2 = new Remove(doc);

editer.setCommand(insert);
editer.execute();

editer.setCommand(insert2);
editer.execute();

editer.setCommand(insert3);
editer.execute();

editer.setCommand(insert4);
editer.execute();
console.log("updated text ", doc.content);

editer.undo();
console.log("updated text ", doc.content);
editer.undo();
console.log("updated text ", doc.content);

editer.redo();
console.log("updated text ", doc.content);

editer.setCommand(remove);
editer.execute();

editer.setCommand(remove2);
editer.execute();

console.log("updated text ", doc.content);

editer.undo();
console.log("updated text ", doc.content);
editer.undo();
console.log("updated text ", doc.content);

//----------------------------------------------------
//----------------------------------------------------
//----------------------------------------------------

// 12 Composite design pattern in JavaScript (Tree like structure like File System and Menu with sub menu)
// https://medium.com/@artemkhrenov/composite-pattern-implementation-in-javascript-160aa5ef9fe2
// https://www.geeksforgeeks.org/system-design/composite-design-pattern-javascript-design-patterns/

// composite pattern
// file system
// FileGroup ----> Folder --------> Files

// just a interface
const FileGroup = () => {
  function getName() {}
  function getSize() {}
  function ls() {}
  function openAll() {}
  function cd() {}
  function isFolder() {}
  function count() {}
  return {
    name,
    size,
    getName,
    getSize,
    ls,
    openAll,
    cd,
    isFolder,
    getCount,
  };
};

const File = (name, size) => {
  function getName() {
    return name;
  }
  function getSize() {
    return size;
  }
  function ls() {
    return name;
  }
  function openAll() {
    return name;
  }
  function cd() {
    return null;
  }
  function isFolder() {
    return false;
  }
  function getCount() {
    return 1;
  }

  return {
    name,
    getName,
    getSize,
    ls,
    openAll,
    cd,
    isFolder,
    getCount,
  };
};

const Folder = (name) => {
  const children = [];
  function add(component) {
    children.push(component);
  }
  function getName() {
    return name;
  }
  function getSize() {
    let size = 0;
    for (let child of children) {
      size += child.getSize();
    }
    return size;
  }
  function ls() {
    for (let child of children) {
      console.log(child.getName());
    }
  }
  function openAll() {
    for (let child of children) {
      console.log(child.getName());
      child.openAll();
    }
  }
  function cd(target) {
    for (let child of children) {
      if (child.isFolder() && child.getName() === target) {
        return child;
      }
    }
    return null;
  }
  function isFolder() {
    return true;
  }
  function getCount() {
    let count = 0;
    for (let child of children) {
      count += child.getCount();
    }
    return count;
  }
  return {
    name,
    getName,
    add,
    getSize,
    ls,
    openAll,
    cd,
    isFolder,
    getCount,
  };
};

const root = Folder("root");
root.add(Folder("study"));
root.add(Folder("music"));
root.add(Folder("games"));

console.log("---------------------");

const games = root.cd("games");
const codFolder = Folder("cod");
codFolder.add(File("cod.exe", 3234234));
codFolder.add(File("cod.txt", 323));

games.add(codFolder);
games.add(File("tekken.exe", 2000));
games.add(File("wwe.exe", 12333));

const study = root.cd("study");
const react = Folder("react");
react.add(File("video.mp4", 3324234));
react.add(File("video2.mp4", 34434));

study.add(react);

const music = root.cd("music");
music.add(File("song1.mp3", 3242343));

console.log("OpenAll on root");
root.openAll();
console.log("---------------------");

console.log("getName on root");
console.log(root.getName());
console.log("---------------------");

console.log("getSize on root");
console.log(root.getSize());
console.log("---------------------");

console.log("ls on root");
root.ls();
console.log("---------------------");

console.log("isFolder on root");
console.log(root.isFolder());
console.log("---------------------");

console.log("getCount on root");
console.log(root.getCount());
console.log("---------------------");

// USING CLASS

// Abstract Component
class FileSystemComponent {
  constructor(name) {
    this.name = name;
  }
  getName() {
    return this.name;
  }
  getSize() {
    throw new Error("getSize() must be implemented");
  }
  ls() {
    throw new Error("ls() must be implemented");
  }
  openAll() {
    throw new Error("openAll() must be implemented");
  }
  cd(target) {
    return null;
  }
  isFolder() {
    return false;
  }
  getCount() {
    return 1;
  }
  printTree(indent = 0) {
    throw new Error("printTree() must be implemented");
  }
}

// Leaf
class File1 extends FileSystemComponent {
  constructor(name, size) {
    super(name);
    this.size = size;
  }

  getSize() {
    return this.size;
  }

  ls() {
    return this.getName();
  }

  openAll() {
    console.log(`Opening file: ${this.getName()}`);
  }

  printTree(indent = 0) {
    console.log(
      `${" ".repeat(indent * 2)}- ${this.getName()} (${this.getSize()} bytes)`
    );
  }
}

// Composite
class Folder1 extends FileSystemComponent {
  constructor(name) {
    super(name);
    this.children = [];
  }

  add(component) {
    this.children.push(component);
  }

  getSize() {
    return this.children.reduce((sum, child) => sum + child.getSize(), 0);
  }

  ls() {
    this.children.forEach((child) => console.log(child.getName()));
  }

  openAll() {
    console.log(`Opening folder: ${this.getName()}`);
    this.children.forEach((child) => child.openAll());
  }

  cd(target) {
    for (let child of this.children) {
      if (child.isFolder() && child.getName() === target) {
        return child;
      }
    }
    return null;
  }

  isFolder() {
    return true;
  }

  getCount() {
    return this.children.reduce((count, child) => count + child.getCount(), 0);
  }

  printTree(indent = 0) {
    console.log(`${" ".repeat(indent * 2)}+ ${this.getName()}`);
    this.children.forEach((child) => child.printTree(indent + 1));
  }
}

const root1 = new Folder1("root");
const study1 = new Folder1("study");
const music1 = new Folder1("music");
const games1 = new Folder1("games");

root1.add(study1);
root1.add(music1);
root1.add(games1);

const cod1 = new Folder("cod");
cod1.add(new File("cod.exe", 3200000));
cod1.add(new File("cod.txt", 300));
games1.add(cod);
games1.add(new File("tekken.exe", 2000));
games1.add(new File("wwe.exe", 12333));

const react1 = new Folder("react");
react1.add(new File("video.mp4", 3324234));
react1.add(new File("video2.mp4", 34434));
study1.add(react);

music1.add(new File("song1.mp3", 3242343));

console.log("\n---- Tree Structure ----");
root1.printTree();

console.log("\n---- Open All ----");
root1.openAll();

console.log("\n---- Total size ----");
console.log(root1.getSize(), "bytes");

console.log("\n---- Total file count ----");
console.log(root1.getCount(), "files");

//----------------------------------------------------
//----------------------------------------------------
//----------------------------------------------------

// 13 Mediator design pattern in JavaScript (Build Chat Room, Trafic Control)
// https://medium.com/@artemkhrenov/the-mediator-pattern-simplifying-complex-object-interactions-in-javascript-698bea5d757d
// https://www.geeksforgeeks.org/system-design/mediator-design-pattern-in-javascript-design-pattern/

// MEDIATER Pattern

// Mediater --------> Colleagues/Object

const Mediater = () => {
  let users = [];

  function addUser(user) {
    users.push(user);
  }

  function sendAll(name, msg) {
    for (let user of users) {
      if (user.getName() === name) {
        continue;
      }
      user.receiveMsg(name, msg);
    }
  }

  function sendPrivate(name, toName, msg) {
    for (let user of users) {
      if (user.getName() === toName) {
        user.receiveMsg(name, msg);
        break;
      }
    }
  }

  function getAllUsers() {
    return users;
  }

  return {
    addUser,
    sendAll,
    sendPrivate,
    users,
    getAllUsers,
  };
};

//Colleagues
const User = (name, mediater) => {
  function sendAll(msg) {
    console.log(`${name} broadcasting a message...........`);
    mediater.sendAll(name, msg);
  }

  function sendPrivate(msg, toName) {
    console.log(`${name} sending a privatemessage...........`);
    mediater.sendPrivate(name, toName, msg);
  }

  function receiveMsg(by, msg) {
    console.log(`${by} send a message to ${name}, -> ${msg}`);
  }

  function getName() {
    return name;
  }

  return {
    receiveMsg,
    sendAll,
    sendPrivate,
    getName,
  };
};

const mediater = Mediater();
const paul = User("Paul", mediater);
const law = User("Law", mediater);
const eddy = User("Eddy", mediater);
const jin = User("Jin", mediater);

mediater.addUser(paul);
mediater.addUser(law);
mediater.addUser(eddy);
mediater.addUser(jin);

paul.sendAll("Hi, any plans for tomorrow after office?");
paul.sendPrivate("Hey!!!, come for gaming!!!!!", "Jin");
jin.sendPrivate("comming in 5 mins", "Paul");

//----------------------------------------------------
//----------------------------------------------------
//----------------------------------------------------

// 14 Memento design pattern in JavaScript (Snapsort, redo/undo, Rollback,Back to save point(Games))
// https://medium.com/@artemkhrenov/the-memento-pattern-in-javascript-state-preservation-made-simple-9ef1e7705651
// https://www.geeksforgeeks.org/system-design/memento-method-javascript-design-pattern/

// Memento Design Pattern

// Originater-> I want to store snapsort of it.
const Database = () => {
  let db = new Map();

  function insert(key, value) {
    if (db.get(key)) {
      console.log(`${key} already persent in db`);
      return;
    }
    db.set(key, value);
    console.log("------ INSERT IN DB------------");
  }
  function update(key, value) {
    if (!db.get(key)) {
      console.log(`${key} not persent in db`);
      return;
    }
    db.set(key, value);
    console.log("------ UPDATE IN DB------------");
  }
  function remove(key, value) {
    if (!db.get(key)) {
      console.log(`${key} not persent in db`);
      return;
    }
    db.delete(key);
    console.log("------ DELETE FROM DB------------");
  }

  function getAllData() {
    console.log("------ GET DATABASE ------------");
    console.log(Object.fromEntries(db.entries()));
  }

  function createMemento() {
    console.log("------ MEMENTO CREATED ------------");
    const memento = Memento();
    memento.setMemento(new Map(db));
    return memento;
  }

  function revoke(memento) {
    db = new Map(memento.getMemento()); // safe clone
  }
  return {
    insert,
    update,
    remove,
    getAllData,
    createMemento,
    revoke,
  };
};

// store snapsort
const Memento = () => {
  let db = new Map();

  function getMemento() {
    return db;
  }

  function setMemento(snap) {
    db = snap;
  }

  return {
    getMemento,
    setMemento,
  };
};

//caretaker-> store memento

const MementoManager = () => {
  let history = [];
  function beginTransaction(db) {
    console.log("------TRANSACTION BEGIN------------");
    history.push(db.createMemento());
  }

  function commit() {
    history.pop();
    console.log("------COMMIT------------");
  }

  function rollback(db) {
    console.log("------ROLLBACK BEGIN------------");
    if (history.length > 0) {
      const memento = history.pop();
      db.revoke(memento);
      console.log("------ROLLBACK COMPLETE------------");
    } else {
      console.log("------ NOTHING TO ROLLBACK------------");
    }
  }

  return {
    beginTransaction,
    commit,
    rollback,
  };
};

const database = Database();
const manager = MementoManager();
database.getAllData();
manager.beginTransaction(database);

database.insert("Paul", "oooaaaaa");
database.insert("Eddy", "span");
database.insert("Jin", "carkhi");
database.insert("law", "kungfu");

manager.commit();
database.getAllData();
manager.beginTransaction(database);

database.update("Jin", "Hero");
database.getAllData();
database.remove("Eddy");
database.getAllData();

manager.rollback(database);
database.getAllData();

//----------------------------------------------------
//----------------------------------------------------
//----------------------------------------------------

// 15 State Design Pattern in JavaScript ( Build Vending Machine, order creating to dispatch,
//  anywhere we have to mantain state which changes like games etc)
// https://medium.com/@artemkhrenov/the-state-pattern-in-javascript-11446954a780
// https://www.geeksforgeeks.org/system-design/state-method-design-patterns-in-javascript/

// State design pattern

// Context ----> States

// Available States
// NoMoney -----> hasMoney -----> hasDispatch ---> Sold Out

// VendingMachine functions
// insertMoney ---->

const VendingMachine = () => {
  let vendingMachine = {};
  vendingMachine.items = {
    chips: { count: 5, price: 10 },
    bottle: { count: 2, price: 20 },
    Chocolate: { count: 10, price: 80 },
  };

  vendingMachine.selectedItems = {};
  vendingMachine.moneyInserted = 0;
  vendingMachine.moneyRemaining;

  vendingMachine.noMoneyState = NoMoneyState(vendingMachine);
  vendingMachine.hasMoneyState = HasMoneyState(vendingMachine);
  vendingMachine.hasDispatchState = HasDispatchState(vendingMachine);
  vendingMachine.soldOutState = SoldOutState(vendingMachine);

  vendingMachine.state = vendingMachine.noMoneyState;

  vendingMachine.setState = function (state) {
    vendingMachine.state = state;
  };

  vendingMachine.getState = function (state) {
    return vendingMachine.state;
  };

  vendingMachine.insertMoney = function (money) {
    console.log(`------- ${money} Rupees INSERTED ------------`);
    vendingMachine.state = vendingMachine.state.insertMoney(money);
  };
  vendingMachine.selectItem = function (item) {
    vendingMachine.state = vendingMachine.state.selectItem(item);
  };
  vendingMachine.dispence = function () {
    vendingMachine.state = vendingMachine.state.dispence();
  };
  vendingMachine.returnMoney = function () {
    vendingMachine.state = vendingMachine.state.returnMoney();
  };
  vendingMachine.refillItems = function () {
    vendingMachine.state = vendingMachine.state.refillItems();
  };

  vendingMachine.getAvialableItems = function () {
    console.log("------- ALL AVAILABLE ITEMS ------------");
    Object.entries(vendingMachine.items).forEach(([key, value]) => {
      console.log(`Item: ${key}, Count: ${value.count}, Price: ${value.price}`);
    });
    return vendingMachine.items;
  };
  vendingMachine.getMoneyInserted = function () {
    return vendingMachine.moneyInserted;
  };

  vendingMachine.updatedMoneyInserted = function (money) {
    vendingMachine.moneyInserted += money;
    return vendingMachine.moneyInserted;
  };

  vendingMachine.resetMoneyInserted = function () {
    vendingMachine.moneyInserted = 0;
  };
  vendingMachine.reinitializeItems = function () {
    vendingMachine.items = {
      chips: { count: 5, price: 10 },
      bottle: { count: 2, price: 20 },
      Chocolate: { count: 10, price: 80 },
    };
  };

  vendingMachine.decreaseItemsCount = function (names) {
    names.map((name) => {
      vendingMachine.items[name].count = vendingMachine.items[name].count - 1;
    });
  };
  vendingMachine.isSoldOut = function () {
    return Object.values(this.items).every((item) => item.count === 0);
  };

  return vendingMachine;
};

const NoMoneyState = (machine) => {
  const name = "No Money State";

  function insertMoney(money) {
    machine.updatedMoneyInserted(money);
    return machine.hasMoneyState;
  }

  function selectItem(itemName) {
    console.log(`Cann't select item before entering money`);
    return this;
  }

  function dispence() {
    console.log(`Cann't dispence item before entering money`);
    return this;
  }
  function returnMoney() {
    console.log(`Cann't return money before entering money`);
    return this;
  }
  function refillItems() {
    machine.reinitializeItems();
    return this;
  }
  return { name, insertMoney, selectItem, dispence, returnMoney, refillItems };
};

const HasMoneyState = (machine) => {
  const name = "Has Money State";

  function insertMoney(money) {
    machine.updatedMoneyInserted(money);
    return this;
  }

  function selectItem(items) {
    if (!items) {
      console.log("----- Please provide items -------");
      return this;
    }
    let moneyNeeded = 0;
    items.map(({ name, count }) => {
      if (machine.items[name]) {
        if (machine.items[name].count >= count) {
          console.log(`------ ${count} ${name} selected ----------`);
          machine.selectedItems[name] = count;
          moneyNeeded += count * machine.items[name].price;
        } else {
          console.log(
            `------ Machine has only ${machine.items[name].count} ${name} ----------`
          );
        }
      } else {
        console.log(`Item:${name} not present in machine`);
      }
    });
    const moneyHave = machine.getMoneyInserted();
    if (moneyNeeded > moneyHave) {
      console.log(
        `Insufficient Money, Please Add ${
          moneyNeeded - moneyHave
        } more rupees to dispence items`
      );
      return this;
    }
    return machine.hasDispatchState;
  }

  function dispence() {
    console.log(`Cann't dispence item before selecting it`);
    return this;
  }
  function returnMoney() {
    const moneyStored = machine.getMoneyInserted();
    machine.resetMoneyInserted();
    console.log(`------ Returend ${moneyStored} to User`);
    return machine.noMoneyState;
  }
  function refillItems() {
    console.log(`Cann't refill machine while in process`);
    return this;
  }
  return { name, insertMoney, selectItem, dispence, returnMoney, refillItems };
};

const HasDispatchState = (machine) => {
  const name = "Has Dispatch State";
  function insertMoney(money) {
    console.log(`Cann't insert money while dispence`);
    return this;
  }

  function selectItem(itemName) {
    console.log(`Cann't select more item while dispence`);
    return this;
  }

  function dispence() {
    const names = Object.keys(machine.selectedItems);
    machine.decreaseItemsCount(names);

    // Calculate how much user spent
    let totalCost = 0;
    for (let name of names) {
      const count = machine.selectedItems[name];
      const price = machine.items[name].price;
      totalCost += count * price;
    }

    // Calculate leftover money
    const leftover = machine.moneyInserted - totalCost;

    machine.moneyInserted = 0;
    machine.selectedItems = {};

    console.log(`Items: ${names} dispence`);

    if (leftover > 0) {
      console.log(`Returning remaining ${leftover} rupees to user.`);
    }
    if (machine.isSoldOut()) {
      console.log(`All Items are sold out.`);
      return machine.soldOutState;
    }
    console.log(`machine goes to no money state`);
    return machine.noMoneyState;
  }
  function returnMoney() {
    console.log(`Cann't return money item while dispence`);
    return this;
  }
  function refillItems() {
    console.log(`Cann't refill machine while in process`);
    return this;
  }
  return { name, insertMoney, selectItem, dispence, returnMoney, refillItems };
};

const SoldOutState = (machine) => {
  const name = "Sold Out State";
  function insertMoney(money) {
    console.log(`Cann't insert money,All Items are sold out`);
    return this;
  }

  function selectItem(itemName) {
    console.log(`Cann't select item before entering money`);
    return this;
  }

  function dispence() {
    console.log(`Cann't dispence item before entering money`);
    return this;
  }
  function returnMoney() {
    console.log(`Cann't return money before entering money`);
    return this;
  }
  function refillItems() {
    machine.reinitializeItems();
    return this;
  }
  return { name, insertMoney, selectItem, dispence, returnMoney, refillItems };
};

const vendingMachine = VendingMachine();

vendingMachine.getAvialableItems();

vendingMachine.insertMoney(570);

vendingMachine.selectItem([
  { name: "bottle", count: 2 },
  { name: "chips", count: 3 },
]);
console.log(vendingMachine.selectedItems);

vendingMachine.dispence();

//----------------------------------------------------
//----------------------------------------------------
//----------------------------------------------------

// 16 Strategy Design Pattern in JavaScript ( Change way of doing runtime, like change sorting strategies,
//  change discount calculation way, change way to calculate distance btw 2 point)
// https://medium.com/@artemkhrenov/the-strategy-pattern-in-javascript-building-flexible-swappable-algorithms-022b8569ce00
// https://www.geeksforgeeks.org/system-design/strategy-method-javascript-design-pattern/

// change in runtime according to some data or something.

// Context ------> Contreat Strategies
const SortingStrategy = () => {
  let sortingStrategy;
  function setSortingStrategy(strategy) {
    sortingStrategy = strategy;
  }

  function sort(arr) {
    if (sortingStrategy) {
      sortingStrategy.sort(arr);
    }
  }

  return { setSortingStrategy, sort };
};

function QuickSort() {
  function sort(data) {
    console.log(
      `quickSort sorting is used to sort`,
      data.sort((a, b) => a - b)
    );
  }
  return { sort };
}

function BubbleSort() {
  function sort(data) {
    console.log(
      `bubbleSort sorting is used to sort`,
      data.sort((a, b) => a - b)
    );
  }
  return { sort };
}

function SelectionSort() {
  function sort(data) {
    console.log(
      `selectionSort sorting is used to sort`,
      data.sort((a, b) => a - b)
    );
  }
  return { sort };
}

const strategy = SortingStrategy();
const quickSort = QuickSort();
const bubbleSort = BubbleSort();
const selectionSort = SelectionSort();

strategy.setSortingStrategy(quickSort);
strategy.sort([123, 3434, 2, 434, 3121, 4, 12, 3, 321, 23, 112313]);

strategy.setSortingStrategy(bubbleSort);
strategy.sort([123, 3434, 2, 434, 3121, 4, 12, 3, 321, 23, 112313]);

strategy.setSortingStrategy(selectionSort);
strategy.sort([123, 3434, 2, 434, 3121, 4, 12, 3, 321, 23, 112313]);

// Context: DistanceCalculator
const DistanceCalculator = () => {
  let strategy;

  function setStrategy(newStrategy) {
    strategy = newStrategy;
  }

  function calculateDistance(pointA, pointB) {
    if (!strategy) {
      console.log("No distance strategy set.");
      return null;
    }
    return strategy.calculate(pointA, pointB);
  }

  return { setStrategy, calculateDistance };
};

// Concrete strategies
const EuclideanDistance = () => {
  function calculate(a, b) {
    const dist = Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2));
    console.log(`Euclidean distance: ${dist}`);
    return dist;
  }
  return { calculate };
};

const ManhattanDistance = () => {
  function calculate(a, b) {
    const dist = Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
    console.log(`Manhattan distance (grid style): ${dist}`);
    return dist;
  }
  return { calculate };
};

// Mock driving distance - e.g. via roads API
const DrivingDistance = () => {
  function calculate(a, b) {
    const dist =
      Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2)) * 1.3;
    console.log(`Approx Driving distance with factor: ${dist}`);
    return dist;
  }
  return { calculate };
};

const calculator = DistanceCalculator();

const pointA = { x: 10, y: 20 };
const pointB = { x: 13, y: 24 };

// Use Euclidean
calculator.setStrategy(EuclideanDistance());
calculator.calculateDistance(pointA, pointB);

// Now switch at runtime to Manhattan
calculator.setStrategy(ManhattanDistance());
calculator.calculateDistance(pointA, pointB);

// Now switch to Driving distance
calculator.setStrategy(DrivingDistance());
calculator.calculateDistance(pointA, pointB);

//----------------------------------------------------
//----------------------------------------------------
//----------------------------------------------------

// 17 Template Method/Design Pattern in JavaScript (Follow same steps or template)
// https://medium.com/@artemkhrenov/the-template-method-pattern-in-modern-javascript-building-flexible-workflows-with-a-solid-e640070ee436
// https://www.geeksforgeeks.org/system-design/template-method-javascript-design-patterns/

// Functional

// Template method logic — reusable for all payment types
function createPaymentProcessor({
  validateRequest,
  debitMoneyFromSender,
  creditMoneyToReceiver,
  sendSuccessMessage,
}) {
  return function processPayment(sender, receiver, amount) {
    try {
      const isValid = validateRequest(sender, receiver, amount);
      if (isValid) {
        debitMoneyFromSender(sender, amount);
        creditMoneyToReceiver(sender, receiver, amount);
        sendSuccessMessage(sender, receiver, amount);
      }
    } catch (e) {
      console.error("Error:", e.message);
    }
  };
}

// === Shared utility functions ===

function defaultDebit(account, money) {
  const senderBalance = Math.floor(Math.random() * (10000 - 1000 + 1)) + 1000;
  if (money > senderBalance) {
    console.log("Insufficient balance!!!!");
    throw new Error("Insufficient balance!!!!");
  }
  console.log(`Amount ${money} has been debited from ${account}`);
  console.log(`Net Balance: ${senderBalance - money}`);
}

function defaultCredit(sender, receiver, money) {
  console.log(
    `Amount ${money} has been credited to ${receiver} from ${sender}`
  );
}

function defaultSuccess(sender, receiver, amount) {
  console.log(`${sender} sent ₹${amount} to ${receiver}`);
}

// === OneToOne Payment ===

const oneToOnePayment = createPaymentProcessor({
  validateRequest: (sender, receiver, amount) => {
    if (!sender || !receiver || !amount) {
      console.log("Please provide all payment details");
      return false;
    }
    if (amount < 500) {
      console.log("Amount must be at least ₹500");
      return false;
    }
    return true;
  },
  debitMoneyFromSender: defaultDebit,
  creditMoneyToReceiver: defaultCredit,
  sendSuccessMessage: defaultSuccess,
});

// === Merchant Payment ===

const merchantPayment = createPaymentProcessor({
  validateRequest: (sender, receiver, amount) => {
    if (!sender || !receiver || !amount) {
      console.log("Please provide all payment details");
      return false;
    }
    if (amount < 1000) {
      console.log("Amount must be at least ₹1000 for merchant payments");
      return false;
    }
    return true;
  },
  debitMoneyFromSender: (account, money) => {
    const senderBalance = Math.floor(Math.random() * (10000 - 1000 + 1)) + 1000;
    console.log(`Amount ${money} has been debited from ${account}`);
    console.log(`Net Balance: ${senderBalance - money}`);
  },
  creditMoneyToReceiver: defaultCredit,
  sendSuccessMessage: defaultSuccess,
});

// === Usage ===

console.log("\n--- OneToOne Payment ---");
oneToOnePayment("Paras", "Paul", 1200);

console.log("\n--- Merchant Payment (invalid amount) ---");
merchantPayment("Paras", "Amazon", 800);

console.log("\n--- Merchant Payment (valid amount) ---");
merchantPayment("Paras", "Amazon", 1500);

// using classes

class StartPayment {
  validateRequest = function (sender, receiver, ammount) {};
  debitMoneyFromSender = function (account, money) {
    // const senderBalance = getSenderBalance()
    const senderBalance = Math.floor(Math.random() * (10000 - 1000 + 1)) + 1000;
    if (money > senderBalance) {
      console.log("Insufficient balance!!!!");
      throw new Error("Insufficient balance!!!!");
    } else {
      console.log(`Ammount ${money} has beed debited from ${account}`);
      console.log(`Net Balance: ${senderBalance - money}`);
    }
  };
  creditMoneyToReceiver = function (sender, receiver, money) {
    console.log(
      `Ammount ${money} has beed credited to ${receiver} account from ${sender}`
    );
  };
  sendSuccessMessage = function (senderAccount, receiverAccount, ammount) {
    console.log(
      `${senderAccount} send ${ammount} rupees to ${receiverAccount}`
    );
  };

  processPayment = function (sender, receiver, ammount) {
    try {
      const isValid = this.validateRequest(sender, receiver, ammount);
      if (isValid) {
        this.debitMoneyFromSender(sender, ammount);
        this.creditMoneyToReceiver(sender, receiver, ammount);
        this.sendSuccessMessage(sender, receiver, ammount);
      }
    } catch (e) {
      console.log(e);
    }
  };
}

class OneToOnePayment extends StartPayment {
  validateRequest = function (sender, receiver, ammount) {
    if (!sender) {
      console.log("please provide sender details");
      return false;
    }
    if (!receiver) {
      console.log("please provide receiver details");
      return false;
    }
    if (!ammount) {
      console.log("please provide ammount details");
      return false;
    }
    if (ammount < 500) {
      console.log("please provide ammount greater then 499");
      return false;
    }
    return true;
  };
}

class MerchentPayment extends StartPayment {
  validateRequest = function (sender, receiver, ammount) {
    if (!sender) {
      console.log("please provide sender details");
      return false;
    }
    if (!receiver) {
      console.log("please provide receiver details");
      return false;
    }
    if (!ammount) {
      console.log("please provide ammount details");
      return false;
    }
    if (ammount < 1000) {
      console.log("please provide ammount greater then 1000");
      return false;
    }
    return true;
  };

  debitMoneyFromSender = function (account, money) {
    const senderBalance = Math.floor(Math.random() * (10000 - 1000 + 1)) + 1000;
    const net = senderBalance - money;

    console.log(`Ammount ${money} has beed debited from ${account}`);
    console.log(`Net Balance: ${net}`);
  };
}

const oneToOnePayment1 = new OneToOnePayment();
const merchentPayment1 = new MerchentPayment();

oneToOnePayment1.processPayment("paras", "paul", 11500);
merchentPayment1.processPayment("paras", "paul", 500);

//----------------------------------------------------
//----------------------------------------------------
//----------------------------------------------------

// 18 Adapter Design Pattern in JavaScript (need a mediater between existing code and new api/library)
// like a mapper eg - our dropdown use {lable,value} patter but api give response in other formate so we create mappers
// to convert our data according to dropdown) - use when we want to use 2 things with different interfaces
// https://medium.com/@artemkhrenov/adapter-pattern-implementation-in-javascript-d6f9f396090b
// https://www.geeksforgeeks.org/system-design/adapter-method-javascript-design-patterns/

// Adaptor design pattern

// legacy code
function Logger() {
  return {
    logInfo: function (text) {
      console.log(`Info: ${text}`);
    },
    logError: function (text) {
      console.log(`Error: ${text}`);
    },
    logWarning: function (text) {
      console.log(`Warning: ${text}`);
    },
  };
}

// new code/library
function ThirdPartyLogger() {
  return {
    sendLog: function (type, text) {
      console.log(`Sending to remote: [${type.toUpperCase()}] ${text}`);
    },
  };
}

// Adaptor to use new code/library in lecary code
function LogAdaptor(logger) {
  return {
    logInfo: function (text) {
      logger.sendLog("info", text);
    },
    logError: function (text) {
      logger.sendLog("error", text);
    },
    logWarning: function (text) {
      logger.sendLog(`warning`, text);
    },
  };
}

function logging(logger) {
  logger.logInfo("Hi, This is Info");
  logger.logError("Hi, This is Error");
  logger.logWarning("Hi, This is Warning");
}

// old way
const oldLogger = Logger();
logging(oldLogger);

// new way using Adaptor
const thirdPartyLogger = ThirdPartyLogger();
const logger1 = LogAdaptor(thirdPartyLogger);

logging(logger1);

//----------------------------------------------------
//----------------------------------------------------
//----------------------------------------------------

// 19 Bridge Design Pattern in JavaScript (RemoteControl,)
// It's useful in frontend when rendering UI elements across platforms (native/web), or handling input devices.
// https://medium.com/@artemkhrenov/the-bridge-pattern-in-modern-javascript-separating-abstraction-from-implementation-ce8c896c747e
// https://www.geeksforgeeks.org/system-design/bridge-method-javascript-design-pattern/

// Bridge Design pattern

// implementation
function SonyTV() {
  return {
    open: function () {
      console.log("sony tv open!!!!");
    },
    close: function () {
      console.log("sony tv close!!!!");
    },
    changeChannel: function () {
      console.log("sony tv chanel changed!!!!");
    },
    changeVolume: function () {
      console.log("sony tv volume changed!!!!");
    },
    openNetflix: function () {
      console.log("sony tv opens netflix!!!!");
    },
  };
}

function LgTV() {
  return {
    open: function () {
      console.log("lg tv open!!!!");
    },
    close: function () {
      console.log("lg tv close!!!!");
    },
    changeChannel: function () {
      console.log("lg tv chanel changed!!!!");
    },
    changeVolume: function () {
      console.log("lg tv volume changed!!!!");
    },
    openNetflix: function () {
      console.log("lg tv opens netflix!!!!");
    },
  };
}

// abstractions
function remoteController(tv) {
  return {
    open: function () {
      tv.open();
    },
    close: function () {
      tv.close();
    },
    changeChannel: function () {
      tv.changeChannel();
    },
    changeVolume: function () {
      tv.changeVolume();
    },
  };
}

function advanceRemoteController(tv) {
  return {
    open: function () {
      tv.open();
    },
    close: function () {
      tv.close();
    },
    changeChannel: function () {
      tv.changeChannel();
    },
    changeVolume: function () {
      tv.changeVolume();
    },
    openNetflix: function () {
      tv.openNetflix();
    },
  };
}

const sonyTv = SonyTV();
const lgTv = LgTV();

const remote = remoteController(sonyTv);
remote.open();
remote.changeChannel();
// remote.openNetflix()

console.log("--------ADVACE REMOTE--------------");

const advanceRemote = advanceRemoteController(lgTv);
advanceRemote.open();
advanceRemote.changeChannel();
advanceRemote.openNetflix();

// using classes
// Implementation (TV interface)
class TV {
  open() {}
  close() {}
  changeChannel() {}
  changeVolume() {}
  openNetflix() {}
}

class SonyTV extends TV {
  open() {
    console.log("Sony TV is ON");
  }
  close() {
    console.log("Sony TV is OFF");
  }
  changeChannel() {
    console.log("Sony TV channel changed");
  }
  changeVolume() {
    console.log("Sony TV volume changed");
  }
  openNetflix() {
    console.log("Sony TV opening Netflix");
  }
}

class LgTV extends TV {
  open() {
    console.log("LG TV is ON");
  }
  close() {
    console.log("LG TV is OFF");
  }
  changeChannel() {
    console.log("LG TV channel changed");
  }
  changeVolume() {
    console.log("LG TV volume changed");
  }
  openNetflix() {
    console.log("LG TV opening Netflix");
  }
}

// Abstraction
class RemoteControl {
  constructor(device) {
    this.device = device;
  }

  open() {
    this.device.open();
  }

  close() {
    this.device.close();
  }

  changeChannel() {
    this.device.changeChannel();
  }

  changeVolume() {
    this.device.changeVolume();
  }
}

// Refined Abstraction
class AdvancedRemoteControl extends RemoteControl {
  openNetflix() {
    this.device.openNetflix();
  }
}

const sony = new SonyTV();
const lg = new LgTV();

const basicRemote = new RemoteControl(sony);
basicRemote.open();
basicRemote.changeChannel();

console.log("--------ADVANCED REMOTE-----------");

const advancedRemote = new AdvancedRemoteControl(lg);
advancedRemote.open();
advancedRemote.changeChannel();
advancedRemote.openNetflix();

//----------------------------------------------------
//----------------------------------------------------
//----------------------------------------------------

// 20 Decorator Design Pattern  in JavaScript (HOC in react)
// Coffee Machine, Pizza
// https://medium.com/@artemkhrenov/the-decorator-pattern-in-modern-javascript-adding-functionality-without-breaking-code-b43d9c237047
// https://www.geeksforgeeks.org/javascript/what-are-decorators-and-how-are-they-used-in-javascript/

class TextEditor {
  constructor() {
    this.text = "";
  }
  setText(text) {
    this.text = text;
  }
  getText() {
    return this.text;
  }
}

class TextDecorator {
  constructor(editor) {
    this.editor = editor;
  }
  getText() {
    return this.editor.getText();
  }
}

class BoldTextDecorator extends TextDecorator {
  getText() {
    console.log(this.editor.getText(), "is Bold");
  }
}

class ItalicTextDecorator extends TextDecorator {
  getText() {
    console.log(this.editor.getText(), "is Italic");
  }
}

class UnderlineTextDecorator extends TextDecorator {
  getText() {
    console.log(this.editor.getText(), "is underlined");
  }
}

const textEditor = new TextEditor();
textEditor.setText("Hi,I am Paras!!!");
console.log(textEditor.getText());

console.log("---------Added Bold Decorater----------");
const boldDecorator = new BoldTextDecorator(textEditor);
boldDecorator.getText();

console.log("---------Added Italic Decorater----------");
const italicDecorator = new ItalicTextDecorator(textEditor);
italicDecorator.getText();

console.log("---------Added Underline Decorater----------");
const underlineDecorator = new UnderlineTextDecorator(textEditor);
underlineDecorator.getText();

//----------------------------------------------------
//----------------------------------------------------
//----------------------------------------------------

// 21 Flyweight Design Pattern in JavaScript (memory optimisations)
// Games, text editer
// https://medium.com/@artemkhrenov/the-flyweight-pattern-in-modern-javascript-memory-optimization-for-large-scale-applications-fb651a5511a3
// https://www.geeksforgeeks.org/system-design/flyweight-design-pattern-javascript-design-pattern/

// normal
// class Person{
//   this.posX;
//   this.posY;
//   this.isWalking; // yes,no
//   this.gender; // male,female
//   this.age; // child,young,old
// }

class PersonFlyWeight {
  constructor(age, gender, isWalking) {
    this.isWalking = isWalking;
    this.gender = gender;
    this.age = age;
  }

  getIsWalking() {
    return this.isWalking;
  }
  getGender() {
    return this.gender;
  }
  getAge() {
    return this.age;
  }

  render(posx, posy) {
    console.log(
      `A ${this.age} ${this.gender} is ${
        this.isWalking ? "walking" : "standing"
      } at position x:${posx}, y:${posy}`
    );
  }
}

class PersonFlyWeightFactory {
  constructor() {
    this.flyweights = new Map();
  }

  createPerson(age, gender, isWalking) {
    const key = `${age}-${gender}-${isWalking}`;
    if (this.flyweights.has(key)) {
      return this.flyweights.get(key);
    }
    const newPerson = new PersonFlyWeight(age, gender, isWalking);
    const newKey = `${newPerson.getAge()}-${newPerson.getGender()}-${newPerson.getIsWalking()}`;
    this.flyweights.set(newKey, newPerson);
    return newPerson;
  }

  getCount() {
    return this.flyweights.size;
  }
}

const flyweightsPerson = new PersonFlyWeightFactory();
const person1 = flyweightsPerson.createPerson("young", "male", "yes");
person1.render(12, 34);

console.log("-----------------------");

const person2 = flyweightsPerson.createPerson("old", "male", "no");
person2.render(34, 23);

console.log("-----------------------");

const person3 = flyweightsPerson.createPerson("child", "female", "no");
person3.render(12, 35);

console.log("-----------------------");

const person4 = flyweightsPerson.createPerson("young", "male", "yes");
person4.render(45, 12);
console.log("-----------------------");
console.log(`No. of flyweights object:${flyweightsPerson.getCount()}`);

//----------------------------------------------------
//----------------------------------------------------
//----------------------------------------------------

// 22 Facade Design Pattern in JavaScript(hide complex implementation with 1 facade layer)
// Order submit - expose 1 api which internally call multiple apis to handle it,
// https://medium.com/@artemkhrenov/the-facade-pattern-in-modern-javascript-simplifying-complex-systems-df4de098529b
// https://www.geeksforgeeks.org/system-design/facade-design-patterns-javascript-design-pattern/

// Memory optimization in rendering thousands of repeating UI elements (e.g., virtualized list).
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

//----------------------------------------------------
//----------------------------------------------------
//----------------------------------------------------

// 23 Factory/Abstract Factory Design Pattern in JavaScript
// when want to seperate the object creation logic from business logic
// https://www.geeksforgeeks.org/system-design/factory-method-in-javascript-design-pattern/

class Button {
  render() {}
}
class TextField {
  render() {}
}
class Dropdown {
  render() {}
}

class LightThemeButton extends Button {
  render() {
    console.log(`this is a light theme button`);
  }
}

class LightThemeTextField extends TextField {
  render() {
    console.log(`this is a light theme textField`);
  }
}

class LightThemeDropdown extends Dropdown {
  render() {
    console.log(`this is a light theme dropdown`);
  }
}

class DarkThemeButton extends Button {
  render() {
    console.log(`this is a dark theme button`);
  }
}

class DarkThemeTextField extends TextField {
  render() {
    console.log(`this is a dark theme textField`);
  }
}

class DarkThemeDropdown extends Dropdown {
  render() {
    console.log(`this is a dark theme dropdown`);
  }
}

class ThemeFactory {
  createButton() {}
  createDropdown() {}
  createTextField() {}
}

class LightThemeFactory extends ThemeFactory {
  createButton() {
    return new LightThemeButton();
  }
  createDropdown() {
    return new LightThemeDropdown();
  }
  createTextField() {
    return new LightThemeTextField();
  }
}

class DarkThemeFactory extends ThemeFactory {
  createButton() {
    return new DarkThemeButton();
  }
  createDropdown() {
    return new DarkThemeDropdown();
  }
  createTextField() {
    return new DarkThemeTextField();
  }
}

class FactoryGenerator {
  genetate(theme) {
    if (theme === "dark") {
      return new DarkThemeFactory();
    }
    return new LightThemeFactory();
  }
}

const theme = new FactoryGenerator();
const lightTheme = theme.genetate("light");
const ligntBtn = lightTheme.createButton();
const ligntDropdown = lightTheme.createDropdown();
const ligntTextfield = lightTheme.createTextField();
ligntBtn.render();
ligntDropdown.render();
ligntTextfield.render();

console.log("--------------------");

const darkTheme = theme.genetate("dark");
const darkBtn = darkTheme.createButton();
const darkDropdown = darkTheme.createDropdown();
const darkTextfield = darkTheme.createTextField();
darkBtn.render();
darkDropdown.render();
darkTextfield.render();
