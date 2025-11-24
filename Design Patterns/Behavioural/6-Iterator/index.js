// 8 Iterator design pattern in JavaScript
// https://learnersbucket.com/examples/interview/iterator-design-pattern-in-javascript/

// The Iterator design pattern is a behavioral design pattern that provides a way to access the elements
//  of an aggregate object (like a list) sequentially without exposing its underlying representation.
//  It defines a separate object, called an iterator, which encapsulates the details of traversing the elements
//  of the aggregate, allowing the aggregate to change its internal structure without affecting the way its elements
//  are accessed.

// Use-case: Pagination or infinite scroll — iterating over collections without exposing underlying structure.

// Interview Q: How would you design an API wrapper to iterate over paginated responses cleanly in the frontend?

// DESIGN PATTERN

// concreate Iterators
function ListIterator(enumerater) {
  let index = 0;
  return {
    hasNext: function () {
      return index < enumerater.length;
    },

    next: function () {
      if (this.hasNext()) {
        return {
          value: enumerater[index++],
          done: index >= enumerater.length,
        };
      } else {
        return {
          value: undefined,
          done: true,
        };
      }
    },
  };
}

// concreate Iterators
function ObjectIterator(enumerater) {
  let index = 0;
  const entries = Object.keys(enumerater);
  return {
    hasNext: function () {
      return index < entries.length;
    },

    next: function () {
      if (this.hasNext()) {
        return {
          value: enumerater[entries[index++]],
          done: index >= entries.length,
        };
      } else {
        return {
          value: undefined,
          done: true,
        };
      }
    },
  };
}

class IteratorManager {
  constructor(enumerater) {
    this.enumerater = enumerater;
  }

  createObjectIterator() {
    return ObjectIterator(this.enumerater);
  }

  createListIterator() {
    return ListIterator(this.enumerater);
  }
}

const manager = new IteratorManager({ name: "paras", age: 12, job: "dev" });
const iterator1 = manager.createObjectIterator();
console.log(iterator1.next());
console.log(iterator1.next());
console.log(iterator1.next());
console.log(iterator1.next());

// ------------------------------------------------------
// ITERATOR IN JAVASCRIPT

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

// USING GENERATION FUNCTION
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
