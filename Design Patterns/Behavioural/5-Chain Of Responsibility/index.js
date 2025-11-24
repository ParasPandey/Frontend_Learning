// Chain of responsibility design pattern in JavaScript (build logger or ATM)
// https://medium.com/@artemkhrenov/the-chain-of-responsibility-pattern-in-javascript-building-elegant-request-handlers-b9a72a16d7cc
// https://www.geeksforgeeks.org/system-design/chain-of-responsibility-method-design-pattern-in-javascript/

// The Chain of Responsibility pattern is a behavioural design pattern that allows an object to pass a request
//  along a chain of potential handlers until one of the handlers processes the request.
// This pattern decouples the sender and receiver of the request, providing flexibility in how requests are handled.

// STANDARD QUESTION
// 1 - LOGGER

// Use-case: Multi-step validation logic (e.g., form fields or input sanitization).

// Interview Q: How would you design a flexible validation pipeline where new rules can be added without modifying existing logic?

// Abstract base handler class
class Handler {
  constructor() {
    this.nextHandler = null;
  }

  // Method to set the next handler in the chain
  setNext(handler) {
    this.nextHandler = handler;
    // Return handler to allow chaining
    return handler;
  }

  // Method to handle requests
  handle(request) {
    // If this handler can't handle the request and there's another handler,
    // pass the request to the next handler
    if (this.nextHandler) return this.nextHandler.handle(request);

    // If there's no next handler, return null or a default response
    return null;
  }
}

// Concrete handler implementations
class EmailValidator extends Handler {
  handle(request) {
    // Check if the request has a valid email
    if (!request.email || !request.email.includes("@")) {
      return { valid: false, error: "Invalid email format" };
    }

    // If this handler validates successfully, pass to next handler
    return super.handle(request);
  }
}

class PasswordValidator extends Handler {
  handle(request) {
    // Check if password meets minimum requirements
    if (!request.password || request.password.length < 8) {
      return { valid: false, error: "Password must be at least 8 characters" };
    }

    // If this handler validates successfully, pass to next handler
    return super.handle(request);
  }
}

class UsernameValidator extends Handler {
  handle(request) {
    // Check if username exists and has valid length
    if (!request.username || request.username.length < 3) {
      return { valid: false, error: "Username must be at least 3 characters" };
    }

    // If all validations pass, return success
    return super.handle(request) || { valid: true };
  }
}

// Usage example
function validateForm(formData) {
  // Create handlers
  const emailValidator = new EmailValidator();
  const passwordValidator = new PasswordValidator();
  const usernameValidator = new UsernameValidator();

  // Set up the chain
  emailValidator.setNext(passwordValidator).setNext(usernameValidator);

  // Pass request through the chain
  return emailValidator.handle(formData);
}

// Test with valid data
const validForm = {
  email: "user@example.com",
  password: "securepass123",
  username: "johndoe",
};
console.log(validateForm(validForm)); // { valid: true }

// Test with invalid email
const invalidEmail = {
  email: "userexample.com", // Missing @ symbol
  password: "securepass123",
  username: "johndoe",
};
console.log(validateForm(invalidEmail)); // { valid: false, error: 'Invalid email format' }

// ----------------------------------------------------------------------------
// build logger
// abstract Handler
class Logger {
  nextHandler = null;

  next(handler) {
    this.nextHandler = handler;
    return this.nextHandler;
  }

  handle(action) {
    if (this.nextHandler) {
      this.nextHandler.handle(action);
    } else {
      console.warn("Not able to fulfill request");
    }
  }
}

class InfoLogger extends Logger {
  handle(action) {
    if (action.type === "INFO") {
      console.log(`Info - ${action.message}`);
    } else {
      super.handle(action);
    }
  }
}

class DebugLogger extends Logger {
  handle(action) {
    if (action.type === "DEBUG") {
      console.log(`DEBUG - ${action.message}`);
    } else {
      super.handle(action);
    }
  }
}

