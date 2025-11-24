// 18 Adapter Design Pattern in JavaScript (need a mediater between existing code and new api/library)
// like a mapper eg - our dropdown use {lable,value} patter but api give response in other formate so we create mappers
// to convert our data according to dropdown) - use when we want to use 2 things with different interfaces
// https://medium.com/@artemkhrenov/adapter-pattern-implementation-in-javascript-d6f9f396090b
// https://www.geeksforgeeks.org/system-design/adapter-method-javascript-design-patterns/

// The Adapter design pattern is a structural design pattern that allows objects with incompatible interfaces to work together.
// The adapter acts as a bridge between the incompatible interfaces, converting the interface of a class into another interface
//  that the client expects. This pattern is especially useful when you want to use an existing class but
//  its interface does not match the one you need. The key components of this pattern are the Client, Target, Adopter, Adoptee

// STANDARD QUESTION (Real Life Example)
// 1 -Integrate 3rd party library with incompatible methods
// 2 -Integrate legacy code with incompatible methods

// Use-case: Wrapping a legacy API response to match your frontend model.

// Interview Q: You’re integrating an old API with a new UI—how would the Adapter pattern help here?

// legacy code
function Logger() {
  return {
    logInfo: function (text) {
      console.log(`Info: ${text}`);
    },
    logError: function (text) {
      console.log(`Error: ${text}`);
    },
    logWarning: function (text) {
      console.log(`Warning: ${text}`);
    },
  };
}

// new code/library
function ThirdPartyLogger() {
  return {
    sendLog: function (type, text) {
      console.log(`Sending to remote: [${type.toUpperCase()}] ${text}`);
    },
  };
}

// Adaptor to use new code/library in lecary code
function LogAdaptor(logger) {
  return {
    logInfo: function (text) {
      logger.sendLog("info", text);
    },
    logError: function (text) {
      logger.sendLog("error", text);
    },
    logWarning: function (text) {
      logger.sendLog(`warning`, text);
    },
  };
}

function logging(logger) {
  logger.logInfo("Hi, This is Info");
  logger.logError("Hi, This is Error");
  logger.logWarning("Hi, This is Warning");
}

// old way
const oldLogger = Logger();
logging(oldLogger);

// new way using Adaptor
const thirdPartyLogger = ThirdPartyLogger();
const logger1 = LogAdaptor(thirdPartyLogger);

logging(logger1);

// ------------------------------------------------------------------------------------------------

// MUSIC PLAYER

// Adoptee or Library
class MP3Player {
  playMP3(song) {
    console.log(`Playing song in mp3 format: ${song}`);
  }
}

// Adoptee or Library
class MP4Player {
  playMP4(song) {
    console.log(`Playing song in mp4 format: ${song}`);
  }
}

// Adoptee or Library
class AviiPlayer {
  playAvii(song) {
    console.log(`Playing song in Avii format: ${song}`);
  }
}

// used by client
class ITarget {
  play(type, song) {}
}

class Adapter extends ITarget {
  constructor() {
    super();
    this.mp3Player = new MP3Player();
    this.mp4Player = new MP4Player();
    this.aviPlayer = new AviiPlayer();
  }
  play(type, song) {
    if (type === "mp3") {
      this.mp3Player.playMP3(song);
    } else if (type === "mp4") {
      this.mp4Player.playMP4(song);
    } else if (type === "avii") {
      this.aviPlayer.playAvii(song);
    }
  }
}

class Client extends ITarget {
  constructor() {
    super();
    this.adapter = new Adapter();
  }

  play(type, song) {
    this.adapter.play(type, song);
  }
}

const client = new Client();
client.play("mp3", "Passenger");
client.play("mp4", "Blue");
client.play("avii", "Dark");
