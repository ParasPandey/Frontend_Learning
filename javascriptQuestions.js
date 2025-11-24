// https://codesandbox.io/p/sandbox/javascript-forked-xf5hq8

// 1 Remove cycle from the object
function removeCycles() {
  let seen = new WeakSet();
  return (key, value) => {
    if (typeof value === "object" && value !== null) {
      if (seen.has(value)) {
        return undefined;
      }
      seen.add(value);
    }
    return value;
  };
}

function removeCycles1(obj) {
  const seen = new WeakSet();

  (function IterateObj(obj) {
    seen.add(obj);
    for (let key in obj) {
      if (obj.hasOwnProperty(key)) {
        if (typeof obj[key] === "object" && obj[key] !== null) {
          if (seen.has(obj[key])) {
            delete obj[key];
          } else {
            IterateObj(obj[key]);
          }
        }
      }
    }
  })(obj);
  return obj;
}

// INPUT
let a = {};
a.b = { a };
// console.log(JSON.parse(JSON.stringify(a, removeCycles())));
// removeCycles1(a);

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 2 - Polyfill for getElementsByStyle()
function getElementByStyle(property, value) {
  const temp = document.createElement("div");
  temp.style[property] = value;
  document.body.appendChild(temp);
  const computedValue = getComputedStyle(temp)[property];
  document.body.removeChild(temp);

  const elements = document.getElementsByTagName("*") || [];
  const matches = [];
  for (let i = 0; i < elements.length; i++) {
    const computerStyles = getComputedStyle(elements[i]);
    if (computerStyles[property] === computedValue) {
      matches.push(elements[i]);
    }
  }
  return matches;
}
// console.log(getElementsByStyle("color", "ffffff"));

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 3 - CURRYING (TYPE 1)

function carriedSum() {
  let result = 0;
  return function (args) {
    return (result += args);
  };
}

// const sum = carriedSum();
// console.log(sum(1)); //1
// console.log(sum(2)); //3
// console.log(sum(3)); //6
// console.log(sum(4)); //10
// console.log(sum(5)); //15

const carriedSum2 = () => {
  let total = 0;
  return function (...args) {
    for (let arg of args) {
      total += Number(arg);
    }
    return total;
  };
};

// const sum = carriedSum2();
// console.log(sum(1, 2, 3)); // 6
// console.log(sum(4)); // 10
// console.log(sum(5)); //15

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 4 - Currying (Type 2)

function curriedSum(...args) {
  let result = [...args];
  if (args.length === 0) {
    return 0;
  }
  // const curry =  function(...args2) {
  return function curry(...args2) {
    if (args2.length === 0) {
      return result.reduce((a, b) => a + b, 0);
    }
    result.push(...args2);
    return curry;
  };
}

const carriedSumV2 = (...args) => {
  let total = 0;

  for (let arg of args) {
    total += arg;
  }
  return function currying(...args2) {
    if (args2.length > 0) {
      for (let arg2 of args2) {
        total += arg2;
      }
      return currying;
    }
    return total;
  };
};

// console.log(curriedSum(1, 1, 1)(2)(3)(4)(5)());

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 5 - Currying (TYPE 3)

function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn(...args);
    }
    return function (...args2) {
      return curried(...args, ...args2);
    };
  };
}
function sum(a, b, c, d) {
  return a + b + c + d;
}

// const curriedSum = curry(sum);
// console.log(curriedSum(1, 2, 3, 4, 5)); // 10
// console.log(curriedSum(1)(2, 3)(4, 5)); // 10
// console.log(curriedSum(1)(2)(3)(4));

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 6 - Implement an engine that process async callbacks

class AsyncCallbackEngine {
  constructor() {
    this.queue = [];
    this.isProcessing = false;
  }

  add(task) {
    if (typeof task !== "function") {
      throw new Error(
        "Task must be a function returning a Promise or using async logic"
      );
    }
    this.queue.push(task);
    this._process();
  }

  async _process() {
    if (this.isProcessing) return;
    this.isProcessing = true;

    while (this.queue.length > 0) {
      const task = this.queue.shift();

      try {
        await task();
      } catch (err) {
        console.log("something went wrong");
      }
    }
    this.isProcessing = false;
  }
}

const engine = new AsyncCallbackEngine();
// engine.add(async () => {
//   console.log("Task 1 started");
//   await new Promise((resolve) => setTimeout(resolve, 3000));
//   console.log("Task 1 done");
// });

// engine.add(async () => {
//   console.log("Task 2 started");
//   await new Promise((resolve) => setTimeout(resolve, 500));
//   console.log("Task 2 done");
// });

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 7 - Create analytics SDK ( Swiggy) frontend interview question

// Send each event after a delay of 1 second and this logging fails every n % 5 times.
// Send the next event only after the previous one resolves.
// When the failure occurs attempt a retry.

const SDK = function () {
  this.queue = [];
  this.counter = 1;

  this.add = function (event) {
    this.queue.push(event);
  };

  this.wait = (event) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (this.counter % 5 === 0) {
          reject();
        } else {
          resolve(event);
        }
      }, 1000);
    });
  };

  this.sendAnalyticsEvent = async function () {
    if (this.queue.length === 0) {
      return;
    }
    const current = this.queue.shift();
    try {
      await this.wait(current);

      console.log("Logged event: ", current);
      this.counter++;
    } catch (e) {
      console.log("-----------------");
      console.log("Failed event: ", current);
      console.log("Retrying event: ", current);
      this.queue.unshift(current);
      this.counter = 1;
    } finally {
      this.sendAnalyticsEvent();
    }
  };
};

const sdk = new SDK();
// sdk.add("event 1");
// sdk.add("event 2");
// sdk.add("event 3");
// sdk.add("event 4");
// sdk.add("event 5");
// sdk.add("event 6");
// sdk.add("event 7");
// sdk.add("event 8");
// sdk.add("event 9");
// sdk.add("event 10");
// sdk.add("event 11");
// sdk.add("event 12");
// sdk.add("event 13");
// sdk.add("event 14");
// sdk.add("event 15");
// sdk.sendAnalyticsEvent();

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 8 - Implement clearAllTimeout

const timeoutIds = [];
const timeout = () => {
  const id1 = setTimeout(() => {
    console.log("timmer count 1 ");
  }, 0);
  const id2 = setTimeout(() => {
    console.log("timmer count 1 ");
  }, 0);
  const id3 = setTimeout(() => {
    console.log("timmer count 1 ");
  }, 0);
  timeoutIds.push(id1);
  timeoutIds.push(id2);
  timeoutIds.push(id3);
};

// better way

const timmer = {
  timerIds: [],
  SetTimeout: function (callback, delay) {
    const id = setTimeout(callback, delay);
    this.timerIds.push(id);
  },
  clearAllTimeout: function () {
    while (this.timerIds.length) {
      let id = this.timerIds.pop();
      clearTimeout(id);
      console.log(`cleared timer with id:${id}`);
    }
  },
};
// timmer.SetTimeout(() => console.log("callback 1 done"), 1000);
// timmer.SetTimeout(() => console.log("callback 2 done"), 1500);
// timmer.SetTimeout(() => console.log("callback 3 done"), 2000);
// timmer.SetTimeout(() => console.log("callback 4 done"), 500);

// setTimeout(() => {
//   timmer.clearAllTimeout();
// }, 900);

timeout();
// window.clearAllTimeout = (timeoutIds) => {
//   while (timeoutIds.length > 0) {
//     const timerId = timeoutIds.pop();
//     clearTimeout(timerId);
//     console.log("timmer cleared with Id: ", timerId);
//   }
// };

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 9 - Write function that filters an object of arrays based on another object of arrays.
const source = {
  fruits: ["apple", "banana", "cherry", "date"],
  colors: ["red", "blue", "green"],
  cars: ["ford", "tesla", "bmw"],
};

const reference = {
  fruits: ["banana", "date"],
  colors: ["green", "yellow"],
};

