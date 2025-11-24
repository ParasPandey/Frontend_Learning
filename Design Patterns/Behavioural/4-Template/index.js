// Template Method/Design Pattern in JavaScript (Follow same steps or template, steps to create maggii)
// https://medium.com/@artemkhrenov/the-template-method-pattern-in-modern-javascript-building-flexible-workflows-with-a-solid-e640070ee436
// https://www.geeksforgeeks.org/system-design/template-method-javascript-design-patterns/

// The Template Method is a behavioural design pattern that defines the skeleton of an algorithm in a method,
//  deferring some steps to subclasses. This pattern allows subclasses to redefine certain steps of an algorithm
//  without changing the algorithm's structure. It promotes code reuse and ensures that the core algorithm
// remains consistent while allowing flexibility in the specific steps of the process.

// The Template Method Design Pattern is a behavioral design pattern that provides a blueprint for organizing code,
//  making it flexible and easy to extend. With this pattern, you define the core steps of an algorithm in a method
//  but allow subclasses to override specific steps without changing the overall structure.
//  Think of it like setting up a recipe: the main steps stay the same, but you can tweak parts to add unique flavors.

// STANDARD QUESTION (Real Life Example)
// 1 - Anywhere we have to follow a same pattern/same order of execution
// 2 - Pattern to do Payment(same steps for each type of payment)

// Use-case: Creating a base component with common logic but customizable child implementations (e.g., different form steps).

// Interview Q: How would you design a form wizard where each step shares common logic but differs in rendering?

// Functional
// Template method logic — reusable for all payment types
function createPaymentProcessor({
  validateRequest,
  debitMoneyFromSender,
  creditMoneyToReceiver,
  sendSuccessMessage,
}) {
  return function processPayment(sender, receiver, amount) {
    try {
      const isValid = validateRequest(sender, receiver, amount);
      if (isValid) {
        debitMoneyFromSender(sender, amount);
        creditMoneyToReceiver(sender, receiver, amount);
        sendSuccessMessage(sender, receiver, amount);
      }
    } catch (e) {
      console.error("Error:", e.message);
    }
  };
}

// === Shared utility functions ===

function defaultDebit(account, money) {
  const senderBalance = Math.floor(Math.random() * (10000 - 1000 + 1)) + 1000;
  if (money > senderBalance) {
    console.log("Insufficient balance!!!!");
    throw new Error("Insufficient balance!!!!");
  }
  console.log(`Amount ${money} has been debited from ${account}`);
  console.log(`Net Balance: ${senderBalance - money}`);
}

function defaultCredit(sender, receiver, money) {
  console.log(
    `Amount ${money} has been credited to ${receiver} from ${sender}`
  );
}

function defaultSuccess(sender, receiver, amount) {
  console.log(`${sender} sent ₹${amount} to ${receiver}`);
}

// === OneToOne Payment ===

const oneToOnePayment = createPaymentProcessor({
  validateRequest: (sender, receiver, amount) => {
    if (!sender || !receiver || !amount) {
      console.log("Please provide all payment details");
      return false;
    }
    if (amount < 500) {
      console.log("Amount must be at least ₹500");
      return false;
    }
    return true;
  },
  debitMoneyFromSender: defaultDebit,
  creditMoneyToReceiver: defaultCredit,
  sendSuccessMessage: defaultSuccess,
});

// === Merchant Payment ===

const merchantPayment = createPaymentProcessor({
  validateRequest: (sender, receiver, amount) => {
    if (!sender || !receiver || !amount) {
      console.log("Please provide all payment details");
      return false;
    }
    if (amount < 1000) {
      console.log("Amount must be at least ₹1000 for merchant payments");
      return false;
    }
    return true;
  },
  debitMoneyFromSender: (account, money) => {
    const senderBalance = Math.floor(Math.random() * (10000 - 1000 + 1)) + 1000;
    console.log(`Amount ${money} has been debited from ${account}`);
    console.log(`Net Balance: ${senderBalance - money}`);
  },
  creditMoneyToReceiver: defaultCredit,
  sendSuccessMessage: defaultSuccess,
});

// === Usage ===

console.log("\n--- OneToOne Payment ---");
oneToOnePayment("Paras", "Paul", 1200);

console.log("\n--- Merchant Payment (invalid amount) ---");
merchantPayment("Paras", "Amazon", 800);

