// Bridge Design Pattern in JavaScript (RemoteControl,)
// It's useful in frontend when rendering UI elements across platforms (native/web), or handling input devices.
// https://medium.com/@artemkhrenov/the-bridge-pattern-in-modern-javascript-separating-abstraction-from-implementation-ce8c896c747e
// https://www.geeksforgeeks.org/system-design/bridge-method-javascript-design-pattern/

//It tells us to seperate out the High Level Part(also knows as abstration) and Low Level Part(also known as implementation)
//  from the main class

// This is ideally same as Stratrgy design pattern as their UML diagram also same, the 1 difference is that in strategy
// we can change strategy at run time and here it is fix

// The bridge pattern allows the Abstraction and the Implementation to be developed independently and
// the client code can access only the Abstraction part without being concerned about the Implementation part.

// Use-case: Separate abstraction (e.g., Button) from its implementation (e.g., MUI vs Bootstrap theme).

// Interview Q: How would you design a system where you can switch between multiple UI libraries (MUI, Chakra) while keeping component logic consistent?

// implementation
function SonyTV() {
  return {
    open: function () {
      console.log("sony tv open!!!!");
    },
    close: function () {
      console.log("sony tv close!!!!");
    },
    changeChannel: function () {
      console.log("sony tv chanel changed!!!!");
    },
    changeVolume: function () {
      console.log("sony tv volume changed!!!!");
    },
    openNetflix: function () {
      console.log("sony tv opens netflix!!!!");
    },
  };
}

function LgTV() {
  return {
    open: function () {
      console.log("lg tv open!!!!");
    },
    close: function () {
      console.log("lg tv close!!!!");
    },
    changeChannel: function () {
      console.log("lg tv chanel changed!!!!");
    },
    changeVolume: function () {
      console.log("lg tv volume changed!!!!");
    },
    openNetflix: function () {
      console.log("lg tv opens netflix!!!!");
    },
  };
}

// abstractions
function remoteController(tv) {
  return {
    open: function () {
      tv.open();
    },
    close: function () {
      tv.close();
    },
    changeChannel: function () {
      tv.changeChannel();
    },
    changeVolume: function () {
      tv.changeVolume();
    },
  };
}

function advanceRemoteController(tv) {
  return {
    open: function () {
      tv.open();
    },
    close: function () {
      tv.close();
    },
    changeChannel: function () {
      tv.changeChannel();
    },
    changeVolume: function () {
      tv.changeVolume();
    },
    openNetflix: function () {
      tv.openNetflix();
    },
  };
}

const sonyTv = SonyTV();
const lgTv = LgTV();

const remote = remoteController(sonyTv);
remote.open();
remote.changeChannel();
// remote.openNetflix()

console.log("--------ADVACE REMOTE--------------");

const advanceRemote = advanceRemoteController(lgTv);
advanceRemote.open();
advanceRemote.changeChannel();
advanceRemote.openNetflix();

// using classes
// Implementation (TV interface)
class TV {
  open() {}
  close() {}
  changeChannel() {}
  changeVolume() {}
  openNetflix() {}
}

class SonyTV extends TV {
  open() {
    console.log("Sony TV is ON");
  }
  close() {
    console.log("Sony TV is OFF");
  }
  changeChannel() {
    console.log("Sony TV channel changed");
  }
  changeVolume() {
    console.log("Sony TV volume changed");
  }
  openNetflix() {
    console.log("Sony TV opening Netflix");
  }
}

class LgTV extends TV {
  open() {
    console.log("LG TV is ON");
  }
  close() {
    console.log("LG TV is OFF");
  }
  changeChannel() {
    console.log("LG TV channel changed");
  }
  changeVolume() {
    console.log("LG TV volume changed");
  }
  openNetflix() {
    console.log("LG TV opening Netflix");
  }
}

// Abstraction
class RemoteControl {
  constructor(device) {
    this.device = device;
  }

  open() {
    this.device.open();
  }

  close() {
    this.device.close();
  }

  changeChannel() {
    this.device.changeChannel();
  }

  changeVolume() {
    this.device.changeVolume();
  }
}

// Refined Abstraction
class AdvancedRemoteControl extends RemoteControl {
  openNetflix() {
    this.device.openNetflix();
  }
}

const sony = new SonyTV();
const lg = new LgTV();

const basicRemote = new RemoteControl(sony);
basicRemote.open();
basicRemote.changeChannel();

console.log("--------ADVANCED REMOTE-----------");

const advancedRemote = new AdvancedRemoteControl(lg);
advancedRemote.open();
advancedRemote.changeChannel();
advancedRemote.openNetflix();