const filterObjectByReference = (source, reference) => {
  const filteredAns = {};
  const refKeys = Object.keys(reference);
  const sourceKeys = Object.keys(source);
  for (let key of refKeys) {
    if (sourceKeys.includes(key)) {
      const filter = reference[key].filter((data) =>
        source[key].includes(data)
      );
      filteredAns[key] = filter;
    }
  }
  return filteredAns;
};

function filterObjectByReference2(source, ref) {
  let result = {};
  let refKeys = Object.keys(ref);
  for (let key of refKeys) {
    if (source.hasOwnProperty(key)) {
      let val = ref[key].filter((val) => source[key].includes(val));
      result[key] = val;
    }
  }
  return result;
}

// const filtered = filterObjectByReference(source, reference);

// console.log(filtered);

/*
filtered = {
  fruits: ['banana', 'date'],
  colors: ['green']
}
*/

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 10 - Optimised function that filters an object of arrays based on another object of arrays
const OptimisedfilterObjectByReference = (source, reference) => {
  const filteredAns = {};
  const sourceKeys = new Set(Object.keys(source));
  for (const key in reference) {
    if (sourceKeys.has(key)) {
      const sourceSet = new Set(source[key]);
      filteredAns[key] = reference[key].filter((item) => sourceSet.has(item));
    }
  }
  return filteredAns;
};

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 11 - Write a function to implement Array.flat()

const arr = [1, 2, 3, [1, 2], [1, [2, [3]]]];

const flatArray = (arr, depth = 0) => {
  const result = [];
  for (let val of arr) {
    if (Array.isArray(val) && depth > 0) {
      result.push(...flatArray(val, depth - 1));
    } else {
      result.push(val);
    }
  }

  return result;
};
// console.log(flatArray(arr, 2));

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 12 - JSON TO HTML
const { JSDOM } = require("jsdom");
const { document } = new JSDOM(`<!DOCTYPE html><body></body>`).window;

const json = {
  tag: "div",
  attributes: {
    class: "container",
  },
  children: [
    {
      tag: "h1",
      children: [
        {
          tag: "p",
          children: ["Title"],
        },
      ],
    },
    {
      tag: "p",
      children: ["This is a paragraph."],
    },
  ],
};

const JSONTOHTML = (json) => {
  const head = document.createElement(json.tag);
  for (let key in json.attributes) {
    head.setAttribute(key, json.attributes[key]);
  }

  function appendChildren(parent, children) {
    for (let child of children) {
      if (typeof child === "string") {
        const element = document.createTextNode(child);
        parent.appendChild(element);
        // parent.textContent = child;
      } else {
        const element = document.createElement(child.tag);
        for (let key in child.attributes) {
          element.setAttribute(key, json.attributes[key]);
        }
        if (child.children) {
          appendChildren(element, child.children);
        }
        parent.appendChild(element);
      }
    }
  }
  if (json.children) {
    appendChildren(head, json.children);
  }

  return head;
};

// console.log("html", JSONTOHTML(json));

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// Polyfill for classNames function in React

function ClassNames(...args) {
  let classNames = [];

  function checkForClasses(args) {
    for (let i = 0; i < args.length; i++) {
      if (typeof args[i] === "string" || typeof args[i] === "number") {
        args[i] && classNames.push(String(args[i]));
      } else if (Array.isArray(args[i])) {
        console.log("yes", args[i]);
        checkForClasses(args[i]);
      } else if (typeof args[i] === "object") {
        for (let key in args[i]) {
          if (args[i][key]) {
            classNames.push(key);
          }
        }
      }
    }
  }
  checkForClasses(args);

  return classNames.join(" ");
}

// const classes = ClassNames("foo", { bar: true, duck: false }, "baz", {
//   quux: true,
// }); // => 'foo bar baz quux'
// console.log(classes);

// const arr1 = ["b", { c: true, d: false }];
// let buttonType = "primary";
// console.log(ClassNames(null, false, "bar", undefined, 0, 1, { baz: null }, "")); // => 'bar 1'); // => 'a b c

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 13 Write a function to implement Test() and expect() as in Jest

function test(desc, callback) {
  try {
    callback();
    console.log("Testcase passed:", desc);
  } catch (error) {
    console.log("Testcase failed:", desc);
    console.log(error.message);
  }
}

function expect(received) {
  function toEqual(expected) {
    if (received !== expected) {
      throw new Error(`expected ${expected},but received ${received} `);
    }
  }

  function toBeTruthy() {
    if (!received) {
      throw new Error(`Expected value to be truthy but received ${received}`);
    }
  }

  function toBeFalsy() {
    if (received) {
      throw new Error(`Expected value to be falsy but received ${received}`);
    }
  }

  function toBeInDocument() {
    if (!(received instanceof Element)) {
      throw new Error(`Expected an Element, but received: ${received}`);
    }

    if (!document.body.contains(received)) {
      throw new Error(`Element is not in document`);
    }
  }

  return { toEqual, toBeFalsy, toBeInDocument, toBeTruthy };
}

function testCase() {
  expect(5).toEqual(3);
}

function testCase2() {
  expect(null).toBeFalsy();
}

function testCase3() {
  expect(5).toBeTruthy();
}

// test("Number should equal to 5", testCase);
// test("Number should falsy", testCase2);
// test("Number should truthy", testCase3);

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 14  Promise.all() polyfill return all promises if all fulfilled else return failed if any
let promises = [];
let p1 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("1st promise resolved");
  }, 5000);
});
promises.push(p1);
let p2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("2nd promise resolved");
  }, 10000);
});
promises.push(p2);
let p3 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("3rd promise resolved");
  }, 0);
});
promises.push(p3);

async function all(promises) {
  return new Promise((resolve, reject) => {
    if (promises.length === 0) {
      return resolve([]);
    }
    let result = [];
    let counter = 0;
    promises.forEach((promise, index) => {
      Promise.resolve(promise)
        .then((val) => {
          // to maintain order
          result[index] = val;
          counter++;
          if (counter === promises.length) {
            resolve(result);
          }
        })
        .catch(reject);
    });
  });
}

all(promises)
  .then((results) => {
    console.log("All done:", results);
  })
  .catch((err) => {
    console.error("Promise failed:", err);
  });

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 15  Promise.race() polyfill - return the 1st promise either it is resolve or reject(it is a race)

function race(promises) {
  return new Promise((resolve, reject) => {
    if (promises.length === 0) return resolve([]);
    promises.forEach((promise) => {
      // can do this way but may got race problem here
      // Promise.resolve(promise).then((val)=> resolve(val))
      // .catch(reject)

      // promise.then(onFulfilled, onRejected);
      Promise.resolve(promise).then(resolve, reject);
      // Promise.resolve(promise).then(val =>resolve(val),err=>reject(err));
    });
  });
}

race(promises)
  .then((results) => {
    console.log("All done:", results);
  })
  .catch((err) => {
    console.error("Promise failed:", err);
  });

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 16  Promise.any() polyfill - returns the first fulfilled promise.
//  It returns a rejected value when all of the promises in the array reject or if the array is empty.
// return reject promises containing all reasons of rejection

function any(promises) {
  return new Promise((resolve, reject) => {
    if (promises.length === 0) return reject("All Promises reject");
    let failedCounter = 0;
    const rejectResult = [];
    promises.forEach((promise, index) => {
      Promise.resolve(promise).then(
        (val) => resolve(val),
        (error) => {
          rejectResult[index] = error;
          failedCounter++;
          if (failedCounter === promises.length) {
            // not necessary
            reject(
              new AggregateError(rejectResult, "All promises were rejected")
            );
            // we can just do this also
            // reject(rejectResult);
          }
        }
      );
    });
  });
}

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 17  Promise.allSettled() polyfill -  it waits for all promises to settle, providing information about each one.

function allSettled(promises) {
  return new Promise((resolve, reject) => {
    if (promises.length === 0) return reject("All Promises reject");
    const result = [];
    let counter = 0;
    promises.forEach((promise, index) => {
      Promise.resolve(promise)
        .then((val) => {
          result[index] = { status: "fulfilled", value: val };
          counter++;
        })
        .catch((err) => {
          result[index] = { status: "rejected", reason: err };
          counter++;
        })
        .finally(() => {
          if (counter === promises.length) {
            resolve(result);
          }
        });
    });
  });
}

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 18  Promise.finally() polyfill - finally() adds a handler that runs after the promise is settled,
//  whether it's fulfilled or rejected.

