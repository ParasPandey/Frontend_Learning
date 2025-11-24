// Mediator design pattern in JavaScript (Build Chat Room, Trafic Control)
// https://medium.com/@artemkhrenov/the-mediator-pattern-simplifying-complex-object-interactions-in-javascript-698bea5d757d
// https://www.geeksforgeeks.org/system-design/mediator-design-pattern-in-javascript-design-pattern/

// The Mediator design pattern is a behavioural design pattern that encapsulates how objects interact with one another,
//  ensuring that they do not refer to each other explicitly. This reduces the dependencies between communicating objects,
//  leading to a more loosely coupled system. The pattern introduces a mediator object that handles
//  all communications and control between the objects.
// Mediater --------> Colleagues/Object

// It decouples the application by not storing the reference of each other users who are talking to each other,

// Use-case: Decoupling communication between multiple UI components (e.g., modal, toast, and main layout).ChatRoom, Online Chating

// Interview Q: If multiple components need to communicate without being tightly coupled, how would the Mediator pattern help?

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
