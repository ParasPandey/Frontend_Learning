//Factory/Abstract Factory Design Pattern in JavaScript
// when want to seperate the object creation logic from business logic
// https://www.geeksforgeeks.org/system-design/factory-method-in-javascript-design-pattern/

// 3 types:
// 1 - simple factory: 1 product abstract class and 1 concrete factory
// 2 - factory methods: 1 product abstract class and multiple concrete factories (updated verion of simple factory)
// 3 - abstract factory: multiple product abstract class and multiple concrete factories (updated verion of factory methods)

// Imp - Pattern	Use When...
// Factory	- You need to create one object out of many (Button/TextField/TextField).
// Abstract Factory	 - You want to create a set of related objects (like from LightTheme or DarkTheme).

// There is a similarity between Strategy and Factory design pattern, their UML diagram is also similar, so where to use what.
// if we want to change algorithms runtime then go for strategy and if want to seperate out object creation login then go for
// factory, only difference is INTEND

// Use-case: Dynamically generating components based on props (e.g., different form input types).

// Interview Q: How would you design a system that renders different UI widgets based on metadata from the backend?

// STANDARD QUESTION (Real Life Example)
// 1 - Notification System

// abstract product
class Button {
  render() {}
}
// abstract product
class TextField {
  render() {}
}
// abstract product
class Dropdown {
  render() {}
}

// concrete Products
class LightThemeButton extends Button {
  render() {
    console.log(`this is a light theme button`);
  }
}
// concrete Products
class LightThemeTextField extends TextField {
  render() {
    console.log(`this is a light theme textField`);
  }
}
// concrete Products
class LightThemeDropdown extends Dropdown {
  render() {
    console.log(`this is a light theme dropdown`);
  }
}
// concrete Products
class DarkThemeButton extends Button {
  render() {
    console.log(`this is a dark theme button`);
  }
}
// concrete Products
class DarkThemeTextField extends TextField {
  render() {
    console.log(`this is a dark theme textField`);
  }
}
// concrete Products
class DarkThemeDropdown extends Dropdown {
  render() {
    console.log(`this is a dark theme dropdown`);
  }
}
// abstract factory
class ThemeFactory {
  createButton() {}
  createDropdown() {}
  createTextField() {}
}

// concrete factory
class LightThemeFactory extends ThemeFactory {
  createButton() {
    return new LightThemeButton();
  }
  createDropdown() {
    return new LightThemeDropdown();
  }
  createTextField() {
    return new LightThemeTextField();
  }
}
// concrete factory
class DarkThemeFactory extends ThemeFactory {
  createButton() {
    return new DarkThemeButton();
  }
  createDropdown() {
    return new DarkThemeDropdown();
  }
  createTextField() {
    return new DarkThemeTextField();
  }
}

class FactoryGenerator {
  genetate(theme) {
    if (theme === "dark") {
      return new DarkThemeFactory();
    }
    return new LightThemeFactory();
  }
}

const theme = new FactoryGenerator();
const lightTheme = theme.genetate("light");
const ligntBtn = lightTheme.createButton();
const ligntDropdown = lightTheme.createDropdown();
const ligntTextfield = lightTheme.createTextField();
ligntBtn.render();
ligntDropdown.render();
ligntTextfield.render();

console.log("--------------------");

const darkTheme = theme.genetate("dark");
const darkBtn = darkTheme.createButton();
const darkDropdown = darkTheme.createDropdown();
const darkTextfield = darkTheme.createTextField();
darkBtn.render();
darkDropdown.render();
darkTextfield.render();

// --------------------------------------------------------------------
// Notifications (Email,SMS,Push)

class Notification {
  send() {}
}

class AWSEmailNotification extends Notification {
  constructor(email, message) {
    super();
    this.email = email;
    this.message = message;
  }
  send() {
    console.log(`send mailto:${this.email} using AWS, message:${this.message}`);
  }
}

class AzureEmailNotification extends Notification {
  constructor(email, message) {
    super();
    this.email = email;
    this.message = message;
  }
  send() {
    console.log(
      `send mailto:${this.email} using AZURE, message:${this.message}`
    );
  }
}

class SMSNotification extends Notification {
  constructor(number, message) {
    super();
    this.number = number;
    this.message = message;
  }
  send() {
    console.log(`send sms to:${this.number}, message:${this.message}`);
  }
}

class PushNotification extends Notification {
  constructor(deviceID, message) {
    super();
    this.deviceID = deviceID;
    this.message = message;
  }
  send() {
    console.log(
      `send notification to:${this.deviceID}, message:${this.message}`
    );
  }
}

class NotificationFactory {
  create() {}
}

class AWSNotificationFactory extends NotificationFactory {
  create(type, configuration) {
    switch (type) {
      case "email":
        return new AWSEmailNotification(
          configuration.email,
          configuration.message
        );
      case "push":
        return new PushNotification(
          configuration.deviceID,
          configuration.message
        );
      case "sms":
        return new SMSNotification(configuration.number, configuration.message);
      default:
      // code
    }
  }
}

class AzureNotificationFactory extends NotificationFactory {
  create(type, configuration) {
    switch (type) {
      case "email":
        return new AzureEmailNotification(
          configuration.email,
          configuration.message
        );
      case "push":
        return new PushNotification(
          configuration.deviceID,
          configuration.message
        );
      case "sms":
        return new SMSNotification(configuration.number, configuration.message);
      default:
      // code
    }
  }
}
const notification = new AzureNotificationFactory();
const sms = notification.create("email", {
  email: "paras@gmail.com",
  message: "HI",
});
sms.send();