Promise.prototype.myFinally = function (onFinally) {
  let p = this.constructor;

  return this.then(
    (value) => p.resolve(onFinally()).then(() => value),
    (reason) =>
      p.resolve(onFinally()).then(() => {
        throw reason;
      })
  );
};

Promise.allSettled(promises)
  .myFinally(() => console.log("cleanup"))
  .then((results) => {
    console.log("All done:", results);
  })
  .catch((err) => {
    console.error("Promise failed:", err);
  });

//19 -  Execute promises in Series

// just for this question
// let promises = [];
// let p1 = () =>
//   new Promise((resolve, reject) => {
//     setTimeout(() => {
//       reject("1st promise reject");
//     }, 4000);
//   });
// promises.push(p1);
// let p2 = () =>
//   new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve("2nd promise resolved");
//       // console.log('2nd promise resolved')
//     }, 5000);
//   });
// promises.push(p2);
// let p3 = () =>
//   new Promise((resolve, reject) => {
//     setTimeout(() => {
//       reject("3rd promise reject");
//       // console.log('3rd promise resolved')
//     }, 1320);
//   });
// promises.push(p3);

// or else do this
// promises.push(p3.catch((e) => e));

async function PromiseSeries(promises) {
  const result = [];
  for (let i = 0; i < promises.length; i++) {
    try {
      console.log("Promise: ", i + 1, " is waiting");
      const p = await promises[i]();
      console.log("Promise: ", i + 1, " is fulfilled");
      result.push({ type: "fulfilled", value: p });
    } catch (err) {
      console.log("Promise: ", i + 1, " is rejected");
      result.push({ type: "rejected", reason: err });
    }
  }
  return result;
}

PromiseSeries(promises)
  .then((results) => {
    console.log("All done:", results);
  })
  .catch((err) => {
    console.error("Promise failed:", err);
  });

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 19 Execute promises with the Priority
// Given a list of promises and their priorities,
// call them parallelly and resolve with the value of the first promise with the most priority.
// If all the promises fail then reject with a custom error.

function resolvePromisesWithPriority(promises) {
  promises.sort((a, b) => a.priority - b.priority);
  return new Promise((resolve, reject) => {
    let resolveObj = {};
    let rejectObj = {};
    let counter = 0;
    let maxPriority = 0;

    promises.forEach(({ task, priority }, i) => {
      Promise.resolve(task())
        .then((val) => {
          resolveObj[i] = val;
        })
        .catch((err) => {
          rejectObj[i] = true;

          if (i === maxPriority) {
            maxPriority += 1;
          }
        })
        .finally(() => {
          if (!rejectObj[maxPriority] && resolveObj[maxPriority]) {
            resolve(promises[maxPriority].priority);
          } else if (rejectObj[maxPriority]) maxPriority += 1;

          counter += 1;

          if (counter === promises.length) {
            reject("All promise rejected");
          }
        });
    });
  });
}

function createAsyncTask(val) {
  return function () {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (val > 5) {
          reject(val);
        } else {
          resolve(val);
        }
      }, val * 1000);
    });
  };
}

const promises1 = [
  { task: createAsyncTask(6), priority: 1 },
  { task: createAsyncTask(3), priority: 4 },
  { task: createAsyncTask(3), priority: 3 },
  { task: createAsyncTask(5), priority: 2 },
];

resolvePromisesWithPriority(promises1).then(
  (result) => {
    console.log(result);
  },
  (error) => {
    console.log(error);
  }
);

// const pp1 = function () {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve("First promise");
//     }, 3000);
//   });
// };
// const pp2 = function () {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       reject("Second promise");
//     }, 2000);
//   });
// };
// const pp3 = function () {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve("Third promise");
//     }, 500);
//   });
// };

// const promisesWithPrio = [
//   { promise: pp1, priority: 3 },
//   { promise: pp2, priority: 1 },
//   { promise: pp3, priority: 2 },
// ];

async function resolvePromisesWithPriorityS(promises) {
  let counter = 0;
  const sortedPromise = promises.sort((a, b) => a.priority - b.priority);
  // for (let promise of sortedPromise) {
  //   try {
  //     const data = await promise.promise();
  //     console.log("Resolved:", data);
  //     return;
  //   } catch (e) {
  //     counter++;
  //     if (counter === sortedPromise.length) {
  //       console.log("All Request Failed");
  //     }
  //   }
  // }
  return new Promise(async (resolve, reject) => {
    for (let promise of sortedPromise) {
      try {
        const data = await promise.promise();
        resolve(`Resolved:${data}`);
        return;
      } catch (e) {
        counter++;
        if (counter === sortedPromise.length) {
          reject("All Request Failed");
        }
      }
    }
  });
}

// resolvePromisesWithPriorityS(promisesWithPrio)
//   .then((data) => console.log(data))
//   .catch((e) => console.log(e));

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 20 Retry promises N number of times
// Implement a function in JavaScript that retries promises N number of times with a delay between each call.
function SuccessAfter5Times() {
  let counter = 0;
  return async () => {
    counter += 1;

    if (counter < 5) {
      throw new Error("Promise failed");
    }
  };
}

const wait = (ms) =>
  new Promise((resolve) => {
    setTimeout(() => resolve(), ms);
  });

async function retry(fn, retries, delay = 500) {
  try {
    await fn();
  } catch (err) {
    if (retries <= 0) {
      return Promise.reject("Failed");
    }
    console.log("promise rejected - Retry left: ", retries);

    await wait(delay);
    console.log("retry after: ", delay, "ms");
    return retry(fn, retries - 1, delay);
  }
}
const test = async () => {
  await retry(SuccessAfter5Times(), 10);
  console.log("-----------------------");
  await retry(SuccessAfter5Times(), 3);
};
test().catch(console.error);

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 20 Implement mapLimit async function
// The mapLimit function is a utility for applying an asynchronous function to a collection of items,
//  while limiting the number of concurrent operations.
//  It is commonly found in asynchronous control flow libraries in JavaScript, such as async.
function chop(arr, limit) {
  let output = [];
  let dummy = [];
  for (let i = 0; i < arr.length; i++) {
    dummy.push(arr[i]);
    if ((i + 1) % limit === 0) {
      output.push(dummy);
      dummy = [];
    }
  }
  if (dummy.length > 0) {
    output.push(dummy);
  }
  return output;
}

async function ParallelPromiseResolve(arr, callback) {
  let data = [];
  return new Promise((resolve, reject) => {
    for (let i = 0; i < arr.length; i++) {
      Promise.resolve(callback(arr[i])).then((val) => {
        data.push(val);
        if (data.length === arr.length) {
          resolve(data);
        }
      });
    }
  });
}

function myMapLimit(arr, limit, callback) {
  let res = [];
  let newArr = chop([...arr], limit);
  return new Promise(async (resolve, reject) => {
    let i = 0;
    while (i < newArr.length) {
      let data = await ParallelPromiseResolve(newArr[i], callback);
      res.push(...data);
      i++;
    }
    resolve(res);
  });
}

function multipleByTwo(num) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(num * 2);
    }, 1000);
  });
}

myMapLimit([1, 2, 3, 4, 5], 3, multipleByTwo)
  .then((val) => console.log(val))
  .catch((err) => console.log(err));

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 21 Implement async filter function
// Implement a function that takes an array of input and an async iteratee function and
//  returns a promise that resolves with the list of inputs that has passed
//  the test through iteratee function in JavaScript.
// The inputs will run in parallel, but the output will be in the same order as the original.

function myFilter(num, callback) {
  let result = [];
  let hasError = false;
  return new Promise((resolve, reject) => {
    num.forEach((val, index) => {
      callback(val, (err, res) => {
        if (hasError) return;
        if (err) {
          hasError = true;
          reject("Something went wrong");
        }
        result[index] = res ? val : null;

        if (result.length === num.length) {
          resolve(result.filter(Boolean));
        }
      });
    });
  });
}

