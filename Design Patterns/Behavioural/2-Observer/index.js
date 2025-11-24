// Observer design pattern in JavaScript (pub-sub, Youtube new upload, notification,
//  new feed on social media, event listners in js)
// https://learnersbucket.com/examples/interview/observer-design-pattern-in-javascript/

// This design pattern will break single responsibility battern in some scenarios, we have to do some more modification

// Use-case: useEffect listening to state changes; event systems like DOM events or RxJS Observables.

// Interview Q: How does React re-render when state updates? Can you explain how observer pattern is behind this behavior?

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

// ---------------------------------------------------------
// Coursera Interview Question
// An advance version of the Observer design pattern in the Coursera frontend Interview.
//Had to implement the subscribe,subscribeOnce and subscribeOnceAsync
// subscribe(name, callback): Will take the name of the event and assign a callback to it. This callback will be invoked when the event is published.
//  It returns a return method to unsubscribe the event.
// subscribeOnce(name, callback): Will take the name of the event and returns a promise that is settled or fullfilled when the event is published.
// subscribeOnceAsync(name): Will take the name of the event and returns a promise that is settled or fullfilled when the event is published.
// publish(name,data): Publish a single event and pass the data to the callback of each events. If the event is subscribed only once, it should not invoke twice.
// publishALL(data): : Publishes all events and passes the data to the callback of each events. If the event is subscribed only once, it should not invoke twice.

// STANDARD QUESTION (Real Life Example)
// 1 - Notification Service to send notification
// 2 - Feed Notification/Push Notification
// 3 - Event Handlers

function Events() {
  this.subscribeList = new Map();
  this.subscribeOneList = new Map();
  this.subscribeOneAsyncList = new Map();

  this.subscribe = function (name, callback) {
    if (this.subscribeList.has(name)) {
      const existing = this.subscribeList.get(name);
      this.subscribeList.set(name, [...existing, callback]);
    } else {
      this.subscribeList.set(name, [callback]);
    }

    return {
      remove: function () {
        const existing = this.subscribeList.get(name);
        const filterd = existing.filter((cal) => cal !== callback);
        this.subscribeList.set(name, filterd);
      },
    };
  };

  this.subscribeOnce = function (name, callback) {
    if (this.subscribeOneList.has(name)) {
      const existing = this.subscribeOneList.get(name);
      this.subscribeOneList.set(name, [...existing, callback]);
    } else {
      this.subscribeOneList.set(name, [callback]);
    }
  };

  this.subscribeOnceAsync = async function (name) {
    return new Promise((resolve, reject) => {
      if (this.subscribeOneAsyncList.has(name)) {
        const existing = this.subscribeOneAsyncList.get(name);
        this.subscribeOneAsyncList.set(name, [...existing, resolve]);
      } else {
        this.subscribeOneAsyncList.set(name, [resolve]);
      }
    });
  };

  this.publish = function (name, data) {
    this.subscribeList.get(name)?.map((callback) => {
      callback(data);
    });

    this.subscribeOneList.get(name)?.map((callback) => {
      callback(data);
    });

    this.subscribeOneList.set(name, []);

    this.subscribeOneAsyncList.get(name)?.map((callback) => {
      callback(data);
    });

    this.subscribeOneAsyncList.set(name, []);
  };

  this.publishAll = function (data) {
    for (const [eventName, callbacks] of this.subscribeList) {
      callbacks.forEach((callback) => callback(data));
    }

    for (const [eventName, callbacks] of this.subscribeOneList) {
      callbacks.forEach((callback) => callback(data));
      this.subscribeOneList.set(eventName, []);
    }

    for (const [eventName, callbacks] of this.subscribeOneAsyncList) {
      callbacks.forEach((callback) => callback(data));
      this.subscribeOneAsyncList.set(eventName, []);
    }
  };
}

const events = new Events();

const newUserNewsSubscription = events.subscribe(
  "new-user",
  function (payload) {
    console.log(`Sending Q1 News to: ${payload}`);
  }
);

events.publish("new-user", "Jhon");

//"Sending Q1 News to: Jhon"

const newUserNewsSubscription2 = events.subscribe(
  "new-user",
  function (payload) {
    console.log(`Sending Q2 News to: ${payload}`);
  }
);

events.publish("new-user", "Doe");

//"Sending Q1 News to: Doe"
//"Sending Q2 News to: Doe"

newUserNewsSubscription.remove.call(events); // Q1 news is removed

events.publish("new-user", "Foo");
//"Sending Q2 News to: Foo"

events.publishAll("FooBar");
//"Sending Q2 News to: FooBar"

events.subscribeOnce("new-user", function (payload) {
  console.log(`I am invoked once ${payload}`);
});

events.publish("new-user", "Foo Once");
//"Sending Q2 News to: Foo Once" - normal event
//"I am invoked once Foo Once" - once event

events.publish("new-user", "Foo Twice");
//"Sending Q2 News to: Foo Twice" - normal event
// once event is not invoked second time

events.subscribeOnceAsync("new-user").then(function (payload) {
  console.log(`I am invoked once ${payload}`);
});

events.publish("new-user", "Foo Once Async");
//"Sending Q2 News to: Foo Once Async"
//"I am invoked once Foo Once Async"
