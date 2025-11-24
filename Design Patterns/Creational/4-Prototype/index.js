// Prototype design pattern in JavaScript
// https://learnersbucket.com/examples/javascript/prototype-design-pattern-in-javascript/

// The prototype pattern is a creational design pattern which is required when object creation is a time-consuming,
// and costly operation, so we create objects with the existing object itself to by copying the existing ones.
// The newly copied object may change the same properties only if required.
// This approach saves costly resources and time, especially when object creation is a heavy process.
// One of the best available ways to create an object from existing objects is the clone() method.
// Clone is the simplest approach to implementing a prototype pattern. However, it is your call to decide how to copy existing objects based on your business model.

// Use-case: Cloning complex objects without knowing exact classes (less useful in modern JS).

// Interview Q: How does JavaScript’s prototypal inheritance relate to the Prototype design pattern?

// prototype
class IPrototype {
  clone() {}
}

class Button extends IPrototype {
  constructor(size, color, bgColor, padding, margin) {
    // first connect to db and do some heavy operation
    // simultaing using promise
    super();
    new Promise((resolve, reject) => {
      setTimeout(() => resolve("Yes"), 2000);
    });
    this.size = size;
    this.color = color;
    this.bgColor = bgColor;
    this.padding = padding;
    this.margin = margin;
  }

  // copy constructor but js doesn't support it
  // constructor(Button other){
  //   size = other.size
  //   color = other.color
  //   bgColor = other.bgColor
  //   padding = other.padding
  //   margin = other.margin
  // }
  // clone(){
  //   return new Button(this)
  // }

  // so use this way to do it
  clone() {
    return new Button(
      this.size,
      this.color,
      this.bgColor,
      this.padding,
      this.margin
    );
  }

  // define setter for others also
  setSize(size) {
    this.size = size;
  }

  draw() {
    console.log(`Drawing button with:`);
    console.log(`Size: ${this.size}`);
    console.log(`Color: ${this.color}`);
    console.log(`Background Color: ${this.bgColor}`);
    console.log(`Padding: ${this.padding}`);
    console.log(`Margin: ${this.margin}`);
  }
}

const button = new Button(16, "black", "white", 10, 10);
button.draw();

console.log("-------------------------");

const btn2 = button.clone();
btn2.draw();

// IN Javascript we already have prototype and it uses prototype pattern
//like if we create a new obj with using new keywork like create directly const obj = {}, in object we still have prototype
// object which have all the properties of Object class

// on in js we use prototype pattern like we have 2 instance of a class Circle let say obj1 and obj2.
// And Class in inherited from IPrototype. if I define a new method paint() in prototype of class IPrototype after creating the obj1 and obj2 object then also
// both the objects can access the paint method.

Array.prototype.append = function (str) {
  return this.map((e) => `${str} ${e}`);
};

const arr = [1, 2, 3, 4, 5];

console.log(arr.append("Hello"));
// Array(5) [ "Hello 1", "Hello 2", "Hello 3", "Hello 4", "Hello 5" ]