function isEven(num, callback) {
  setTimeout(() => {
    if (num === 3) callback(true);
    callback(null, num % 2 === 0);
  }, Math.random() * 1000);
}

let numbers = [1, 2, 3, 4, 5, 6];
myFilter(numbers, isEven)
  .then((val) => console.log(val))
  .catch((err) => console.log(err));

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 22 Create custom promise

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 23 Normal Throttling also leading
function throttle(func, wait) {
  let timer = null;

  return function (...args) {
    if (timer) return;
    func(...args);
    timer = setTimeout(() => {
      timer = null;
    }, wait);
  };
}

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

//24 - Implement Throttling with Leading and Trailing options

function throttle(func, wait, options) {
  let timer = null;
  let lastArgs = null;

  const { leading, trailing } = options;

  return function throttled(...args) {
    if (!leading && !trailing) {
      throw new Error("At least one of 'leading' or 'trailing' must be true.");
    }
    if (!timer) {
      if (leading) {
        console.log("Leading throttling");
        func(...args); // Call immediately
      } else {
        lastArgs = args; // Save for later if trailing
      }

      timer = setTimeout(() => {
        if (trailing && lastArgs) {
          console.log("Trailing throttling");
          func(...lastArgs); // Call with latest args
          lastArgs = null;
        }
        timer = null;
      }, wait);
    } else if (trailing) {
      lastArgs = args; // Always save latest for trailing
    }
  };
}

const throttled = throttle(
  () => {
    console.log("Throttled:", new Date().toISOString());
  },
  1000,
  { leading: true, trailing: false }
);

let count = 0;
const intervalId = setInterval(() => {
  throttled();
  count++;
  if (count === 10) clearInterval(intervalId);
}, 300);

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

//25 - Implement Debouncing

function debounce(func, wait) {
  let timerId = null;
  return function (...args) {
    clearTimeout(timerId);
    timerId = setTimeout(() => {
      func(...args);
    }, wait);
  };
}

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

//26 - Implement Debouncing with Leading and Trailing options
function debounce(func, wait, options) {
  let timerId = null;
  let lastArgs = null;
  let hasCalledLeading = false;
  const { leading, trailing } = options;

  return function (...args) {
    if (!leading && !trailing) {
      throw new Error("At least one of 'leading' or 'trailing' must be true.");
    }
    lastArgs = args;

    const shouldCallLeading = leading && !timerId;

    clearTimeout(timerId);
    timerId = setTimeout(() => {
      timerId = null;

      if (trailing && (!leading || hasCalledLeading)) {
        func(...lastArgs);
        console.log("Trailing Debounced");
      }

      hasCalledLeading = false;
    }, wait);

    if (shouldCallLeading) {
      func(...args);
      hasCalledLeading = true;
      console.log("Leading Debounced");
    }
  };
}

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

//26 - Debounce function with immediate flag in Javascript
function debounce(func, wait, immediate = false) {
  let timerId = null;

  return function (...args) {
    const callNow = immediate && !timerId;

    clearTimeout(timerId);

    timerId = setTimeout(() => {
      timerId = null; // Reset timerId after wait
      if (!immediate) {
        func(...args); // Trailing call
      }
    }, wait);

    if (callNow) {
      func(...args); // Leading call
    }
  };
}

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

//27 - CSS selector generator

function generateSelector(root, target) {
  const selectors = [];

  while (target !== root) {
    const currLocalName = target.localName;
    const nthChild = Object.values(target.parentNode.children).findIndex(
      (child) => child === target
    );

    selectors.unshift(`${currLocalName}:nth-child(${nthChild + 1})`);
    target = target.parentNode;
  }
  selectors.unshift(`${root.localName}[id=${root.id}]`);
  return selectors.join(" > ");
}

const root = document.getElementById("root");
const target = document.getElementById("target");
console.log(generateSelector(root, target));

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

//28 - Aggregate the Input values
// Given multiple input elements with different names and values inside a wrapper.
//Aggregate the values of the input on the names.

// Input:
// <form id="parent">
// 	<input type="text" name="a.c" value="1"/>
// 	<input type="text" name="a.b.d" value="2"/>
//   <input type="text" name="a.b.e" value="3"/>
// </form>

// Output:
// {
//   "a": {
//     "c": "1",
//     "b": {
//       "d": "2",
//       "e": "3"
//     }
//   }
// }

function aggregateValues(parent) {
  const childrens = parent.children;
  const result = {};
  Object.values(childrens).forEach((child) => {
    const name = child.name.split(".");
    const value = child.value;
    let currmap = result;
    name.forEach((key, index) => {
      if (index === name.length - 1) {
        currmap[key] = value;
      } else {
        if (!currmap[key]) {
          currmap[key] = {};
        }
        currmap = currmap[key];
      }
    });
  });
  return result;
}

const parent = document.getElementById("parent");
console.log(aggregateValues(parent));

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

//29 - Aggregate the Input values
const input = [
  ["lion", "cat"],
  ["cat", "mammal"],
  ["dog", "mammal"],
  ["mammal", "animal"],
  ["fish", "animal"],
  ["shark", "fish"],
];

function aggregate(input) {
  const result = {};

  input.forEach((arr) => {
    result[arr[0]] = arr[1];
  });
  return result;
}

function getKeys(tree, key) {
  let value = tree[key];

  if (value in tree) {
    return `${getKeys(tree, value)} -> ${key}`;
  } else {
    return `${value} -> ${key}`;
  }
}

function findParent(tree) {
  let result = [];
  Object.keys(tree).forEach((key) => {
    result.push(getKeys(tree, key));
  });
  return result;
}

// aggregate(input)
const tree = aggregate(input);
console.log(findParent(tree));
// Output:
// [
//   "animal -> mammal -> cat -> lion",
//   "animal -> mammal -> cat",
//   "animal -> mammal -> dog",
//   "animal -> mammal",
//   "animal -> fish",
//   "animal -> fish -> shark"
// ]

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

//30 -Get object value from string path
// Implement a method in Javascript that will take an object and
//  a string or array of strings as a path and return the value at that path.
//  If nothing is found return undefined. Polyfill for lodash._get().
const obj = {
  a: {
    b: {
      c: [1, 2, 3],
    },
  },
};

function get(obj, path) {
  if (path === "" || path.length === 0) return undefined;

  if (Array.isArray(path)) path = path.join(".");
  let extractPath = [];
  for (let i = 0; i < path.length; i++) {
    if (path[i] === "[" || path[i] === "]" || path[i] === ".") {
      continue;
    } else {
      extractPath.push(path[i]);
    }
  }
  let currObj = obj;

  for (let i = 0; i < extractPath.length; i++) {
    currObj = currObj[extractPath[i]];
  }

  return currObj ?? undefined;
}

console.log(get(obj, "a.b.c"));
console.log(get(obj, "a.b.c.0"));
console.log(get(obj, "a.b.c[1]"));
console.log(get(obj, "a.b.c[3]"));

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 31 - Set object value from string path
// Given an object, a path in the string or array of strings format,
//  and a value, update the value at the given path in the object.
// This is a polyfill for lodash._set() method and is opposite of lodash._get() method.

const object = { a: [{ b: { c: 3 } }] };

function set(obj, path, val) {
  if (path === "" || path.length === 0) return undefined;

  if (Array.isArray(path)) path = path.join(".");
  let extractPath = [];
  for (let i = 0; i < path.length; i++) {
    if (path[i] === "[" || path[i] === "]" || path[i] === ".") {
      continue;
    } else {
      extractPath.push(path[i]);
    }
  }
  console.log(extractPath);
  let currObj = obj;

  for (let i = 0; i < extractPath.length; i++) {
    if (i === extractPath.length - 1) {
      currObj[extractPath[i]] = val;
    } else {
      currObj = currObj[extractPath[i]];
    }
  }

  return obj;
}

