// State Design Pattern in JavaScript ( Build Vending Machine, order creating to dispatch,
//  anywhere we have to mantain state which changes like games etc)
// https://medium.com/@artemkhrenov/the-state-pattern-in-javascript-11446954a780
// https://www.geeksforgeeks.org/system-design/state-method-design-patterns-in-javascript/

// The State design pattern is a behavioural design pattern that allows an object to change its behaviour when its internal state changes.
// The pattern involves three key components: the Context, IStates and Concrete State.
// The Context class is the main class whose behaviour varies based on its state.
//  The State interface declares the methods that all Concrete States should implement.
//  The Concrete State classes implement the specific behaviour associated with a state of the Context.
//This pattern is useful for scenarios where an object needs to exhibit different behaviours based on its state,
//  without using large conditional statements.

// Use-case: Representing UI states like idle, loading, error, success in a component or FSM (finite state machine).

// Interview Q: How would you model UI states in a predictable way for a multi-step form or upload flow?

//song -> play,pause etc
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

// ------------------------------------------------

// State Pattern

class IState {
  placeOrder() {}
  payment() {}
  shiping() {}
  delivering() {}
}

class PlaceOrderState extends IState {
  constructor(context) {
    super();
    this.context = context;
  }

  placeOrder() {
    console.log("Order is placed!!!!!");
    return this.context.paymentState;
  }

  payment() {
    console.log("Can`t do payment before placing order!!!!!");
    return this;
  }
  shiping() {
    console.log("Can`t do shiping of order before placing order!!!!!");
    return this;
  }
  delivering() {
    console.log("Can`t delivering order before placing order!!!!!");
    return this;
  }
}

class PaymentState extends IState {
  constructor(context) {
    super();
    this.context = context;
  }

  placeOrder() {
    console.log("Can`t place order while payment in is progress");
    return this;
  }

  payment() {
    console.log("Payment is done!!!!!");
    return this.context.shipingState;
  }
  shiping() {
    console.log("Can`t do shiping of order before doing payment!!!!!");
    return this;
  }
  delivering() {
    console.log("Can`t delivering order before doing payment!!!!!");
    return this;
  }
}

class ShipingState extends IState {
  constructor(context) {
    super();
    this.context = context;
  }

  placeOrder() {
    console.log("Can`t place order while shiping the order!!");
    return this;
  }

  payment() {
    console.log("Can`t process payment while shiping the order");
    return this;
  }
  shiping() {
    console.log(`Shiping  order is done!!!!!`);
    return this.context.deliveringState;
  }
  delivering() {
    console.log("Can`t delivering order while shiping the order!!!!!");
    return this;
  }
}

class DeliveringState extends IState {
  constructor(context) {
    super();
    this.context = context;
  }

  placeOrder() {
    console.log("Can`t place order while delivering the order!!");
    return this;
  }

  payment() {
    console.log("Can`t process payment while delivering the order");
    return this;
  }
  shiping() {
    console.log(`Can't shiping order while delivering it!!!!!`);
    return this;
  }
  delivering() {
    console.log("Order is Delivered!!!!!!!");
    return;
  }
}

class Context {
  constructor() {
    this.placeOrderState = new PlaceOrderState(this);
    this.paymentState = new PaymentState(this);
    this.shipingState = new ShipingState(this);
    this.deliveringState = new DeliveringState(this);

    this.currentState = this.placeOrderState;
  }

  placeOrder() {
    this.currentState = this.currentState.placeOrder();
  }
  payment() {
    this.currentState = this.currentState.payment();
  }
  shiping() {
    this.currentState = this.currentState.shiping();
  }
  delivering() {
    this.delivering = this.currentState.delivering();
  }
}

const context = new Context();
context.placeOrder();
context.payment();
context.shiping();
context.delivering();
