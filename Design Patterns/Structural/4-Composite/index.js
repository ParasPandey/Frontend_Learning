// Composite design pattern in JavaScript (Tree like structure like File System and Menu with sub menu)
// https://medium.com/@artemkhrenov/composite-pattern-implementation-in-javascript-160aa5ef9fe2
// https://www.geeksforgeeks.org/system-design/composite-design-pattern-javascript-design-patterns/

// The Composite design pattern is a structural pattern that allows you to compose objects into tree structures
//  to represent part-whole hierarchies. This pattern enables clients to treat individual objects and compositions of objects
// uniformly. The key components of this pattern are:
// 1 - Components : : Declares the interface for objects in the composition. It can include default behaviour for
//  the interface common to all classes.
// 2 - Leaf: : Represents leaf objects in the composition. A leaf cannot have any children.
//3 - Composite: : Represents an object that has children. It defines behaviours for components having children and
//  implements child-related operations.
// 4 - Client: : Manipulates objects in the composition through the component interface.

// file system
// FileGroup ----> Folder --------> Files

// STANDARD QUESTION (Real Life Example)
// 1 -Any Tree like structure or parent child
// 2 - File System
// 3 - Nested Checkbox

// Use-case: Recursive UI rendering (e.g., nested comments, file trees).

// Interview Q: How can you render a recursive component tree such as nested comments using a composite-like structure?

// just a interface
const FileGroup = () => {
  function getName() {}
  function getSize() {}
  function ls() {}
  function openAll() {}
  function cd() {}
  function isFolder() {}
  function count() {}
  return {
    name,
    size,
    getName,
    getSize,
    ls,
    openAll,
    cd,
    isFolder,
    getCount,
  };
};

const File = (name, size) => {
  function getName() {
    return name;
  }
  function getSize() {
    return size;
  }
  function ls() {
    return name;
  }
  function openAll() {
    return name;
  }
  function cd() {
    return null;
  }
  function isFolder() {
    return false;
  }
  function getCount() {
    return 1;
  }

  return {
    name,
    getName,
    getSize,
    ls,
    openAll,
    cd,
    isFolder,
    getCount,
  };
};

const Folder = (name) => {
  const children = [];
  function add(component) {
    children.push(component);
  }
  function getName() {
    return name;
  }
  function getSize() {
    let size = 0;
    for (let child of children) {
      size += child.getSize();
    }
    return size;
  }
  function ls() {
    for (let child of children) {
      console.log(child.getName());
    }
  }
  function openAll() {
    for (let child of children) {
      console.log(child.getName());
      child.openAll();
    }
  }
  function cd(target) {
    for (let child of children) {
      if (child.isFolder() && child.getName() === target) {
        return child;
      }
    }
    return null;
  }
  function isFolder() {
    return true;
  }
  function getCount() {
    let count = 0;
    for (let child of children) {
      count += child.getCount();
    }
    return count;
  }
  return {
    name,
    getName,
    add,
    getSize,
    ls,
    openAll,
    cd,
    isFolder,
    getCount,
  };
};

const root = Folder("root");
root.add(Folder("study"));
root.add(Folder("music"));
root.add(Folder("games"));

console.log("---------------------");

const games = root.cd("games");
const codFolder = Folder("cod");
codFolder.add(File("cod.exe", 3234234));
codFolder.add(File("cod.txt", 323));

games.add(codFolder);
games.add(File("tekken.exe", 2000));
games.add(File("wwe.exe", 12333));

const study = root.cd("study");
const react = Folder("react");
react.add(File("video.mp4", 3324234));
react.add(File("video2.mp4", 34434));

study.add(react);

const music = root.cd("music");
music.add(File("song1.mp3", 3242343));

console.log("OpenAll on root");
root.openAll();
console.log("---------------------");

console.log("getName on root");
console.log(root.getName());
console.log("---------------------");

console.log("getSize on root");
console.log(root.getSize());
console.log("---------------------");

console.log("ls on root");
root.ls();
console.log("---------------------");

console.log("isFolder on root");
console.log(root.isFolder());
console.log("---------------------");

console.log("getCount on root");
console.log(root.getCount());
console.log("---------------------");

// USING CLASS

// Abstract Component
class FileSystemComponent {
  constructor(name) {
    this.name = name;
  }
  getName() {
    return this.name;
  }
  getSize() {
    throw new Error("getSize() must be implemented");
  }
  ls() {
    throw new Error("ls() must be implemented");
  }
  openAll() {
    throw new Error("openAll() must be implemented");
  }
  cd(target) {
    return null;
  }
  isFolder() {
    return false;
  }
  getCount() {
    return 1;
  }
  printTree(indent = 0) {
    throw new Error("printTree() must be implemented");
  }
}

