// ONLY BACIS FEATURES
class IFile {
  render() {}
}

class Text extends IFile {
  constructor(text) {
    super();
    this.text = text;
  }

  render() {
    return this.text;
  }
}

class Image extends IFile {
  constructor(path) {
    super();
    this.path = path;
  }

  render() {
    return `[Image: ${this.path}]`;
  }
}

class Document {
  constructor() {
    this.elements = [];
  }

  addElement(elem) {
    this.elements.push(elem);
  }

  getElements() {
    return this.elements;
  }
}

class DocumentRender {
  // either pass in constructor or directly create object
  constructor(document) {
    this.document = document;
  }

  render() {
    const elements = this.document.getElements();
    let content = "";
    for (let elem of elements) {
      content += `${elem.render()}\n`;
    }
    return content;
  }
}

class DocumentEditor {
  constructor(document) {
    this.document = document;
  }
  addImage(path) {
    const img = new Image(path);
    this.document.addElement(img);
  }

  addText(text) {
    this.document.addElement(new Text(text));
  }
}

class Storage {
  saveTo(data) {}
}

class SaveToFile extends Storage {
  saveTo(data) {
    console.log("Saving to File data.txt");
    console.log(data);
  }
}

class SaveToDB extends Storage {
  saveTo(data) {
    console.log("Saving to DB Document");
    console.log(data);
  }
}

// client
const document = new Document();
const documentRender = new DocumentRender(document);
const docEditor = new DocumentEditor(document);
const store = new SaveToFile();

docEditor.addText("Hi!, I am Paras");
docEditor.addText("I am a Senior Engineer");
docEditor.addImage("image.png");
docEditor.addText("Have a nice day!!!!!");

const content = documentRender.render();
console.log(content);
store.saveTo(content);

// ---------------------------------------------------------------------------

// RICH TEXT EDITOR
// Base IFile class (interface)
class IFile {
  render() {}
}

// Text element with formatting support
class Text extends IFile {
  constructor(text, { bold = false, italic = false } = {}) {
    super();
    this.text = text;
    this.bold = bold;
    this.italic = italic;
  }
  render() {
    let t = this.text;
    if (this.bold) t = `**${t}**`;
    if (this.italic) t = `*${t}*`;
    return t;
  }
}

// Image element
class Image extends IFile {
  constructor(path) {
    super();
    this.path = path;
  }
  render() {
    return `[Image: ${this.path}]`;
  }
}

// Table element
class Table extends IFile {
  constructor(data) {
    super();
    this.data = data; // Array of arrays
  }
  render() {
    return this.data.map((row) => row.join(" | ")).join("\n");
  }
}

// Document object holds elements
class Document {
  constructor() {
    this.elements = [];
  }

  addElement(elem, index = this.elements.length) {
    this.elements.splice(index, 0, elem);
  }
  removeElement(index) {
    this.elements.splice(index, 1);
  }
  updateElement(index, newElem) {
    this.elements[index] = newElem;
  }
  getElements() {
    return this.elements;
  }
}

// Renders the whole document
class DocumentRender {
  constructor(document) {
    this.document = document;
  }
  render() {
    return (
      this.document
        .getElements()
        .map((elem) => elem.render())
        .join("\n") + "\n"
    );
  }
}

// Document editing support
class DocumentEditor {
  constructor(document) {
    this.document = document;
  }
  addText(text, formattingOptions = {}, index) {
    this.document.addElement(new Text(text, formattingOptions), index);
  }
  addImage(path, index) {
    this.document.addElement(new Image(path), index);
  }
  addTable(data, index) {
    this.document.addElement(new Table(data), index);
  }
  removeElement(index) {
    this.document.removeElement(index);
  }
  updateText(index, newText, formattingOptions = {}) {
    this.document.updateElement(index, new Text(newText, formattingOptions));
  }
}

// Undo/Redo functionality
class DocumentHistory {
  constructor(document) {
    this.document = document;
    this.history = [];
    this.redoStack = [];
  }
  save() {
    this.history.push(JSON.stringify(this.document.getElements()));
    this.redoStack = [];
  }
  undo() {
    if (this.history.length === 0) return;
    let state = this.history.pop();
    this.redoStack.push(JSON.stringify(this.document.getElements()));
    // Now the last element in history is the previous state
    const prevState = this.history[this.history.length - 1];
    this.document.elements = JSON.parse(prevState).map((elem) => {
      if ("path" in elem) return new Image(elem.path);
      if ("data" in elem) return new Table(elem.data);
      return new Text(elem.text, { bold: elem.bold, italic: elem.italic });
    });
  }
  redo() {
    if (this.redoStack.length === 0) return;
    let state = this.redoStack.pop();
    this.history.push(JSON.stringify(this.document.getElements()));
    this.document.elements = JSON.parse(state).map((elem) => {
      if ("path" in elem) return new Image(elem.path);
      if ("data" in elem) return new Table(elem.data);
      return new Text(elem.text, { bold: elem.bold, italic: elem.italic });
    });
  }
}

// Basic Storage implementation
class Storage {
  saveTo(data) {}
}
class SaveToFile extends Storage {
  saveTo(data) {
    console.log("Saving to File data.txt");
    console.log(data);
  }
}
class SaveToDB extends Storage {
  saveTo(data) {
    console.log("Saving to DB Document");
    console.log(data);
  }
}

// ---------- USAGE EXAMPLE -----------
const document1 = new Document();
const history = new DocumentHistory(document1);
const editor = new DocumentEditor(document1);
const renderer = new DocumentRender(document1);
const storage = new SaveToFile();

editor.addText("Hello World", { bold: true, italic: true });
history.save();

editor.addImage("image1.png");
history.save();

editor.addTable([
  ["Name", "Score"],
  ["Alice", "95"],
  ["Bob", "89"],
]);
history.save();

console.log("--- Document ---");
console.log(renderer.render());

console.log("--- Undo ---");
history.undo();
console.log(renderer.render());

console.log("--- Redo ---");
history.redo();
console.log(renderer.render());

storage.saveTo(renderer.render());