set(object, "a[0].b.c", 4);
console.log(object.a[0].b.c);

set(object, ["a", "0", "b", "c"], 5);
console.log(object.a[0].b.c);

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 32 - Filter nested object in Javascript
const obj1 = {
  a: 1,
  b: {
    c: "Hello World",
    d: 2,
    e: {
      f: {
        g: -4,
      },
    },
    h: "Good Night Moon",
  },
};

const filter = (s) => typeof s === "string";

function NestedFilter(obj, fn) {
  Object.keys(obj).forEach((key) => {
    console.log(obj[key]);
    if (typeof obj[key] === "object") {
      NestedFilter(obj[key], fn);
    } else if (!fn(obj[key])) {
      delete obj[key];
    }
    if (JSON.stringify(obj[key]) === "{}") {
      delete obj[key];
    }
  });
  return obj;
}

console.log(NestedFilter(obj1, filter));

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 33 - Aggregate array of objects on the given keys
const endorsements = [
  { skill: "css", user: "Bill" },
  { skill: "javascript", user: "Chad" },
  { skill: "javascript", user: "Bill" },
  { skill: "css", user: "Sue" },
  { skill: "javascript", user: "Sue" },
  { skill: "html", user: "Sue" },
];

function aggregate() {
  let map = new Map();
  for (let endorsement of endorsements) {
    const { skill, user } = endorsement;
    if (map.has(user)) {
      map.set(user, [...map.get(user), skill]);
    } else {
      map.set(user, [skill]);
    }
  }
  const res = [];
  for (let key of map.keys()) {
    console.log(key);
    const obj = {
      user: key,
      skills: map.get(key),
    };
    res.push(obj);
  }

  return res;
}

console.log(aggregate(endorsements, "user", "skill"));

// Output: [
//   {
//     user: "Bill",
//     skill: ["css", "javascript"],
//   },
//   {
//     user: "Chad",
//     skill: ["javascript"],
//   },
//   {
//     user: "Sue",
//     skill: ["css", "javascript", "html"],
//   },
// ];

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 34 - Localstorage with expiry

class MyLocalStorage {
  getItem(key) {
    const data = JSON.parse(localStorage.getItem(key));
    console.log("getItrm", data);
    if (data.expire > Date.now()) {
      return data.data;
    }
    localStorage.removeItem("test");
    return null;
  }
  setItem(key, data, valid) {
    const result = {
      data,
      expire: Date.now() + valid * 1000,
    };
    console.log("setItem", result);
    localStorage.setItem(key, JSON.stringify(result));
  }
}

const myLocalStorage = new MyLocalStorage();

myLocalStorage.setItem("test", false, 1);

setTimeout(() => {
  console.log(myLocalStorage.getItem("test"));
}, 2000);

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 35 - Array with event listeners in JavaScript

Array.prototype.listners = {};

Array.prototype.addEventListner = function (eventName, callback) {
  this.listners[eventName] = callback;
};

Array.prototype.pushWithEvent = function (event, data) {
  if (!this.listners[event]) {
    console.warn(`${event}-Event not present`);
    return;
  }

  this.push(data);
  this.listners[event](data);
};

Array.prototype.removeWithEvent = function (event, data) {
  if (!this.listners[event]) {
    console.warn(`${event}-Event not present`);
    return;
  }
  const index = this.indexOf(data);
  if (index !== -1) {
    this.splice(index, 1);
    this.listners[event](data);
  } else {
    console.warn(`${data}-is not present in array`);
  }
};

const arr2 = [];

arr2.addEventListner("add", (data) => {
  console.log(`${data} added to array`);
});

arr2.addEventListner("remove", (data) => {
  console.log(`${data} removed from array`);
});

arr2.pushWithEvent("add", 3);
console.log(arr);
arr2.pushWithEvent("add", 5);
console.log(arr);
arr2.pushWithEvent("add", 12);
console.log(arr);
arr2.pushWithEvent("add", 123);
console.log(arr);
arr2.removeWithEvent("remove", 5);
console.log(arr);

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 36 - Polyfill for extend
// Write a simple polyfill for the extends method.
//  Create a simple function that will accept the two functions parent and
// child and extend the child function to have all parent properties.

const myExtends = (SuperType, SubType) => {
  // extend the child to point to the parent
  // all the nonstatic methods
  Object.setPrototypeOf(SubType.prototype, SuperType.prototype);

  // static methods;
  Object.setPrototypeOf(SubType, SuperType);

  // as the child is pointing to the parent
  // after it, update the child's constructor to point itself.
  SubType.prototype.constructor = SubType;
};

// Parent
// Input: function Person() {
//   this.name = "abc";
// }

// // non static methods
// Person.prototype.walk = function () {
//   console.log(this.name + ", I am walking!");
// };

// Person.prototype.sayHello = function () {
//   console.log("hello");
// };

// // static methods
// Person.staticSuper = function () {
//   console.log("static");
// };

// // child
// function Student() {
//   this.name = "pqr";
// }

// // sayHello
// // this will replace the parent after extending
// Student.prototype.sayHello = function () {
//   console.log("hi, I am a student");
// };

// // add sayGoodBye method
// Student.prototype.sayGoodBye = function () {
//   console.log("goodBye");
// };

// const Extend = myExtends(Person, Student);

// const student1 = new Student();
// student1.sayHello();
// student1.walk();
// student1.sayGoodBye();
// Student.staticSuper();
// console.log(student1.name);

// // check inheritance
// console.log(student1 instanceof Person);
// console.log(student1 instanceof Student);

// Output: "hi, I am a student";
// ("pqr, I am walking!");
// ("goodBye");
// ("static");
// ("pqr");

// true;
// true;

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 37 - Implement store class (hashSet) in JavaScript
class Store {
  constructor() {
    this.list = {};
  }

  set(key, value) {
    if (this.list[key]) {
      console.warn(`${value} already present.`);
    } else {
      this.list[key] = value;
      console.log(`${value} added`);
    }
  }
  get(key) {
    if (!this.list[key]) {
      console.warn(`${value} not present.`);
    } else {
      return this.list[key];
    }
  }
  has(key, value) {
    if (!this.list[key]) {
      console.warn(`${value} not present.`);
      return false;
    }
    return true;
  }
}

const store = new Store();

store.set("a", 10);
store.set("b", 20);
store.set("c", 30);

console.log(store.get("b")); // 20
console.log(store.has("c")); // true

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 38 - Fetch with Timeout in JavaScript
function FetchWithTimmer(url, duration) {
  return new Promise((resolve, reject) => {
    let timmer = null;
    const controller = new AbortController();
    const signal = controller.signal;

    fetch(url, { signal })
      .then((res) => {
        res
          .json()
          .then((e) => {
            clearTimeout(timmer);
            resolve(e);
          })
          .catch((error) => {
            reject(error);
          });
      })
      .catch((err) => {
        console.log("API failed", err);
        reject(err);
      });
    timmer = setTimeout(() => {
      console.log("Aborted");
      controller.abort();
    }, duration);
  });
}

FetchWithTimmer("https://jsonplaceholder.typicode.com/todos/1", 0)
  .then((res) => console.log(res))
  .catch((err) => console.log(err));

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 39 - Implement an in-memory DB with search

class InMemoryDB {
  constructor() {
    this.db = new Map();
    this.createdId = 0;
  }

  create(data) {
    const id = this.createdId + 1;
    this.createdId += 1;
    const res = { id, ...data };
    this.db.set(id, res);
    console.log(`Created Data with id:${id}`);
    return res;
  }

  // get
  list() {
    return Array.from(this.db.values());
  }

  read(id) {
    if (!this.db.has(id)) {
      console.warn(`No data present with id ${id}`);
      return;
    }
    return this.db.get(id);
  }

  update(id, data) {
    if (!this.db.has(id)) {
      console.warn(`No data present with id ${id}`);
      return;
    }
    const update = { ...this.db.get(id), ...data };
    this.db.set(id, update);
    return update;
  }

  delete(id) {
    if (!this.db.has(id)) {
      console.warn(`No data present with id ${id}`);
      return;
    }
    this.db.delete(id);
    return id;
  }

