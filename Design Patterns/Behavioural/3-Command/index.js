// 1 Command design pattern in JavaScript (AC remote or any remote / Text Editor---> best for undo,redo)
// https://www.geeksforgeeks.org/system-design/command-method-javascript-design-patterns/

// The Command design pattern is a behavioural design pattern that turns a request into a stand-alone object
//  containing all information about the request. This transformation allows parameterizing methods with different requests,
// queuing requests, logging them, and supporting undoable operations.
//  The key components of this pattern are the Command, the Receiver, the Invoker, and the Client.

// components
// Client/main ----> Invoker/Sender ------> Commands -------> Receiver

// STANDARD QUESTION (Real Life Example)
// 1 - Text Editor - undo/redo feature any where
// 2 - REMOTE CONTROLLER
// Text Editor
// Command Abstract Class

// Use-case: Undo/Redo history stack in an editor or complex state transitions.

// Interview Q: Design a component that supports undo/redo of user actions. How would Command pattern help?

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

// ---------------------------------- ---------------------------------- ----------------------------------

// REMOTE CONTROLLER
class ICommand {
  execute() {}
  undo() {}
}

// concrete commands
class LightOn extends ICommand {
  constructor() {
    super();
    this.receiver = new LightBulb();
  }

  execute() {
    this.receiver.on();
  }

  undo() {
    this.receiver.off();
  }
}

class LightOff extends ICommand {
  constructor() {
    super();
    this.receiver = new LightBulb();
  }

  execute() {
    this.receiver.off();
  }

  undo() {
    this.receiver.on();
  }
}

// concrete commands
class FanOn extends ICommand {
  constructor() {
    super();
    this.receiver = new Fan();
  }

  execute() {
    this.receiver.on();
  }

  undo() {
    this.receiver.off();
  }
}

class FanOff extends ICommand {
  constructor() {
    super();
    this.receiver = new Fan();
  }

  execute() {
    this.receiver.off();
  }

  undo() {
    this.receiver.on();
  }
}

// receiver
class LightBulb {
  on() {
    console.log(`Light bulb is On`);
  }

  off() {
    console.log(`Light bulb is Off`);
  }
}

// receiver
class Fan {
  on() {
    console.log(`Fan is On`);
  }

  off() {
    console.log(`Fan is Off`);
  }
}

// invoker
class Remote {
  constructor() {
    this.history = [];
  }

  execute(command) {
    command.execute();
    this.history.push(command);
  }

  undo() {
    const lastCommand = this.history.pop();
    if (lastCommand) {
      lastCommand.undo();
    }
  }
}

// invoker
const remote = new Remote();
// receiver
const bulb = new LightBulb();
const fan = new Fan();

const lightOnCommand = new LightOn();
const lightOffCommand = new LightOff();

const fanOnCommand = new FanOn();
const fanOffCommand = new FanOff();

remote.execute(lightOnCommand);
remote.execute(lightOffCommand);

remote.undo();

remote.execute(fanOnCommand);
remote.execute(fanOffCommand);
