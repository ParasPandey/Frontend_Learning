IN LLD - code structure
1 - find objects in our whole application
2 -  find the relatioship between them
3 - how to make data secure


in LLD  we learn how to scale our application, how to maintain it and how to re-use our code


IN HLD -  we mainly talk about the system architecture of our application, what tech stack - sql or no sql database - how to scale servers - cost optimisations

-------------------------------------------------------------

Factory functions vs Constructure functions in Javascript for creating object

1 - Factory functions

here we are returning the object from the function
function createCircle(radius){
    return{
        radius,
        draw:function(){
            console.log('draw')
        }
    }
}

const circle = createCircle(1)
circle.draw()

2 - Constructure functions
here we are using this and new keyword
function Circle(radius){
    this.radius = radius;
    this.draw = function(){
        console.log('draw')
    }
}
const circle = new Circle(1)
circle.draw()

----------------------------------------------------

UML DIAGRAM 
2 types
1 - class
2 - sequence

CLASS DIAGRAM
1 - structural - inheritence - is-a relatioship - define by ------|> with fill
2 - behaviour - simple, aggregate,composite - has-a relatioship - define by ------->


-simple means, let say we have 2 class aryan and house, these class has a direct relation aryan has a house, define by ------->

- aggregate means, let say we have 4 class, room,chair,bed and fan, here room class contains/has chair,bed and fan but these
    classes can exists without the room class, define by -------<>  without fill

- aggregate means, let say we have 4 class, chair,arm,seat and tyre, here chair class is made up of arm,seat and tyre class
    and these classes are not exist without chair their only work is to make chair. define by -------<>  with fill


SEQUENCE DIAGRAM (not imp)
it has - Objects(square), lifecycle(define by ---------), activation bar(rectangle), messages(sync: -|> and its response ------|>,
    async: ->),create message,destroy message,lost message, found message


----------------------------------


SOLID PRINCIPLES
S: SINGLE RESPONSIBILITY PRINCIPLE (SRP)
O: OPEN - CLOSE PRINCIPLE (OCP)
L: LISKOV SUBSTITUTION PRINCIPLE (LSP)
I: INTERFACE SEGREGATION PRINCIPLE (ISP)
D: DEPENDENCY INVERSION PRINCIPLE (DIP)

1 - SINGLE RESPONSIBILITY PRINCIPLE (SRP)
single class, single responsibility.
 like during order submit, payment class should only handle payment login, invoice service should only handle invoice logic etc.
 
2 - OPEN - CLOSE PRINCIPLE (OCP)
class should be open for extention(for new functionality) but close for modification
means we can't add/update code in existing class(not even create new methord). for this we can create new classes for new features
and use them

3 - LISKOV SUBSTITUTION PRINCIPLE (LSP)
subclass should be substitue for their base class. - subclass should behaive like a parent class
means if i pass the object of subclass(child) instead of baseclass(parent) then the functionality should work fine
eg - https://excalidraw.com/#json=MWoj-97LZEgJlhjWqMQfw,olAYbne4GUvOuPwhOk82MA

The LSP Signature Rules-

A - Countervariance of Method Arguments : the overridden subtype method argument has to be the same as the supertype or wider.
class SuperType {
   getItem(item: string) {}
 }

 class SubType extends SuperType {
   getItem(item: string | number) { // Wider input type
     if (typeof item === 'string') {}
     else if (typeof item === 'number') {}
   }
 }

 const ins = new SuperType(); // Try to replace the SuperType with SubType
 const stringInput = 'string';
 ins.getItem(stringInput);


B- Covariance of Return Types : the return type of the overridden subtype method has to be the same as the supertype or narrower.
class SuperType {
  getItem(): number | string {
    const anyCond = true;
    if (anyCond) {
      return 'String output';
    }
    return 5;
  }
}

class SubType extends SuperType {
  getItem(): string {
    return 'Only string output';
  }
}

const ins = new SuperType(); // Try to replace the SuperType with SubType
const res = ins.getItem();
if (typeof res === "string") {
  // Handle the string response
} else if (typeof res === "number") {
  // Handle the number response
}