  search(text) {
    const res = [];
    this.db.forEach((val, key) => {
      Object.values(val).map((data) => {
        if (data.toString().toLowerCase().includes(text.toLowerCase())) {
          res.push(this.db.get(key));
        }
      });
    });
    return res;
  }

  filterBy(obj) {
    const res = [];
    this.db.forEach((val, key) => {
      for (let key2 in val) {
        if (obj.hasOwnProperty(key2) && obj[key2] === val[key2]) {
          res.push(this.db.get(key));
        }
      }
    });
    return res;
  }
}

const db = new InMemoryDB();

db.create({ name: "Paul", role: "admin" });
db.create({ name: "Bob", role: "user" });
db.create({ name: "Charlie", role: "user" });

console.log('Search "aul":', db.search("aul"));
console.log("Filter by role=user:", db.filterBy({ role: "user" }));
console.log("Read ID 2:", db.read(2));
console.log("Update ID 2:", db.update(2, { role: "moderator" }));
console.log("Delete ID 1:", db.delete(1));
console.log("All Records:", db.list());

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 40 - Highlight the words in the string

function highlight(str, words) {
  const strArr = str.split(" ");
  let keywords = new Set(words);
  const result = strArr.map((word) => {
    let output = "";
    if (keywords.has(word)) {
      output = ` <strong>${word}</strong>`;
    } else {
      for (let i = 0; i < word.length; i++) {
        const prefix = word.slice(0, i + 1);
        const suffix = word.slice(i + 1);

        if (keywords.has(prefix) && keywords.has(suffix)) {
          output = `<strong>${prefix}${suffix}</strong>`;
        } else if (keywords.has(prefix) && !keywords.has(suffix)) {
          output = `<strong>${prefix}</strong>${suffix}`;
        } else if (!keywords.has(prefix) && keywords.has(suffix)) {
          output = `${prefix}<strong>${suffix}</strong>`;
        }
      }
    }
    return output !== "" ? output : word;
  });
  return result.join(" ");
}

const str = "Ultimate JavaScript / FrontEnd Guide";
const words = ["Front", "End", "JavaScript"];

highlight(str, words);

// "Ultimate <strong>JavaScript</strong> / <strong>FrontEnd</strong> Guide"

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 41 - Throttle an array of task

function createThrottler() {
  let queue = [];
  let isRunning = false;
  return function throttle(tasks, count, delay) {
    // Add new tasks to queue
    queue.push(...tasks);

    // If already running, don't start again
    if (isRunning) return;

    isRunning = true;

    const run = () => {
      if (queue.length === 0) {
        isRunning = false;
        return;
      }
      const batch = queue.splice(0, count);
      console.log("Running:", batch);

      setTimeout(run, delay);
    };

    // Immediately run the first batch
    run();
  };
}

// const throttle = createThrottler();

// btn.addEventListener(
//   "click",
//   throttle(
//     [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
//     2,
//     2000
//   )
// );
// OR
// throttle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 2, 1000);
// throttle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 2, 1000);

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 42 - Polyfill for getElementByClassName()

function findByClass(className) {
  const root = document.getElementById("root");
  const elements = [];
  function checkChild(parent, className) {
    if (!parent) return;
    // if (parent.className === className) {
    //   elements.push(parent);
    // }
    if (parent.classList && parent.classList.contains(className)) {
      elements.push(parent);
    }
    for (let child of parent.children) {
      checkChild(child, className);
    }
  }
  checkChild(root, className);
  return elements;
}

console.log(findByClass("a"));

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 43 -  Implement getByClassNameHierarchy() function

function getByClassNameHierarchy(className) {
  if (className.length === 0) return [];
  const root = document.getElementById("root");
  const elements = [];

  function checkClass(parent, index) {
    if (!parent) return;

    if (parent.classList.contains(className[index])) {
      if (index === className.length - 1) {
        elements.push(parent);
        return;
      }
      // Go to next level
      for (let child of parent.children) {
        checkClass(child, index + 1);
      }
    } else {
      // Keep looking at same level
      for (let child of parent.children) {
        checkClass(child, index);
      }
    }
  }

  checkClass(root, 0);
  return elements;
}
console.log(getByClassNameHierarchy(["a", "b", "c"]));

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 44 -  Method chaining in JavaScript - Part 1

class Calculator {
  constructor() {
    this.total = 0;
  }

  add(num) {
    this.total += num;
    return this; // enable chaining
  }

  subtract(num) {
    this.total -= num;
    return this;
  }

  multiply(num) {
    this.total *= num;
    return this;
  }

  divide(num) {
    this.total /= num;
    return this;
  }

  value() {
    return this.total;
  }
}

// const calculator = {
//   total: 0,
//   add: function (val) {
//     this.total += val;
//     return this;
//   },
//   subtract: function (val) {
//     this.total -= val;
//     return this;
//   },
//   divide: function (val) {
//     this.total /= val;
//     return this;
//   },
//   multiply: function (val) {
//     this.total *= val;
//     return this;
//   },
// };

// const CALC = function () {
//   this.total = 0;

//   this.add = (val) => {
//     this.total += val;
//     return this;
//   };

//   this.subtract = (val) => {
//     this.total -= val;
//     return this;
//   };

//   this.multiply = (val) => {
//     this.total *= val;
//     return this;
//   };

//   this.divide = (val) => {
//     this.total /= val;
//     return this;
//   };

//   this.value = () => this.total;
// };

const calculator = new Calculator();
calculator.add(10).subtract(2).divide(2).multiply(5);
console.log(calculator.value()); // Output: 20

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 45 -  Method chaining in JavaScript - Part 2

const computeAmount = function () {
  return {
    total: 0,
    lacs: function (num) {
      this.total += num * Math.pow(10, 5);
      return this;
    },
    crore: function (num) {
      this.total += num * Math.pow(10, 7);
      return this;
    },
    thousand: function (num) {
      this.total += num * Math.pow(10, 3);
      return this;
    },
    ten: function (num) {
      this.total += num * Math.pow(10, 1);
      return this;
    },
    unit: function (num) {
      this.total += num;
      return this;
    },
    value: function () {
      return this.total;
    },
  };
};
const amount = computeAmount()
  .lacs(15)
  .crore(5)
  .crore(2)
  .lacs(20)
  .thousand(45)
  .crore(7)
  .value();
console.log(amount); //143545000

const amount2 = computeAmount()
  .lacs(9)
  .lacs(1)
  .thousand(10)
  .ten(1)
  .unit(1)
  .value();
console.log(amount2); //1010011

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 46 -  Fetch request and response interceptor

//store the original fetch
const originalFetch = window.fetch;

// request interceptor
// perform all the pre-request actions
window.requestInterceptor = (args) => {
  // your action goes here
  args[0] = args[0] + "2";
  return args;
};

// response interceptor
// perform all the post-response actions
window.responseInterceptor = (response) => {
  // your actions goes here
  return response.json();
};

// over-ride the original fetch
window.fetch = async (...args) => {
  // request interceptor
  // pass the args to request interceptor
  args = requestInterceptor(args);

  // pass the updated args to fetch
  let response = await originalFetch(...args);

  // response interceptor
  // pass the response to response interceptor
  response = responseInterceptor(response);

  // return the updated response
  return response;
};

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 47 -  Piping function in JavaScript – Part 1

const testObj = {
  a: {
    b: (a, b, c) => a + b + c,
    c: (a, b, c) => a + b - c,
  },
  d: (a, b, c) => a - b - c,
};

function Fn(obj) {
  return function (...args) {
    for (let key in obj) {
      let val = obj[key];
      if (typeof obj[key] === "function") {
        obj[key] = val(...args);
      } else {
        Fn(val)(...args);
      }
    }
    return obj;
  };
}

console.log(Fn(testObj)(1, 1, 1));

// Output:
// {
//   a : {
//     b : 3,
//     c : 1
//   },
//   d: -1
// }

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 48 -Compare two array or object with JavaScript