// Leaf
class File1 extends FileSystemComponent {
  constructor(name, size) {
    super(name);
    this.size = size;
  }

  getSize() {
    return this.size;
  }

  ls() {
    return this.getName();
  }

  openAll() {
    console.log(`Opening file: ${this.getName()}`);
  }

  printTree(indent = 0) {
    console.log(
      `${" ".repeat(indent * 2)}- ${this.getName()} (${this.getSize()} bytes)`
    );
  }
}

// Composite
class Folder1 extends FileSystemComponent {
  constructor(name) {
    super(name);
    this.children = [];
  }

  add(component) {
    this.children.push(component);
  }

  getSize() {
    return this.children.reduce((sum, child) => sum + child.getSize(), 0);
  }

  ls() {
    this.children.forEach((child) => console.log(child.getName()));
  }

  openAll() {
    console.log(`Opening folder: ${this.getName()}`);
    this.children.forEach((child) => child.openAll());
  }

  cd(target) {
    for (let child of this.children) {
      if (child.isFolder() && child.getName() === target) {
        return child;
      }
    }
    return null;
  }

  isFolder() {
    return true;
  }

  getCount() {
    return this.children.reduce((count, child) => count + child.getCount(), 0);
  }

  printTree(indent = 0) {
    console.log(`${" ".repeat(indent * 2)}+ ${this.getName()}`);
    this.children.forEach((child) => child.printTree(indent + 1));
  }
}

const root1 = new Folder1("root");
const study1 = new Folder1("study");
const music1 = new Folder1("music");
const games1 = new Folder1("games");

root1.add(study1);
root1.add(music1);
root1.add(games1);

const cod1 = new Folder("cod");
cod1.add(new File("cod.exe", 3200000));
cod1.add(new File("cod.txt", 300));
games1.add(cod);
games1.add(new File("tekken.exe", 2000));
games1.add(new File("wwe.exe", 12333));

const react1 = new Folder("react");
react1.add(new File("video.mp4", 3324234));
react1.add(new File("video2.mp4", 34434));
study1.add(react);

music1.add(new File("song1.mp3", 3242343));

console.log("\n---- Tree Structure ----");
root1.printTree();

console.log("\n---- Open All ----");
root1.openAll();

console.log("\n---- Total size ----");
console.log(root1.getSize(), "bytes");

console.log("\n---- Total file count ----");
console.log(root1.getCount(), "files");

///////////////////////////////////////////////////////////////////////
// Let's create a more advanced implementation of the Composite design pattern by simulating a graphic editor
//  where we can group and manipulate graphic objects like circles and squares.
// GRAPHIC EDITOR

class IGraphicUI {
  getName() {}
  draw() {}
  add(graphic) {}
  remove(graphic) {}
  getChild(index) {}
  getAll() {}
}

class Circle extends IGraphicUI {
  constructor(name) {
    super();
    this.name = name;
  }
  getName() {
    return this.name;
  }
  draw() {
    console.log(`Drawing a Circle with name: `, this.name);
  }
  getAll() {
    this.getName();
  }
}

class Square extends IGraphicUI {
  constructor(name) {
    super();
    this.name = name;
  }
  getName() {
    return this.name;
  }

  draw() {
    console.log(`Drawing a Square with name: `, this.name);
  }
  getAll() {
    this.getName();
  }
}

class GraphicGroup extends IGraphicUI {
  constructor(name) {
    super();
    this.name = name;
    this.graphics = [];
  }

  getName() {
    return this.name;
  }
  add(graphic) {
    this.graphics.push(graphic);
  }
  remove(graphic) {
    this.graphics = this.graphics?.filter((g) => g !== graphic);
  }

  getChild(index) {
    if (index < this.graphics.length) {
      return this.graphics[index];
    }
    console.log("index is invalid");
  }

  getAll() {
    for (let graphic of this.graphics) {
      console.log(graphic.getName());
      graphic.getAll();
    }
  }

  draw() {
    console.log("Drawing a graphic group with name:", this.name);
    for (let graphic of this.graphics) {
      graphic.draw();
    }
  }
}

const graphic = new GraphicGroup("group 1");
const circle1 = new Circle("circle1");
const circle2 = new Circle("circle2");
const square1 = new Square("square1");
const square2 = new Square("square2");

graphic.add(circle1);
graphic.add(circle2);

const graphic2 = new GraphicGroup("group 2");
graphic.add(graphic2);

graphic2.add(square1);
graphic2.add(square2);

graphic.draw();