console.log("\n--- Merchant Payment (valid amount) ---");
merchantPayment("Paras", "Amazon", 1500);

// -----------------------------------------------------------

// using classes

class StartPayment {
  validateRequest = function (sender, receiver, ammount) {};
  debitMoneyFromSender = function (account, money) {
    // const senderBalance = getSenderBalance()
    const senderBalance = Math.floor(Math.random() * (10000 - 1000 + 1)) + 1000;
    if (money > senderBalance) {
      console.log("Insufficient balance!!!!");
      throw new Error("Insufficient balance!!!!");
    } else {
      console.log(`Ammount ${money} has beed debited from ${account}`);
      console.log(`Net Balance: ${senderBalance - money}`);
    }
  };
  creditMoneyToReceiver = function (sender, receiver, money) {
    console.log(
      `Ammount ${money} has beed credited to ${receiver} account from ${sender}`
    );
  };
  sendSuccessMessage = function (senderAccount, receiverAccount, ammount) {
    console.log(
      `${senderAccount} send ${ammount} rupees to ${receiverAccount}`
    );
  };

  processPayment = function (sender, receiver, ammount) {
    try {
      const isValid = this.validateRequest(sender, receiver, ammount);
      if (isValid) {
        this.debitMoneyFromSender(sender, ammount);
        this.creditMoneyToReceiver(sender, receiver, ammount);
        this.sendSuccessMessage(sender, receiver, ammount);
      }
    } catch (e) {
      console.log(e);
    }
  };
}

class OneToOnePayment extends StartPayment {
  validateRequest = function (sender, receiver, ammount) {
    if (!sender) {
      console.log("please provide sender details");
      return false;
    }
    if (!receiver) {
      console.log("please provide receiver details");
      return false;
    }
    if (!ammount) {
      console.log("please provide ammount details");
      return false;
    }
    if (ammount < 500) {
      console.log("please provide ammount greater then 499");
      return false;
    }
    return true;
  };
}

class MerchentPayment extends StartPayment {
  validateRequest = function (sender, receiver, ammount) {
    if (!sender) {
      console.log("please provide sender details");
      return false;
    }
    if (!receiver) {
      console.log("please provide receiver details");
      return false;
    }
    if (!ammount) {
      console.log("please provide ammount details");
      return false;
    }
    if (ammount < 1000) {
      console.log("please provide ammount greater then 1000");
      return false;
    }
    return true;
  };

  debitMoneyFromSender = function (account, money) {
    const senderBalance = Math.floor(Math.random() * (10000 - 1000 + 1)) + 1000;
    const net = senderBalance - money;

    console.log(`Ammount ${money} has beed debited from ${account}`);
    console.log(`Net Balance: ${net}`);
  };
}

const oneToOnePayment1 = new OneToOnePayment();
const merchentPayment1 = new MerchentPayment();

oneToOnePayment1.processPayment("paras", "paul", 11500);
merchentPayment1.processPayment("paras", "paul", 500);

// ------------------------------------------------------------------------------------
// Email Template
class IEmailTemplate {
  constructor() {
    if (this.constructor === IEmailTemplate) {
      throw new Error("Cannot instantiate abstract class IEmailTemplate");
    }
    this.content = "";
  }

  enterSendTo(email) {
    throw new Error("enterSendTo() must be implemented");
  }

  enterCC(email) {
    throw new Error("enterCC() must be implemented");
  }

  enterSubject(text) {
    throw new Error("enterSubject() must be implemented");
  }

  enterBody(text) {
    throw new Error("enterBody() must be implemented");
  }

  // 💡 Template method (fixed logic)
  send(email, cc, subject, body) {
    console.log("📤 Email sending...");
    this.enterSendTo(email);
    this.enterCC(cc);
    this.enterSubject(subject);
    this.enterBody(body);
    console.log("\n📩 Final Email Content:\n" + this.content);
    console.log("✅ Email sent!");
  }
}

class Mail extends IEmailTemplate {
  enterSendTo(email) {
    this.content += `EmailTo: ${email} - `;
  }

  enterCC(email) {
    this.content += `EmailCC: ${email} - `;
  }

  enterSubject(text) {
    this.content += `Subject: ${text} - `;
  }

  enterBody(text) {
    this.content += `Body: ${text}.`;
  }
}
const mail = new Mail();
mail.send("paras@gmail.com", "paul@cc.com", "Subject", "Body");
