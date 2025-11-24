//Strategy Design Pattern in JavaScript ( Change way of doing runtime, like change sorting strategies,
//  change discount calculation way, change way to calculate distance btw 2 point)

// It allows me to define a family of algorithms or behaviors (sorting, searching)
//  and make them interchangeable at runtime without modifying the context object.
//  It promotes the Open/Closed Principle.

// https://medium.com/@artemkhrenov/the-strategy-pattern-in-javascript-building-flexible-swappable-algorithms-022b8569ce00
// https://www.geeksforgeeks.org/system-design/strategy-method-javascript-design-pattern/

// change in runtime according to some data or something.

// In strategy, it is assume that the no. of behaiviors/operations doesn't change(like sorting,searching) but ways to acheive the behaviour
// changes like sorting using quick sort, merge sort etc

// STANDARD QUESTION (Real Life Example)
// 1 - Payment System
// 2 - Sorting at run time ()

// Use-case: Switching sorting, filtering, or rendering logic dynamically.

// Interview Q: If you had to support multiple payment providers with different fee logic, how would you structure it using the strategy pattern?

// there are Context, strategies ----> abstract class and concrete strategies
const SortingStrategy = () => {
  let sortingStrategy;
  function setSortingStrategy(strategy) {
    sortingStrategy = strategy;
  }

  function sort(arr) {
    if (sortingStrategy) {
      sortingStrategy.sort(arr);
    }
  }

  return { setSortingStrategy, sort };
};

function QuickSort() {
  function sort(data) {
    console.log(
      `quickSort sorting is used to sort`,
      data.sort((a, b) => a - b)
    );
  }
  return { sort };
}

function BubbleSort() {
  function sort(data) {
    console.log(
      `bubbleSort sorting is used to sort`,
      data.sort((a, b) => a - b)
    );
  }
  return { sort };
}

function SelectionSort() {
  function sort(data) {
    console.log(
      `selectionSort sorting is used to sort`,
      data.sort((a, b) => a - b)
    );
  }
  return { sort };
}

const strategy = SortingStrategy();
const quickSort = QuickSort();
const bubbleSort = BubbleSort();
const selectionSort = SelectionSort();

strategy.setSortingStrategy(quickSort);
strategy.sort([123, 3434, 2, 434, 3121, 4, 12, 3, 321, 23, 112313]);

strategy.setSortingStrategy(bubbleSort);
strategy.sort([123, 3434, 2, 434, 3121, 4, 12, 3, 321, 23, 112313]);

strategy.setSortingStrategy(selectionSort);
strategy.sort([123, 3434, 2, 434, 3121, 4, 12, 3, 321, 23, 112313]);

class ArrayMethods {
  constructor() {
    this.searchingStrategy = null;
    this.sortingStrategy = null;
  }

  setStrategy(searchingStrategy, sortingStrategy) {
    this.searchingStrategy = searchingStrategy;
    this.sortingStrategy = sortingStrategy;
  }

  sort() {
    this.sortingStrategy.sort();
  }
  search() {
    this.searchingStrategy.search();
  }
}

class SortStrategy {
  sort() {}
}

class QuickSort extends SortStrategy {
  sort() {
    console.log("Sorted using Quick sort");
  }
}

class MergeSort extends SortStrategy {
  sort() {
    console.log("Sorted using Merge sort");
  }
}

class searchStrategy {
  search() {}
}

class LinearSearch extends searchStrategy {
  search() {
    console.log("Searching using linear search");
  }
}

class BubbleSearch extends searchStrategy {
  search() {
    console.log("Searching using bubble search");
  }
}

const array = new ArrayMethods();
const linearSearch = new LinearSearch();
const mergeSort = new MergeSort();

array.setStrategy(linearSearch, mergeSort);

array.sort();
array.search();

// ---------------------------------------------------------------------------------------------
// Context: DistanceCalculator
const DistanceCalculator = () => {
  let strategy;

  function setStrategy(newStrategy) {
    strategy = newStrategy;
  }

  function calculateDistance(pointA, pointB) {
    if (!strategy) {
      console.log("No distance strategy set.");
      return null;
    }
    return strategy.calculate(pointA, pointB);
  }

  return { setStrategy, calculateDistance };
};

// Concrete strategies
const EuclideanDistance = () => {
  function calculate(a, b) {
    const dist = Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2));
    console.log(`Euclidean distance: ${dist}`);
    return dist;
  }
  return { calculate };
};

const ManhattanDistance = () => {
  function calculate(a, b) {
    const dist = Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
    console.log(`Manhattan distance (grid style): ${dist}`);
    return dist;
  }
  return { calculate };
};

// Mock driving distance - e.g. via roads API
const DrivingDistance = () => {
  function calculate(a, b) {
    const dist =
      Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2)) * 1.3;
    console.log(`Approx Driving distance with factor: ${dist}`);
    return dist;
  }
  return { calculate };
};

const calculator = DistanceCalculator();

const pointA = { x: 10, y: 20 };
const pointB = { x: 13, y: 24 };

// Use Euclidean
calculator.setStrategy(EuclideanDistance());
calculator.calculateDistance(pointA, pointB);

// Now switch at runtime to Manhattan
calculator.setStrategy(ManhattanDistance());
calculator.calculateDistance(pointA, pointB);

// Now switch to Driving distance
calculator.setStrategy(DrivingDistance());
calculator.calculateDistance(pointA, pointB);
