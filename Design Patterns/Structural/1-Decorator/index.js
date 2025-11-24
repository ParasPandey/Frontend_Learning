//Decorator Design Pattern  in JavaScript (HOC in react)
// Coffee Machine, Pizza Creating, Product Pricing
// https://medium.com/@artemkhrenov/the-decorator-pattern-in-modern-javascript-adding-functionality-without-breaking-code-b43d9c237047
// https://www.geeksforgeeks.org/javascript/what-are-decorators-and-how-are-they-used-in-javascript/

//  The Decorator design pattern is a structural pattern that allows behaviour to be added to individual objects,
//  dynamically, without affecting the behaviour of other objects from the same class.
//  This is achieved by creating a set of decorator classes that are used to wrap concrete components.
//  The key components of this pattern are the Component, Concrete Component, Decorator and Concrete Decorator

// It is better to use Decorator instead of inheritence

// STANDARD QUESTION (Real Life Example)
// 1 - Text Editor to enhance text style like bold,italic etc

// Use-case: Enhancing components (e.g., HOCs in React like withAuth, withTheme).

// Interview Q: Explain how a Higher Order Component (HOC) is an example of the Decorator pattern.

// abstract class
class IPricing {
  constructor(price) {
    this.price = price;
  }
  getPrice() {}
}

class ConcretePricing extends IPricing {
  constructor(price) {
    super(price);
  }

  getPrice() {
    return this.price;
  }
}

class IDecorator {
  constructor(pricing) {
    this.pricing = pricing;
  }
  getPrice() {}
}

class DiscountDecorator extends IDecorator {
  constructor(pricing) {
    super(pricing);
  }
  getPrice() {
    const price = this.pricing.getPrice();
    return Math.floor(price - price / 10);
  }
}

class TaxDecorator extends IDecorator {
  constructor(pricing) {
    super(pricing);
  }
  getPrice() {
    const price = this.pricing.getPrice();
    return Math.floor(price + price * (18 / 100));
  }
}

let price = new ConcretePricing(234234);
console.log(`Pricing is:${price.getPrice()}`);

price = new DiscountDecorator(price);
console.log(`Pricing after discount is:${price.getPrice()}`);

price = new TaxDecorator(price);
console.log(`Pricing after adding tax is:${price.getPrice()}`);

//---------------------------------------------------------------
// Text Editor

class TextEditor {
  constructor() {
    this.text = "";
  }
  setText(text) {
    this.text = text;
  }
  getText() {
    return this.text;
  }
}

class TextDecorator {
  constructor(editor) {
    this.editor = editor;
  }
  getText() {
    return this.editor.getText();
  }
}

class BoldTextDecorator extends TextDecorator {
  getText() {
    console.log(this.editor.getText(), "is Bold");
  }
}

class ItalicTextDecorator extends TextDecorator {
  getText() {
    console.log(this.editor.getText(), "is Italic");
  }
}

class UnderlineTextDecorator extends TextDecorator {
  getText() {
    console.log(this.editor.getText(), "is underlined");
  }
}

const textEditor = new TextEditor();
textEditor.setText("Hi,I am Paras!!!");
console.log(textEditor.getText());

console.log("---------Added Bold Decorater----------");
textEditor = new BoldTextDecorator(textEditor);
textEditor.getText();

console.log("---------Added Italic Decorater----------");
textEditor = new ItalicTextDecorator(textEditor);
textEditor.getText();

console.log("---------Added Underline Decorater----------");
textEditor = new UnderlineTextDecorator(textEditor);
textEditor.getText();
