// The Visitor design pattern is a behavioural design pattern that lets you add further operations to objects
// without having to modify them. It allows you to define new operations on an object structure without changing
// the classes of the elements on which it operates. This pattern separates an algorithm from an object structure
// by moving the logic into a separate object, called the visitor.

// The key components of this pattern are the Visitor, ConcreteVisitors, Element, ConcreteElements

// we generally preper/use this pattern when the operations are not fixed, it may increase in future. But the number of elements
// are fixed. they rairly expand.

// like in Document Class we have fixed types of document/elements (text,pdf,word) but the operations may extends like
// (add,resove,calculateSize,compress etc)

// Use-case: Applying operations to nodes in a structure without changing their classes — rarely used in UI.

// Interview Q: Can you think of a scenario where you need to traverse a complex data structure and apply different operations per node?

// Visitor design pattern in JavaScript
// https://www.geeksforgeeks.org/system-design/visitor-pattern-javascript-design-patterns/

// VISITOR PATTERN
class CalculateVisiter {
  visitCircle(circle) {}
  visitSquare(square) {}
  visitTriangle(triangle) {}
}

// CONCREATE VISITERS
class AreaCalculater extends CalculateVisiter {
  visitCircle(circle) {
    return Math.PI * Math.pow(circle.radius, 2);
  }
  visitSquare(square) {
    return Math.pow(square.side, 2);
  }

  visitTriangle(triangle) {
    const s = (triangle.sideA + triangle.sideB + triangle.sideC) / 2;
    return Math.sqrt(
      s * (s - triangle.sideA) * (s - triangle.sideB) * (s - triangle.sideC)
    );
  }
}

class PerimeterCalculater extends CalculateVisiter {
  visitCircle(circle) {
    return 2 * Math.PI * circle.radius;
  }
  visitSquare(square) {
    return 4 * square.side;
  }

  visitTriangle(triangle) {
    return triangle.sideA + triangle.sideB + triangle.sideC;
  }
}

// Concrete Elements
class Circle {
  constructor(radius) {
    this.radius = radius;
  }

  accept(visitor) {
    return visitor.visitCircle(this);
  }
}

class Square {
  constructor(side) {
    this.side = side;
  }

  accept(visitor) {
    return visitor.visitSquare(this);
  }
}

class Triangle {
  constructor(sideA, sideB, sideC) {
    this.sideA = sideA;
    this.sideB = sideB;
    this.sideC = sideC;
  }

  accept(visitor) {
    return visitor.visitTriangle(this);
  }
}

const circle = new Circle(5);
const square = new Square(5);
const tri = new Triangle(5, 4, 5);

const area = new AreaCalculater();
const peri = new PerimeterCalculater();

console.log(circle.accept(area));
console.log(circle.accept(peri));

console.log(square.accept(area));
console.log(square.accept(peri));

console.log(tri.accept(area));
console.log(tri.accept(peri));

// ----------------------------------------------------------------------
// Real World Example

// You’re building a collaborative document editor.
// Requirements keep changing: last sprint you needed to export to PDF,
// this sprint you need spell check, next sprint you need to generate a summary.
// How would you design the system so you can add new behaviors without changing your core document classes?"

// Document/Elements
//  ├── Paragraph("Hello World")
//  ├── Image("cat.png")
//  ├── Table(3x3)

//  Operations
//  ├── HTMLExporter
//  ├── SpellChecker
//  ├── WordCounter

class DocumentVisitor {
  visitParagraph(para) {}
  visitImage(img) {}
  visitTable(table) {}
}

class HTMLExporter extends DocumentVisitor {
  visitParagraph(para) {
    console.log("Export para text in HTML", para.text);
  }
  visitImage(img) {
    console.log("Export img in HTML", img.name);
  }
  visitTable(table) {
    console.log("Export table in HTML", table.data);
  }
}

class WordCounter extends DocumentVisitor {
  visitParagraph(para) {
    return para.text.length;
  }
  visitImage(img) {
    return img.name.length;
  }
  visitTable(table) {
    return table.data.length;
  }
}

class SpellChecker extends DocumentVisitor {
  visitParagraph(para) {
    console.log("checking spell of Para", para.text);
  }
  visitImage(img) {
    console.log("checking spell of Image", img.name);
  }
  visitTable(table) {
    console.log("checking spell of table", table.data);
  }
}

class Paragraph {
  constructor(text) {
    this.text = text;
  }
  accept(visitor) {
    return visitor.visitParagraph(this);
  }
}

class Image {
  constructor(name, size) {
    this.name = name;
    this.size = size;
  }
  accept(visitor) {
    return visitor.visitImage(this);
  }
}

class Table {
  constructor(data) {
    this.data = data;
  }
  accept(visitor) {
    return visitor.visitTable(this);
  }
}

const para = new Paragraph("Paras is a good boy");
const img = new Image("img.png", 200);
const table = new Table("table data");

para.accept(new HTMLExporter());
para.accept(new SpellChecker());
console.log(para.accept(new WordCounter()));

console.log("------------------------");

img.accept(new HTMLExporter());
img.accept(new SpellChecker());
console.log(img.accept(new WordCounter()));

console.log("------------------------");

table.accept(new HTMLExporter());
table.accept(new SpellChecker());
console.log(table.accept(new WordCounter()));
