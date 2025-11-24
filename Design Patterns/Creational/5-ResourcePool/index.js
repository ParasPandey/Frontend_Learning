// Resource pool design pattern in JavaScript
// https://learnersbucket.com/examples/interview/resource-pool-design-pattern-in-javascript/

// Object pool, also known as resource pool, is a design pattern in which, when an object is requested,
//  it is returned from the pool of available objects; if the object is not available, it will be created.
//Objects whose work is done can be released back to the pool so that they can be returned.

// Why a resource pool?
// Each programming language uses a resource (memory) to function, and every object or variable defined consumes memory,
//  so it is important to manage the memory properly to make the application's performance efficient.
// When initializing a class instance is expensive, there is a high rate of class instantiation,
//  and there are few instantiations in use at any given time, object pooling can result in significant performance gains.

// How does a resource pool work?

// Imagine you are running the resource department in an organization. For a new employee, when they seek items (objects),
//  you first check all the available items in the inventory; if they are available, you provide them to the employee;
//  otherwise, you procure new items in your inventory in case of shortage and then give them to the employees,
// making an entry into the inventory; similarly, when the employee leaves the organization,

// Use-case: Reusing DOM nodes or canvas objects for performance (e.g., animation/game engines).

// Interview Q: When would it make sense to reuse component instances instead of destroying and re-creating them?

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

// Resourse Pool

// APPROACH 1 : Increase the Pool size

// https://egghead.io/blog/object-pool-design-pattern

class ResoursePoolMember {
  constructor(data) {
    this.data = data;
    this.available = true;
  }
}

const INCREAMENT_PERCENTAGE = 50;
const MIN_RESOURSE_AVAILABLE_PERCENTAGE = 10;

class ResoursePool {
  constructor(createFunc, resetFunc, initial = 1000) {
    this.createFunc = createFunc;
    this.resetFunc = resetFunc;
    this.freeElements = 0;
    this.freeIndex = 0;
    this.poolArr = new Array(initial).fill(0).map(() => this.createElement());
  }

  createElement() {
    const data = this.resetFunc(this.createFunc());
    this.freeElements++;
    return new ResoursePoolMember(data);
  }

  getElement() {
    if (
      Math.ceil(
        (this.poolArr.length * MIN_RESOURSE_AVAILABLE_PERCENTAGE) / 100
      ) >= this.freeElements
    ) {
      const newPoolNo = Math.ceil(
        (this.poolArr.length * INCREAMENT_PERCENTAGE) / 100
      );
      this.freeElements += newPoolNo;
      this.poolArr = [
        ...this.poolArr,
        ...new Array(newPoolNo).fill(0).map(() => this.createElement()),
      ];
    }
    // for (let i = 0; i < this.poolArr.length; i++) {
    //   if (this.poolArr[i].available) {
    //     this.poolArr[i].available = false;
    //     this.freeElements--;

    //     return this.poolArr[i];
    //   }
    // }
    this.freeElements--;
    const freeElement = this.poolArr[this.freeIndex];
    this.poolArr[this.freeIndex++].available = false;
    return freeElement;
  }
  // releases an element
  releaseElement(element) {
    element.available = true;
    this.freeElements++;
    this.resetFunc(element.data);
  }
}

const createFunc = () => {
  return { counter: 0 };
};

const resetFunc2 = (poolObj) => {
  poolObj.counter = 0;

  return poolObj;
};

const resoursePool = new ResoursePool(createFunc, resetFunc2, 5);

// console.log(resoursePool.freeElements)

const pool1 = resoursePool.getElement();
const pool2 = resoursePool.getElement();
// console.log(pool1)
// console.log(pool2)
resoursePool.getElement();
resoursePool.getElement();
resoursePool.getElement();
// console.log(resoursePool.freeElements)
// resoursePool.releaseElement(pool1)
// console.log(resoursePool.getElement())
console.log(resoursePool.poolArr);

// APPROACH 2 : Using doubly Linked List to increase the size of pool

const INCREASE_PERCENT = 50;
const THRESHOLD_PERCENT = 10;

class ResourcePoolMember {
  previousElement = null;
  nextElement = null;
  free = true;
  constructor(data) {
    this.data = data;
  }
}

class ResourcePool {
  poolArray = [];
  freeElements = 0;
  nextFree = null;
  lastFree = null;
  resetFunction = () => {};
  creatorFunc = () => {};
  constructor(creatorFunc, resetFunction = (any) => any, size = 1000) {
    this.resetFunction = resetFunction;
    this.creatorFunc = creatorFunc;
    for (let i = 0; i < size; i++) {
      this.createElement();
    }
    this.nextFree = this.poolArray[0];
  }

  createElement() {
    this.freeElements++;
    const data = this.resetFunction(this.creatorFunc());
    const newResourcePoolMember = new ResourcePoolMember(data);
    this.poolArray.push(newResourcePoolMember);
    if (!this.lastFree) {
      this.lastFree = newResourcePoolMember;
    } else {
      this.linkElement(newResourcePoolMember);
    }
    return newResourcePoolMember;
  }

  linkElement(element) {
    element.previousElement = this.lastFree;
    this.lastFree.nextElement = element;
    this.lastFree = element;
  }

  unlinkFirstElement(element) {
    this.nextFree = element.nextElement;
    this.nextFree.previousElement = null;
    element.nextElement = this.previousElement = null;
  }

  catchElement(element) {
    element.free = false;
    this.freeElements--;
    if (this.freeElements / this.poolArray.length < THRESHOLD_PERCENT / 100) {
      const increaseSize = Math.round(
        (INCREASE_PERCENT * this.poolArray.length) / 100
      );
      for (let i = 0; i < increaseSize; i++) {
        this.createElement();
      }
      this.freeElement += increaseSize;
    }
  }

  getElement() {
    const availableElement = this.nextFree;
    this.unlinkFirstElement(availableElement);
    this.catchElement(availableElement);
    return availableElement;
  }

  setElementAsFree(element) {
    element.free = true;
    this.linkElement(element);
    this.freeElements++;
  }

  releaseElement(element) {
    this.setElementAsFree(element);
    this.resetFunction(element.data);
  }
}