C- Exceptions : The subtype method has to throw the same exceptions of the supertype or narrower.
class SuperType {
   getItem(itemId: number) {
     if (!itemId) throw new Error("NOT_FOUND");
     if (itemId <= 0) throw new Error("INVALID_INPUT");
   }
 }

 class SubType extends SuperType {
   getItem(itemId: number) {
     if (!itemId) throw new Error("NOT_FOUND"); // Narrower exceptions
   }
 }

 try {
   const ins = new SuperType(); // Try to replace the SuperType with SubType
   ins.getItem(-1);
 } catch (error: any) {
   if (error.message === "NOT_FOUND") {}
   else if (error.message === "INVALID_INPUT") {}
 }

The LSP Behavior Rules-
A - Class Invariants (Property Rule): The subtype methods have to preserve or strengthen the supertypes class invariants/rules.
class SuperType {
   // Class invariant: dayHour >= 0 && dayHour <= 23
   protected dayHour: number = 12;
 }

 class SubType extends SuperType {
   // SubType should preserve or strengthen the SuperType's invariant
   setDayHour(hour: number) {
     if (hour < 0 || hour > 12) { // Strengthen the SuperType's invariant
       throw new Error('INVALID_INPUT');
     }
     this.dayHour = hour;
   }
 }

 const ins = new SubType();
 ins.setDayHour(5); // Valid. Preserve the SuperType's invariant (5 > 0 && 5 < 23)
 ins.setDayHour(30); // Invalid. Not preserve the SuperType's invariant (30 > 23)


B - History Constraint (Property Rule): The subtype methods shouldn't allow a state change that the supertype doesn't allow.

 class SuperType {
   // Class History
   // should be set once at the creation time
   // shouldn't be overridden after that
   protected itemId: number = 40;

   constructor(itemId: number) {
     this.itemId = itemId;
   }
 }

 class SubType extends SuperType {
   // Invalid method behavior
   setItem(itemId: number) {
     this.itemId = itemId;
   }
 }

 const ins = new SubType(2); // Valid to be set just at the creation time
 ins.setItem(5); // Invalid. Not preserve the SuperType class history

 The LSP Method Rules-
A - Preconditions (Method Rule): The subtype method should preserve or weaken the preconditions of the overridden supertype method.
 Here, if you weaken the condition, you relax its constraints.

class SuperType {
   protected dayHour: number = 10;

   setDayHour(hour: number) {
     if (hour < 0 || hour > 12) { // Precondition
       throw new Error('INVALID_INPUT');
     }
     this.dayHour = hour;
   }
 }

 class SubType extends SuperType {
   setDayHour(hour: number) {
     if (hour < 0 || hour > 23) { // Weakens the precondition
       throw new Error('INVALID_INPUT');
     }
     this.dayHour = hour;
   }
 }

 const ins = new SuperType(); // Try to replace the SuperType with SubType
 ins.setDayHour(10);


B - Postconditions (Method Rule): The subtype method should preserve or strengthen the postconditions of the overridden supertype method.

 class SuperType {
   sum(a: number, b: number) {
     const sum = a + b;
     if (sum > 50) { // Postcondition
       throw new Error('TOO_BIG')
     }
     return sum;
   }
 }

 class SubType extends SuperType {
   sum(a: number, b: number) {
     const sum = (a + b) * 0.5;
     if (sum > 30) { // Strengthens the postcondition
       throw new Error('TOO_BIG');
     }
     return sum;
   }
 }

 const ins = new SuperType(); // Try to replace the SuperType with SubType
 ins.sum(20, 40);


4 - INTERFACE SEGREGATION PRINCIPLE (ISP)
 dont put everyting in 1 interface, divide/segregate them according to the need.
 and don't put other class to implemenet the methods which is not required for them.


 5 - DEPENDENCY INVERSION PRINCIPLE (DIP)
The Dependency Inversion Principle (DIP) emphasizes decoupling and abstraction.
 The principle consists of two core concepts: high-level modules should not depend on low-level modules,
 and both should depend on abstractions.
 This inverted dependency relationship promotes flexibility, testability, and maintainability.
 The main motto of the dependency inversion is -
 Any higher classes should always depend upon the abstraction of the class rather than the detail
 This aims to reduce the coupling between the classes is achieved by introducing abstraction between the layer, 
 thus doesn't care about the real implementation.



----------------------------------

PRINCIPLE OF LEAST KNOWLEDGE
means object should onlu talk/call its neighbours methods.
it should not talk/calls its neighbour's neighbour method.