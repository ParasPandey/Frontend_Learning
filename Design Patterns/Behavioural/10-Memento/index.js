// Memento design pattern in JavaScript (Snapsort, redo/undo, Rollback,Back to save point(Games))
// https://medium.com/@artemkhrenov/the-memento-pattern-in-javascript-state-preservation-made-simple-9ef1e7705651
// https://www.geeksforgeeks.org/system-design/memento-method-javascript-design-pattern/

// Without violating encapsulation, the internal state of an object can be captured and restored using the Memento design pattern.
// It gives you the power to undo or roll back changes you've made to an object by saving and restoring its state to a prior one.
// You might wish to save checkpoints in your program as it develops so you can return to them at a later time.
//Components of Memento Design Pattern - Originator(object whose snapsort we take),Memento(snapsort),Caretaker(who manages/store memento)

// Use-case: Implementing undo/redo (e.g., in a design tool or form with checkpoints).

// Interview Q: How would you implement an undo-redo feature in a drawing canvas or rich text editor?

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
