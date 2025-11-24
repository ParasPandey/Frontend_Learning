// 21 Flyweight Design Pattern in JavaScript (memory optimisations)
// Games, text editer
// https://medium.com/@artemkhrenov/the-flyweight-pattern-in-modern-javascript-memory-optimization-for-large-scale-applications-fb651a5511a3
// https://www.geeksforgeeks.org/system-design/flyweight-design-pattern-javascript-design-pattern/

// The Flyweight design pattern is a structural design pattern aimed at minimising memory usage by sharing
//  as much data as possible with similar objects. It is especially useful in scenarios where a large number of objects
//  need to be created, leading to high memory consumption. Instead of creating a new object for each instance,
//  the Flyweight pattern reuses existing objects that share the same state.

// use to save memory ->  optimizes memory usage

// intrisic properties -> which have single or limited values
// extrisic properties -> which can have multiple values

// USECASE ->
// Imagine a graphical user interface (GUI) application where multiple icons of different types
//  (e.g., file icons, folder icons) need to be displayed on a screen. Each icon type has a specific appearance and behavior,
//  such as different images and positions on the screen. However, displaying numerous icons of the same type can consume
//  significant memory if each icon object stores its unique properties independently.

//  Memory optimization in rendering thousands of repeating UI elements (e.g., virtualized list).

// Interview Q: How would you optimize a UI rendering 10,000 rows with repeated components like icons or checkboxes?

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