let arrObj1 = [
  1,
  2,
  {
    a: 1,
    b: 2,
    c: 7,
    d: function () {
      console.log("abcd");
    },
  },
  4,
  5,
];
let arrObj2 = [
  1,
  2,
  {
    c: 3,
    b: 2,
    a: 1,
    d: function () {
      console.log("abcd");
    },
  },
  4,
  5,
];

function compare(item1, item2) {
  // type of item1
  const item1Type = Object.prototype.toString.call(item1);
  // type of item1
  const item2Type = Object.prototype.toString.call(item2);

  // check if any item have type other then object or array
  if (
    ["[object Object]", "[object Array]"].indexOf(item1Type) < 0 ||
    ["[object Object]", "[object Array]"].indexOf(item2Type) < 0
  )
    return false;

  // If the two inputs are not the same type, return false
  if (item1Type !== item2Type) return false;

  // Compare the length of the length of the two items
  const item1Length =
    item1Type === "[object Array]" ? item1.length : Object.keys(item1).length;

  const item2Length =
    item2Type === "[object Array]" ? item2.length : Object.keys(item2).length;

  if (item1Length !== item2Length) return false;

  function isEqual(first, second) {
    const type = Object.prototype.toString.call(first);
    if (["[object Object]", "[object Array]"].indexOf(type) >= 0) {
      if (!compare(first, second)) return false;
    } else {
      if (type !== Object.prototype.toString.call(second)) return false;

      if (type === "[object Function]") {
        if (first.toString() !== second.toString()) return false;
      } else {
        if (first !== second) return false;
      }
    }
  }

  if (item1Type === "[object Array]") {
    for (let i = 0; i < item1.length; i++) {
      if (isEqual(item1[i], item2[i]) === false) return false;
    }
  } else {
    for (let key in item1) {
      if (item1.hasOwnProperty(key)) {
        if (isEqual(item1[key], item2[key]) === false) return false;
      }
    }
  }
  return true;
}

console.log(compare(arrObj1, arrObj2)); //true

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 49 -Array iterator method in JavaScript
function helper(arr) {
  let index = 0;
  function next() {
    if (index >= arr.length) {
      return null;
    }
    const data = arr[index];
    index++;
    return data;
  }

  function done() {
    if (index >= arr.length) {
      return true;
    }
    return false;
  }

  return { next, done };
}

let iterator = helper([1, 2, "hello"]);
console.log(iterator.next()); // 1
console.log(iterator.next()); // 2
console.log(iterator.done()); // false
console.log(iterator.next()); // "hello"
console.log(iterator.done()); // true
console.log(iterator.next()); // "null"

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 50 -Handle race condition in React

import React, {
  useState,
  useRef,
  useEffect,
} from "https://esm.sh/react@18.2.0";
import ReactDOM from "https://esm.sh/react-dom@18.2.0";

const App = (props) => {
  const [data, setData] = useState({});

  useEffect(() => {
    let flag = true;

    const fetchData = async () => {
      let resp = await fetch(
        `https://jsonplaceholder.typicode.com/todos/${props.id}`
      );
      resp = await resp.json();

      if (flag) {
        setData(resp);
      }
    };

    fetchData();

    () => {
      flag = false;
    };
  }, [props.id]);

  //Using AbortController
  useEffect(() => {
    const abortController = new AbortController();

    const fetchData = async () => {
      try {
        let resp = await fetch(
          `https://jsonplaceholder.typicode.com/todos/${props.id}`,
          {
            signal: abortController.signal,
          }
        );
        resp = await resp.json();
        setData(resp);
      } catch (error) {
        // abort controller throws error when aborted
        // thus it needs to be handled
      }
    };

    fetchData();

    () => {
      abortController.abort();
    };
  }, [props.id]);

  return <div>{data.title || "Hello World!"}</div>;
};

ReactDOM.render(<App />, document.getElementById("root"));

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 51 - shallow merge of 2 objects

const obj4 = { a: 1, b: { x: 1 } };
const obj5 = { b: { y: 2 }, c: 3 };

function mergeShallow(obj1, obj2) {
  // 1st way
  // return { ...obj1, ...obj2 };
  //2nd way
  // return Object.assign({}, obj1, obj2);
}

function mergeShallowCustom(...args) {
  const result = {};
  function merge(obj) {
    for (let key in obj) {
      if (obj.hasOwnProperty(key)) {
        result[key] = obj[key];
      }
    }
  }

  for (let i = 0; i < args.length; i++) {
    merge(args[i]);
  }
  return result;
}

// console.log(mergeShallowCustom(obj4, obj5));

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 52 - deep merge of 2 objects
function mergeDeepCustom(...args) {
  const result = {};

  function merge(obj) {
    for (let key in obj) {
      if (obj.hasOwnProperty(key)) {
        if (Object.prototype.toString.call(obj[key]) === "[object Object]") {
          result[key] = mergeDeepCustom(result[key], obj[key]);
        } else {
          result[key] = obj[key];
        }
      }
    }
  }

  for (let i = 0; i < args.length; i++) {
    merge(args[i]);
  }
  return result;
}

// console.log(mergeDeepCustom(obj4, obj5));

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 52 - Sum up functions return value running in parallel and in sequence

async function execution(isParallel, ...fns) {
  const res = [];
  let counter = 0;
  return new Promise(async (resolve, reject) => {
    const initialTime = performance.now();
    console.log(`started at ${initialTime}`);
    for (let fn of fns) {
      if (isParallel) {
        Promise.resolve(fn()).then((data) => {
          res.push(data);
          console.log(data);
          counter++;
          if (counter === fns.length) {
            const endTime = performance.now();
            console.log(`Total time take: ${endTime - initialTime}`);
            resolve(res.reduce((a, b) => a + b, 0));
          }
        });
      } else {
        const data = await fn();
        console.log(data);
        res.push(data);
        counter++;
        if (counter === fns.length) {
          const endTime = performance.now();
          console.log(`Total time take: ${endTime - initialTime}`);
          resolve(res.reduce((a, b) => a + b, 0));
        }
      }
    }
  });
}

function wait1(time) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(time);
    }, time * 1000);
  });
}

const A = async () => {
  return wait1(2);
};

const B = async () => {
  return wait1(3);
};

// execution(false, A, B).then((data) => {
//   console.log("res", data);
// });

async function series() {
  const data1 = await A();
  const data2 = await B();

  return data1 + data2;
}

async function parallel() {
  const result = await Promise.all([A(), B()]);
  return result.reduce((a, b) => a + b, 0);
}

async function evaluate(fn, label) {
  const initialTime = performance.now();
  console.log(`Stated ${label} at ${initialTime}`);
  const data = await fn();
  console.log(`Output of ${label} is: ${data}`);
  const finishTime = performance.now();
  console.log(`Ended ${label} at ${finishTime}`);
  console.log(`Performance of ${label} is: ${finishTime - initialTime}`);
}

// evaluate(series, "sequestial");
// evaluate(parallel, "parallel");

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

// 54-Create ComposeAsync function with chaining support
function a2(x, y) {
  return new Promise((resolve) => setTimeout(() => resolve(x * y), 100));
}

function b2(z) {
  return new Promise((resolve, reject) =>
    setTimeout(() => resolve(z + 5), 100)
  );
}

function c2(r) {
  return new Promise((resolve) => setTimeout(() => resolve(r / 10), 100));
}

function a3(x, y, next) {
  return x * y;
}

function b3(z, next) {
  return z + 5;
}

function c3(r, next) {
  return r / 10;
}

function composeAsync(...fns) {
  let idx = fns.length - 1;
  return async function iterate(...args) {
    if (idx < 0) return args[0];
    const fn = fns[idx];
    const data = await fn(...args);
    idx--;
    console.log("data", data);
    return iterate(data);
  };
}

function composeSync(...fns) {
  let idx = fns.length - 1;
  return function iterate(...args) {
    if (idx < 0) return args[0];
    const fn = fns[idx];
    const data = fn(...args);
    console.log("data", data);
    return iterate(data);
  };
}