class ErrorLogger extends Logger {
  handle(action) {
    if (action.type === "ERROR") {
      console.error(`Error - ${action.message}`);
    } else {
      super.handle(action);
    }
  }
}

// use singleton design patter to create object
const logger = new Logger();
const infoLogge = new InfoLogger();
const debugLogge = new DebugLogger();
const errorLogge = new ErrorLogger();

logger.next(infoLogge);
infoLogge.next(debugLogge);
debugLogge.next(errorLogge);

const log1 = { type: "INFO", message: "User Logged in successfully" };

const log2 = {
  type: "DEBUG",
  message: "User Logged in successfully with 1 warning",
};

const log3 = { type: "ERROR", message: "User Logged in failed with error" };

logger.handle(log1);
logger.handle(log2);
logger.handle(log3);

// -----------------------------------------------------

class IssueHandler {
  constructor() {
    this.nextHandler = null;
  }

  setNext(handler) {
    this.nextHandler = handler;
    return handler;
  }

  handleRequest(request) {
    if (this.nextHandler) {
      return this.nextHandler.handleRequest(request);
    }
    return null;
  }
}

class FrontendHandler extends IssueHandler {
  handleRequest(request) {
    if (request.type === "UI" || request.type === "unknown") {
      const keywords = ["API", "Salesforce", "Logik", "Permission"];
      const found = keywords.some((word) => request.detail.includes(word));
      if (!found) {
        return `Issue:${request.detail}, will be handle by frontend team`;
      }
    }
    return super.handleRequest(request);
  }
}

class BackendHandler extends IssueHandler {
  handleRequest(request) {
    if (request.type === "API" || request.type === "unknown") {
      const keywords = ["Logik", "Salesforce", "Permission"];
      const found = keywords.some((word) => request.detail.includes(word));
      if (!found) {
        return `Issue:${request.detail}, will be handle by backend team`;
      }
    }
    return super.handleRequest(request);
  }
}

class SalesforceHandler extends IssueHandler {
  handleRequest(request) {
    if (request.type === "Salesforce" || request.type === "unknown") {
      const keywords = ["Configuration", "NDI"];
      const found = keywords.some((word) => request.detail.includes(word));
      if (!found) {
        return `Issue:${request.detail}, will be handle by salesforce team`;
      }
    }
    return super.handleRequest(request);
  }
}

class ManagerHandler extends IssueHandler {
  handleRequest(request) {
    return `Issue:${request.detail}, will be raising with client`;
  }
}

const frontendHandler = new FrontendHandler();
const backendHandler = new BackendHandler();
const salesforceHandler = new SalesforceHandler();
const managerHandler = new ManagerHandler();

frontendHandler
  .setNext(backendHandler)
  .setNext(salesforceHandler)
  .setNext(managerHandler);

const issue1 = { type: "API", detail: "API is giving 400 error" };
const issue2 = { type: "Salesforce", detail: "Salesforce is giving 400 error" };
const issue3 = { type: "API", detail: "Logik is giving 400 error" };
const issue4 = { type: "UI", detail: "UI is distorted" };
const issue5 = { type: "API", detail: "NDI is giving 400 error" };
const issue6 = { type: "Salesforce", detail: "Salesforce is giving 400 error" };
const issue7 = { type: "unknown", detail: "Permission issue" };

console.log("--------------------------");
console.log(frontendHandler.handleRequest(issue1));
console.log("--------------------------");
console.log(frontendHandler.handleRequest(issue2));
console.log("--------------------------");
console.log(frontendHandler.handleRequest(issue3));
console.log("--------------------------");
console.log(frontendHandler.handleRequest(issue4));
console.log("--------------------------");
console.log(frontendHandler.handleRequest(issue5));
console.log("--------------------------");
console.log(frontendHandler.handleRequest(issue6));
console.log("--------------------------");
console.log(frontendHandler.handleRequest(issue7));