composeAsync(
  c3,
  b3,
  a3
)(5, 3)
  .then((result) => {
    console.log(result);
  })
  .catch(console.error);

// console.log(composeSync(c3, b3, a3)(5, 3));

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

//55 - Deep Flatten an Object

const nested = {
  A: "12",
  B: 23,
  C: {
    P: 23,
    O: {
      L: 56,
    },
    Q: [1, 2, 3],
  },
};

function flatten(obj, prefix = "") {
  let res = {};
  for (let key in obj) {
    const valueType = typeof obj[key];
    let newKey = prefix ? prefix + "." + key : key;
    if (valueType === "object") {
      if (Array.isArray(obj[key])) {
        const { ...arrToObj } = obj[key];
        const newObj = flatten(arrToObj, newKey);
        res = { ...res, ...newObj };
      } else {
        const newObj = flatten(obj[key], newKey);
        res = { ...res, ...newObj };
      }
    } else {
      res = { ...res, [newKey]: obj[key] };
    }
  }
  return res;
}

// console.log(flatten(nested));

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

//56 - Async method chaining

class UberDriver {
  constructor() {
    this.queue = [];
    this.timerId = null;
    this.processingQueue = false;
    console.log("Hello uber driver is online");
  }

  delay(msg, time) {
    return () => {
      return new Promise((resolve) => {
        console.log(msg);
        setTimeout(() => {
          resolve();
        }, time * 1000);
      });
    };
  }

  normal(msg) {
    return () => {
      return new Promise((resolve) => {
        console.log(msg);
        resolve();
      });
    };
  }

  processQueue() {
    if (this.processingQueue) return;

    clearTimeout(this.timerId);
    this.timerId = setTimeout(() => {
      this.executeQueue();
    }, 0);
  }

  executeQueue() {
    this.processingQueue = true;
    let promise = this.queue.shift();

    promise().then(() => {
      if (this.queue.length > 0) {
        this.executeQueue();
      } else {
        console.log("Empty");
        this.processingQueue = false;
      }
    });
  }

  pick(user) {
    this.queue.push(this.normal(`User ${user} is picked`));
    this.processQueue();
    return this;
  }

  drive(time) {
    this.queue.push(this.delay(`Driver is driving`, time));
    this.processQueue();
    return this;
  }

  drop(user) {
    this.queue.push(this.normal(`Drop ${user}`));
    this.processQueue();
    return this;
  }
  rest() {
    this.queue.push(this.delay(`Driver is in offline mode`, 10));
    this.processQueue();
    return this;
  }
}

//more optimised way
class UberDriver2 {
  constructor() {
    this.queue = Promise.resolve();
    console.log("Hello uber driver is online");
  }

  delay(time) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve();
      }, time * 1000);
    });
  }

  pick(user) {
    this.queue = this.queue.then(() => {
      console.log(`${user} is Picked.`);
    });
    return this;
  }

  drive(time) {
    this.queue = this.queue.then(async () => {
      console.log(`Driver is Driving`);
      await this.delay(time);
    });
    return this;
  }

  drop(user) {
    this.queue = this.queue.then(() => {
      console.log(`Drop ${user}`);
    });
    return this;
  }
  rest() {
    this.queue = this.queue.then(async () => {
      console.log(`Driver is in offline mode`);
      await this.delay(10);
    });
    return this;
  }
}

new UberDriver2()
  .pick("TestUser")
  .pick("Rahul")
  .drive(2)
  .drop("Rahul")
  .drive(4)
  .drop("TestUser")
  .rest(10);

// Output:
// Hello uber driver is online
// User TestUser is picked
// User Rahul is picked
// Driver is driving     <-- wait 2 seconds
// Drop Rahul
// Driver is driving     <-- wait 4 seconds
// Drop TestUser
// Driver is in offline mode <-- wait 10 seconds

// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------------------

//57 -Method Chaining with priority

class UberDriverWitPriority {
  constructor() {
    this.queue = [];
    this.timerId = null;
    this.processingQueue = false;
    this.isCoffeeBreakTaken = false;
    console.log("Hello uber driver is online");
  }

  delay(msg, time) {
    return () => {
      return new Promise((resolve) => {
        console.log(msg);
        setTimeout(() => {
          resolve();
        }, time * 1000);
      });
    };
  }

  normal(msg) {
    return () => {
      return new Promise((resolve) => {
        console.log(msg);
        resolve();
      });
    };
  }

  processQueue() {
    if (this.processingQueue) return;

    clearTimeout(this.timerId);
    this.timerId = setTimeout(() => {
      this.executeQueue();
    }, 0);
  }

  executeQueue() {
    this.processingQueue = true;
    let promise = this.queue.shift();

    promise().then(() => {
      if (this.queue.length > 0) {
        this.executeQueue();
      } else {
        console.log("Empty");
        this.processingQueue = false;
      }
    });
  }

  pick(user) {
    this.queue.push(this.normal(`User ${user} is picked`));
    this.processQueue();
    return this;
  }

  drive(time) {
    this.queue.push(this.delay(`Driver is driving`, time));
    this.processQueue();
    return this;
  }

  drop(user) {
    this.queue.push(this.normal(`Drop ${user}`));
    this.processQueue();
    return this;
  }
  rest() {
    this.queue.push(this.delay(`Driver is in offline mode`, 10));
    this.processQueue();
    return this;
  }

  coffeeBreak(time, priority = 1) {
    if (!this.isCoffeeBreakTaken) {
      // for always 1st priority
      // this.queue.unshift(this.delay(`Coffee Break...`, time));
      this.queue.splice(
        priority - 1, // position
        0, // do not delete that element(old position one)
        this.delay(`Driver is taking coffee break...`, time)
      );
      this.isCoffeeBreakTaken = true;
    }
    this.processQueue();
    return this;
  }
}

// new UberDriverWitPriority()
//   .pick("TestUser")
//   .pick("Rahul")
//   .drive(2)
//   .drop("Rahul")
//   .coffeeBreak(3, 2)
//   .drive(4)
//   .drop("TestUser")
//   .rest(10)
//   .coffeeBreak(3, 1);

// 58 - Polyfill of call, apply and bind
const obj10 = {
  name: "Paras",
  age: 35,
  salary: 40000,
};

function salaryAfterTax(gst, incomeTax) {
  const afterGst = this.salary - (this.salary * gst) / 100;
  return afterGst - (afterGst * incomeTax) / 100;
}

// console.log(salaryAfterTax.call(obj10));

// easy way
// Function.prototype.myCall = function (context = {}, ...args) {
//   return this.apply(context, args);
// };

// tough way
Function.prototype.myCall = function (context, ...args) {
  context = context || globalThis;

  const fnSymbol = Symbol();
  context[fnSymbol] = this;
  const result = context[fnSymbol](...args);

  delete context[fnSymbol];
  return result;

  // simple
  context[this] = this;
  const result2 = context.this(...args);
  delete context[this];
  return result2;
};

// console.log(salaryAfterTax.myCall(obj10, 18, 2.3));

function salaryAfterTax2(taxes) {
  let result = this.salary;
  for (let tax of taxes) {
    result = result - (result * tax) / 100;
  }
  return result;
}

Function.prototype.myApply = function (context, args) {
  context = context || globalThis;

  const fnSymbol = Symbol();
  context[fnSymbol] = this;
  const result = context[fnSymbol](args);

  delete context[fnSymbol];
  return result;

  // simple
  context[this] = this;
  const result2 = context.this(args);
  delete context[this];
  return result2;
};

// console.log(salaryAfterTax2.myApply(obj10, [18, 2.3]));

Function.prototype.myBind = function (context, args) {
  context = context || globalThis;

  const fnSymbol = Symbol();
  context[fnSymbol] = this;

  return function () {
    const result = context[fnSymbol](args);
    delete context[fnSymbol];
    return result;
  };

  // simple
  context[this] = this;
  return function () {
    const result2 = context.this(args);
    delete context[this];
    return result2;
  };
};

const fn = salaryAfterTax2.myBind(obj10, [18, 2.3]);
console.log(fn());
