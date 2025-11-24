// 1 - Two Sum
const arr = [15, 4, 9, 3, 2, 12, 11, 14, 21, 24, 1, 10];
k = 54;

function TwoSum(arr, k) {
  const map = {};
  for (let val of arr) {
    if (map[k - val] !== undefined) {
      return true;
    }
    map[val] = 1;
  }
  return false;
}
console.log(TwoSum(arr, k));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 2 - Three Sum

function TwoSum(arr, k, start) {
  const map = {};
  for (let i = start; i < arr.length; i++) {
    const val = arr[i];
    if (map[k - val] !== undefined) {
      return true;
    }
    map[val] = i;
  }
  return false;
}

function ThreeSum(arr, k) {
  for (let idx = 0; idx < arr.length; idx++) {
    if (TwoSum(arr, k - arr[idx], idx + 1)) {
      return true;
    }
  }
  return false;
}
console.log(ThreeSum(arr, k));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 3 - Print All Triplets

function GetTriplets(arr, k, start, prev) {
  const map = {};
  const res = [];
  for (let i = start; i < arr.length; i++) {
    const val = arr[i];
    if (map[k - val] !== undefined) {
      res.push([prev, k - val, val]);
    }
    map[val] = i;
  }
  return res;
}

function PrintAllTriplets(arr, k) {
  const sol = [];
  for (let idx = 0; idx < arr.length; idx++) {
    const res = GetTriplets(arr, k - arr[idx], idx + 1, arr[idx]);
    if (res.length > 0) {
      sol.push(...res);
    }
  }
  return sol;
}
console.log(PrintAllTriplets(arr, k));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 4 - Print All Unique Triplets

function GetAllUniqueTriplets(arr, k) {
  const res = [];
  const check = {};
  arr = arr.sort((a, b) => a - b);
  for (let i = 0; i <= arr.length - 3; i++) {
    const sum = k - arr[i];

    let low = i + 1;
    let high = arr.length - 1;

    while (low < high) {
      if (arr[low] + arr[high] === sum) {
        // just for don't include same val is multiple pair - optional
        if (
          check[arr[i]] === undefined &&
          check[arr[low]] === undefined &&
          check[arr[high]] === undefined
        ) {
          res.push([arr[i], arr[low], arr[high]]);
          check[arr[i]] = i;
          check[arr[low]] = low;
          check[arr[high]] = high;
        }
        low++;
        high--;
      } else if (arr[low] + arr[high] > sum) {
        high--;
      } else if (arr[low] + arr[high] < sum) {
        low++;
      }
    }
  }
  return res;
}
console.log(GetAllUniqueTriplets(arr, k));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 5 - Four Sum
function FourSum(arr, k) {
  const map = {};
  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      let sum = k - (arr[i] + arr[j]);
      if (map[sum]) {
        for (let val of map[sum]) {
          const { x, y } = val;
          if (x != i && x != j && y != i && y != j) {
            console.log(arr[x], arr[y], arr[i], arr[j]);
            return true;
          }
        }
      }
      if (!map[arr[i] + arr[j]]) {
        map[arr[i] + arr[j]] = [{ x: i, y: j }];
      } else {
        map[arr[i] + arr[j]].push({ x: i, y: j });
      }
    }
  }
  return false;
}

console.log(FourSum(arr, k));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 6 - Print all possible quadruplets with given sum

function Quadruplets(arr, k) {
  arr = arr.sort((a, b) => a - b);
  const map = {};
  const res = [];
  for (let i = 0; i <= arr.length - 4; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      let sum = k - (arr[i] + arr[j]);
      let low = j + 1;
      let high = arr.length - 1;
      while (low < high) {
        if (arr[low] + arr[high] === sum) {
          res.push([arr[i], arr[j], arr[low], arr[high]]);
          low++;
          high--;
        } else if (arr[low] + arr[high] > sum) {
          high--;
        } else if (arr[low] + arr[high] < sum) {
          low++;
        }
      }
    }
  }
  return res;
}

console.log(Quadruplets(arr, k));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 7 - Base Converter

function baseConverter(n, b) {
  let ans = "",
    expectedValue = "0123456789ABCDEF";

  while (n > 0) {
    const rem = Math.floor(n % b);
    ans = expectedValue[rem] + ans;
    n = Math.floor(n / b);
  }
  return ans;
}

console.log(baseConverter(1021313, 2));
console.log(baseConverter(1021313, 8));
console.log(baseConverter(1021313, 16));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 8 - count number of sub-strings occurence in a string

function countSubStrings(s, sub) {
  // non overlaping j=sub.length
  // for overlaping j=i+1
  // let i =0,j=sub.length,c=0;
  // while(i < j && j < s.length){
  //     const val = s.slice(i,j);
  //     if(val === sub){
  //         c+=1;
  //     }
  //     i++;
  //     j++
  // }
  // return c;

  // using indexOf is suitable because is it optimesed internally
  let c = 0,
    pos = 0;
  while (true) {
    pos = s.indexOf(sub, pos);
    if (pos >= 0) {
      c += 1;
      pos += 1;
    } else {
      break;
    }
  }
  return c;
}

console.log(countSubStrings("aaa", "aa"));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 9 - swap 2 numbers without temp variables
function swapNumbers(a, b) {
  // using arithmetic operations
  a = a + b;
  b = a - b;
  a = a - b;

  // using logical operators
  // a = a ^ b;
  // b = a ^ b;
  // a = a ^ b;

  // using array destructure
  // [a, b] = [b, a];

  console.log(a, b);
}

swapNumbers(10, 15);

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 10 - check for Palindrome string

function checkPalindrome(s) {
  let i = 0;
  j = s.length - 1;
  while (i < j) {
    if (s[i] !== s[j]) {
      return false;
    }
    i++;
    j--;
  }
  return true;

  // using js build in methods
  // const res = s.split('').reverse().join('')
  // return res === s
}

console.log(checkPalindrome("abba"));
console.log(checkPalindrome("learnersbucket"));
console.log(checkPalindrome("ABCDCBA"));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 11 - Balance Parentheses

function checkBalancedParentheses(str) {
  const stack = [];
  for (let p of str) {
    if (p === "[" || p === "(" || p === "{") {
      stack.push(p);
    } else if (p === "]" || p === ")" || p === "}") {
      if (stack.length === 0) {
        return false;
      }
      const b = stack.pop();
      if (p === "]" && b !== "[") {
        return false;
      } else if (p === "}" && b !== "{") {
        return false;
      } else if (p === ")" && b !== "(") {
        return false;
      }
    }
  }
  return true;
}

console.log(checkBalancedParentheses("[{}]"));
console.log(checkBalancedParentheses("[{}{}{}{]"));
console.log(checkBalancedParentheses("({[]}){}[][({})]"));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 12 - Find biggest Perfect square in an array

function perfectSquare(arr) {
  let max = -1;
  for (let num of arr) {
    let sqr = Math.sqrt(num) % 1 === 0;
    if (sqr) {
      max = Math.max(max, num);
    }
  }
  return max;
}

console.log(perfectSquare([17, 20, 27, 2, 3, 10]));
console.log(perfectSquare([16, 20, 25, 2, 3, 10]));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 13 -Print all subarray with given sum k
function printSubArrays(arr, k) {
  const res = [];
  for (let i = 0; i < arr.length; i++) {
    let s = arr[i];
    let temp = [arr[i]];
    for (let j = i + 1; j < arr.length; j++) {
      s += arr[j];
      temp.push(arr[j]);
      if (s === k) {
        res.push([...temp]);
      }
    }
  }
  return res;
}

console.log(printSubArrays([3, 4, -7, 1, 3, 3, 1, -4], 7));

// optimised in O(n)

function printSubArrays(arr, k) {
  const res = [];
  const map = new Map();
  let sum = 0;
  map.set(0, [-1]);

  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];

    if (map.has(sum - k)) {
      for (let idx of map.get(sum - k)) {
        res.push(arr.slice(idx + 1, i + 1));
      }
    }

    if (!map.has(sum)) {
      map.set(sum, []);
    }
    map.get(sum).push(i);
  }
  return res;
}

console.log(printSubArrays([3, 4, -7, 1, 3, 3, 1, -4], 7));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 14 - Print digital root of given number

function digitalRoot(n) {
  let sum = 0;
  while (n > 0) {
    const temp = n % 10;
    sum += temp;
    n = parseInt(n / 10);
  }
  if (sum > 9) {
    return digitalRoot(sum);
  }
  return sum;
}

console.log(digitalRoot(257520643)); //7
console.log(digitalRoot(5674)); // 4
console.log(digitalRoot(493193)); // 2
console.log(digitalRoot(34758)); // 9

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 15 -Buggy Canculator

function buggyCalculator(n1, n2) {
  let max = Math.max(n1, n2);
  let sum = "";
  while (max > 0) {
    last1 = n1 % 10;
    last2 = n2 % 10;
    let d = last1 + last2;
    if (d > 9) {
      d = d % 10;
    }
    sum = d.toString() + sum;
    n1 = parseInt(n1 / 10);
    n2 = parseInt(n2 / 10);
    max = parseInt(max / 10);
  }
  return Number(sum);
}

console.log(buggyCalculator(11, 9));
console.log(buggyCalculator(25, 25));
console.log(buggyCalculator(793, 5142314));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 16 - smalest possible number from the given number
function smallestPossibleNumber(n) {
  const arr = n.split("").sort();
  if (arr[0] !== "0") {
    return arr.join("");
  }
  let index = 0;
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] !== "0") {
      index = i;
      break;
    }
  }
  temp = arr[0];
  arr[0] = arr[index];
  arr[index] = temp;
  return arr.join("");
}

console.log(smallestPossibleNumber("55010"));
console.log(smallestPossibleNumber("7652634"));
console.log(smallestPossibleNumber("000001"));
console.log(smallestPossibleNumber("000000"));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 17 - Find missing alphabets to make a string panagram

function missingAlphabets(s) {
  const alpha = new Array(26).fill(0);
  let ans = "";
  for (let i = 0; i < alpha.length; i++) {
    alpha[i] = String.fromCharCode(i + 97);
  }
  const str = s.toLowerCase();
  for (let i = 0; i < alpha.length; i++) {
    if (s.indexOf(alpha[i]) === -1) {
      ans += alpha[i];
    }
  }
  return ans;
}

console.log(missingAlphabets("Learn just don't study"));
console.log(missingAlphabets("Hi from learnersbucket"));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 18 -  diff between square of sum of numbers and  sum of squares of numbers

function diff(n) {
  let sum = 0;
  let sqr = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
    sqr += Math.pow(i, 2);
  }
  return sum * sum - sqr;
}

console.log(diff(10));
console.log(diff(25));
console.log(diff(97));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 19 -  convert string to Jaden/Pascal Case

function toJadenCase(str) {
  const arr = str.split(" ");
  for (let i = 0; i < arr.length; i++) {
    const word = arr[i].split("");
    word[0] = word[0].toUpperCase();
    arr[i] = word.join("");
  }
  return arr.join(" ");
}

console.log(toJadenCase("How can mirrors be real if our eyes aren't real"));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 20 -  check if number is Armstrong ot not

function isArmstrong(num) {
  let actualNum = num;
  const pow = num.toString().length;
  let sum = 0;
  while (num > 0) {
    const rem = num % 10;
    sum += Math.pow(rem, pow);
    num = parseInt(num / 10);
  }
  return sum === actualNum;
}

console.log(isArmstrong(407));
console.log(isArmstrong(370));
console.log(isArmstrong(371));
console.log(isArmstrong(153));
console.log(isArmstrong(154));
console.log(isArmstrong(152514214));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 21 -  print all armstrong numbers between
function printArmstrong(n1, n2) {
  for (let i = n1; i <= n2; i++) {
    if (isArmstrong(i)) {
      console.log(i);
    }
  }
}

printArmstrong(0, 10);
console.log("-----------");
printArmstrong(100, 200);
console.log("-----------");
printArmstrong(300, 700);

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 22 -  print matrix in zigzag formate

function zigzagMatrix(arr) {
  const res = [];

  for (let i = 0; i < arr.length; i++) {
    let isEven = (i + 1) % 2 === 0;
    if (!isEven) {
      for (let j = 0; j < arr[i].length; j++) {
        res.push(arr[i][j]);
      }
    } else {
      for (let j = arr[i].length - 1; j >= 0; j--) {
        res.push(arr[i][j]);
      }
    }
  }
  return res;
}

console.log(
  zigzagMatrix([
    [1, 2, 3, 4],
    [5, 6, 7, 8],
    [9, 0, 1, 2],
  ])
);

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 23 -  print matrix in L Pattern

function printMatrixInLShape(arr) {
  let r = arr.length,
    c = arr[0].length;

  let i = 0,
    j = 0;
  while (i < r && j < c) {
    console.log(arr[i][j]);
    i++;
    if (i == r - 1) {
      for (let k = j; k < arr[i].length; k++) {
        console.log(arr[i][k]);
      }
      i = 0;
      j++;
      r--;
    }
  }
}

printMatrixInLShape([
  [1, 2, 3, 4],
  [5, 6, 7, 8],
  [9, 10, 11, 12],
  [13, 14, 15, 16],
  [17, 18, 19, 20],
]);

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 24 -  find nth fibonacci

function fibonacci(n) {
  let a = 0,
    b = 1,
    c;
  while (n >= 2) {
    c = a + b;
    a = b;
    b = c;
    n--;
  }
  return c;
}

// using dynamic programing
const memo = [0, 1];
function fibonacciDP(n) {
  let result = memo[n];
  if (typeof result !== "number") {
    result = fibonacci(n - 1) + fibonacci(n - 2);
    memo[n] = result;
  }
  return result;
}

console.log(fibonacci(10));
console.log(fibonacci(12));

console.log(fibonacci(10));
console.log(fibonacci(12));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 25 -  sort a stack using another stack

function sortStack(arr) {
  const tempStack = [];
  while (arr.length > 0) {
    const temp = arr.pop();

    while (tempStack.length > 0 && temp < tempStack[tempStack.length - 1]) {
      arr.push(tempStack.pop());
    }
    tempStack.push(temp);
  }
  return tempStack;
}

const arr1 = [5, 10, 17, 11, 2, 23];
console.log(sortStack(arr1));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 26 -  subarray with sum 0
// Brute Forse
function sumWithZero(arr) {
  const res = [];
  for (let i = 0; i < arr.length; i++) {
    let s = arr[i];
    for (let j = i + 1; j < arr.length; j++) {
      s += arr[j];
      if (s === 0) {
        res.push(arr.slice(i, j + 1));
      }
    }
  }
  return res;
}
console.log(sumWithZero([3, 4, -7, 3, 1, 3, 1, -4, -2, -2]));

// Optimised in O(n)
function sumWithZeroOptimised(arr) {
  const map = new Map();
  map.set(0, [-1]);
  const res = [];
  let s = 0,
    c = 0;
  for (let i = 0; i < arr.length; i++) {
    s += arr[i];
    if (map.has(s)) {
      for (let idx of map.get(s)) {
        res.push(arr.slice(idx + 1, i + 1));
      }
    }
    if (!map.has(s)) {
      map.set(s, []);
    }
    map.get(s).push(i);
  }
  return res;
}
console.log(sumWithZeroOptimised([3, 4, -7, 3, 1, 3, 1, -4, -2, -2]));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 27 -  find correct position to insert the element
function searchInsert(arr, num) {
  //   let idx = 0;
  //   for(let i=0;i<arr.length;i++){
  //       if(arr[i] === num){
  //           idx = i
  //           break;
  //       }
  //       if(arr[i] < num){
  //           idx = i + 1
  //       }
  //   }
  //   return idx;
  let low = 0,
    high = arr.length - 1,
    idx = 0;
  while (low <= high) {
    let mid = Math.floor((low + high) / 2);
    if (arr[mid] === num) {
      return mid;
    } else if (arr[mid] < num) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  return low;
}

console.log(searchInsert([1, 3, 5, 6], 5));
console.log(searchInsert([1, 3, 5, 6], 2));
console.log(searchInsert([1, 3, 5, 6], 7));
console.log(searchInsert([1, 3, 5, 6], 0));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 28 - minimum chars delete to make string anagram

function makeAnagram(s1, s2) {
  const map = new Map();
  for (let c of s1) {
    map.set(c, (map.get(c) || 0) + 1);
  }

  for (let c of s2) {
    if (map.has(c) && map.get(c) > 0) {
      map.set(c, map.get(c) - 1);
    } else {
      map.set(c, (map.get(c) || 0) + 1);
    }
  }
  let count = 0;
  for (let key of map.keys()) {
    count += map.get(key);
  }
  return count;
}

console.log(makeAnagram("abc", "ccde"));
console.log(makeAnagram("ghj", "jhk"));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 29 - add two binary number

function addBinary(s1, s2) {
  let carry = 0,
    s1Size = s1.length - 1,
    s2Size = s2.length - 1,
    ans = "";

  while (s1Size >= 0 || s2Size >= 0) {
    const tempS1 = s1[s1Size] || 0;
    const tempS2 = s2[s2Size] || 0;

    let sum = Number(tempS1) + Number(tempS2) + carry;

    if (sum > 1) {
      sum = sum % 2;
      carry = 1;
    } else {
      carry = 0;
    }
    ans = sum + ans;
    s1Size--;
    s2Size--;
  }
  if (carry) {
    ans = carry + ans;
  }
  return ans;
}

console.log(addBinary("1010", "1011"));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 30 - different ways to climb the stairs(same like fibbonacci)
function climbStairs(n) {
  if (n <= 2) return n;
  return climbStairs(n - 1) + climbStairs(n - 2);
}

// dp -  more optimised way
const memo1 = [0, 1, 2];
function climbStairs2(n) {
  if (n <= 2) return n;
  if (memo1[n]) return memo1[n];
  memo1[n] = climbStairs(n - 1) + climbStairs(n - 2);
  return memo1[n];
}

console.log(climbStairs(5));
console.log(climbStairs(3));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 31 - count all substring having characters k
function countSubStrings(str, ch) {
  let c = 0;
  for (let i = 0; i < str.length; i++) {
    for (j = i; j < str.length; j++) {
      const arr = str.slice(i, j + 1);
      if (arr.includes(ch)) {
        c++;
      }
    }
  }
  return c;
}

console.log(countSubStrings("abb", "b"));
console.log(countSubStrings("abcabc", "c"));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 32 - print all permutaion of string
function permute(str, start = 0, end = str.length - 1) {
  if (start === end) {
    console.log(str);
  } else {
    for (let i = start; i <= end; i++) {
      str = swap(str, start, i);
      permute(str, start + 1, end);
      str = swap(str, start, i);
    }
  }
}

function swap(str, start, end) {
  let arr = str.split("");
  temp = arr[start];
  arr[start] = arr[end];
  arr[end] = temp;
  return arr.join("");
}

permute("AB");
permute("ABC");

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 33 - merge 2 sorted array

function mergeArrays(arr1, arr2, des) {
  let i = 0;
  (j = 0), (l1 = arr1.length), (l2 = arr2.length), (res = []);
  while (i < l1 && j < l2) {
    if (arr1[i] < arr2[j]) {
      if (des) {
        res.push(arr2[j]);
        j++;
      } else {
        res.push(arr1[i]);
        i++;
      }
    } else {
      if (des) {
        res.push(arr1[i]);
        i++;
      } else {
        res.push(arr2[j]);
        j++;
      }
    }
  }

  while (i < l1) {
    res.push(arr1[i]);
    i++;
  }
  while (j < l2) {
    res.push(arr2[j]);
    j++;
  }
  return res;
}

console.log(mergeArrays([11, 9, 7, 6, 5], [15, 12, 10, 8, 6], true));

//Merge arrays sorted in ascending order
console.log(mergeArrays([5, 6, 7, 9, 11], [6, 8, 10, 12, 15]));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 34 - sort a linked list
var sortList = function (head) {
  let curr = head;
  let result = null; // Start with empty sorted list

  while (curr) {
    let next = curr.next;
    result = insert(result, curr);
    curr = next;
  }
  return result; // Return the sorted list
};

function insert(res, curr) {
  let temp = new ListNode(0);
  let current = temp;
  temp.next = res;
  curr.next = null; // Detach curr

  // Find proper insertion point
  while (current.next && current.next.val < curr.val) {
    current = current.next;
  }
  // Insert node
  curr.next = current.next;
  current.next = curr;

  // Return the new sorted list
  return temp.next;
}

// USING MERGE SORT(more optimised way)

var sortList = function (head) {
  if (head === null || head.next === null) {
    return head;
  }
  let middle = findMiddle(head);
  let middleNext = middle.next;
  middle.next = null;

  const left = sortList(head);
  const right = sortList(middleNext);

  return sortMerge(left, right);
};

function sortMerge(left, right) {
  let result = null;
  if (left === null) {
    return right;
  }
  if (right === null) {
    return left;
  }
  if (left.val < right.val) {
    result = left;
    result.next = sortMerge(left.next, right);
  } else {
    result = right;
    result.next = sortMerge(left, right.next);
  }
  return result;
}

function findMiddle(head) {
  if (head === null) {
    return head;
  }
  let slow = head,
    fast = head;
  while (fast.next && fast.next.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow;
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 35 - sort string based on frequency od chanracters
function frequencySort(str) {
  let ans = "";
  let map = new Map();
  for (let ch of str) {
    map.set(ch, (map.get(ch) || 0) + 1);
  }
  const arr = [...map.entries()];
  arr.sort((a, b) => b[1] - a[1]);
  for (let a of arr) {
    ans += a[0].repeat(a[1]);
  }
  return ans;
}

// optimised approach using bucket sort
function frequencySort(str) {
  let map = new Map(),
    maxFreq = 0,
    ans = "";
  for (let ch of str) {
    map.set(ch, (map.get(ch) || 0) + 1);
  }
  for (let val of map.values()) {
    maxFreq = Math.max(maxFreq, val);
  }

  // create bucket
  const bucket = Array.from({ length: maxFreq + 1 }, () => []);

  for (let [ch, freq] of map.entries()) {
    bucket[freq].push(ch);
  }

  for (let i = maxFreq; i >= 0; i--) {
    for (let ch of bucket[i]) {
      ans += ch.repeat(i);
    }
  }
  return ans;
}

console.log(frequencySort("tree"));
console.log(frequencySort("cccaaa"));

console.log(frequencySort("tree"));
console.log(frequencySort("cccaaa"));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 36 - Merge Sort
function mergeSortRec(arr) {
  if (arr.length === 1) {
    return arr;
  }
  let mid = Math.floor(arr.length / 2);
  let leftArr = arr.slice(0, mid);
  let rightArr = arr.slice(mid, arr.length);

  return sort(mergeSortRec(leftArr), mergeSortRec(rightArr));
}

function sort(arr1, arr2) {
  let l1 = arr1.length,
    l2 = arr2.length,
    i = 0,
    j = 0,
    result = [];
  while (i < l1 && j < l2) {
    if (arr1[i] < arr2[j]) {
      result.push(arr1[i]);
      i++;
    } else {
      result.push(arr2[j]);
      j++;
    }
  }
  while (i < l1) {
    result.push(arr1[i]);
    i++;
  }
  while (j < l2) {
    result.push(arr2[j]);
    j++;
  }
  return result;
}

console.log(mergeSortRec([10, 7, 8, 9, 1, 5]));
console.log(mergeSortRec([30, 20, 10, 50, 22, 33, 55]));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 37 - Quick Sort
function quickSort(arr, start, end) {
  if (start >= end) {
    return;
  }

  const pivot = partition(arr, start, end);

  quickSort(arr, start, pivot - 1);
  quickSort(arr, pivot + 1, end);
}

function partition(arr, start, end) {
  const pivot = arr[start];
  let i = start;

  for (let j = start; j <= end; j++) {
    if (arr[j] <= pivot) {
      swap(arr, i, j);
      i++;
    }
  }
  swap(arr, start, i - 1);
  return i - 1;
}
function swap(arr, i, j) {
  [arr[i], arr[j]] = [arr[j], arr[i]];
}

quickSort(arr, 0, arr.length - 1);
console.log(arr);

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 38 - Counting Sort
function countingSort(arr) {
  const max = Math.max(...arr);
  let tempArr = new Array(max + 1).fill(0);
  for (let n of arr) {
    tempArr[n] = tempArr[n] + 1;
  }

  for (let j = 1; j < tempArr.length; j++) {
    tempArr[j] += tempArr[j - 1];
  }
  const outputArr = new Array(arr.length).fill(0);
  for (let k = arr.length - 1; k >= 0; k--) {
    const t = arr[k];
    outputArr[tempArr[t] - 1] = t;
    tempArr[t] -= 1;
  }
  return outputArr;
}
console.log(countingSort([1, 3, 2, 8, 5, 1, 5, 1, 2, 7]));
// For negative numbers

function countingSort(arr) {
  const max = Math.max(...arr);
  const min = Math.min(...arr);
  const range = max - min + 1;
  let tempArr = new Array(range).fill(0);
  for (let n of arr) {
    tempArr[n - min] = tempArr[n - min] + 1;
  }

  for (let j = 1; j < tempArr.length; j++) {
    tempArr[j] += tempArr[j - 1];
  }
  const outputArr = new Array(arr.length).fill(0);
  for (let k = arr.length - 1; k >= 0; k--) {
    const t = arr[k];
    outputArr[tempArr[t - min] - 1] = t;
    tempArr[t - min] -= 1;
  }
  return outputArr;
}
console.log(countingSort([1, 3, 2, -8, 5, 1, -5, -1, 2, 7]));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 39 -Maximun depth of nested parenthesis

function maximumDepth(str) {
  let depth = 0;
  const arr = [];
  for (let b of str) {
    if (b === "(") {
      arr.push(b);
    } else if (b === ")") {
      if (arr.pop() === "(") {
        depth = Math.max(depth, arr.length + 1);
      } else {
        return -1;
      }
    }
  }
  return depth;
}

console.log(maximumDepth("( a(b) (c) (d(e(f)g)h) I (j(k)l)m)"));
console.log(maximumDepth("( p((q)) ((s)t) )"));
console.log(maximumDepth(" "));
console.log(maximumDepth("b) (c) ()"));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 40 - reverse a linked list

// linked list creation
function linkedlist() {
  //Node
  let Node = function (elm) {
    this.element = elm;
    this.next = null;
  };

  //To keep track of the list
  let head = null;

  //Other methods go here
  let append = function (val) {
    let node = new Node(val);
    if (!head) {
      head = node;
    } else {
      let curr = head;
      while (curr.next) {
        curr = curr.next;
      }
      curr.next = node;
    }
  };

  let getHead = function () {
    return head;
  };
  return { append, getHead };
}

// main method
function reverse(head) {
  let prev = null,
    curr = head,
    next = null;
  while (curr) {
    next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }
  head = prev;
  return head;
}

let ll = new linkedlist();
ll.append(20); // curr //prev
ll.append(5); // next
ll.append(30);
ll.append(7);
ll.append(3);
let head = ll.getHead();
//20 -> 5 -> 30 -> 7 -> 3
console.log(reverse(head));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 41 - next greater in list
function nextGreater(arr) {
  for (let i = 0; i < arr.length; i++) {
    let max = -1;
    for (j = i + 1; j < arr.length; j++) {
      if (arr[i] < arr[j]) {
        max = arr[j];
        break;
      }
    }
    console.log(max);
  }
}

// More optimed using Stack
function nextGreater(arr) {
  let stack = [];
  const res = new Array(arr.length).fill(-1);
  for (let i = arr.length - 1; i >= 0; i--) {
    while (stack.length > 0 && stack[stack.length - 1] < arr[i]) {
      stack.pop();
    }
    if (stack.length > 0) {
      res[i] = stack[stack.length - 1];
    }

    stack.push(arr[i]);
  }

  for (let v of res) {
    console.log(v);
  }
}

nextGreater([11, 13, 21, 3]);
console.log("-------------");
nextGreater([4, 5, 2, 25]);

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 42 - check if linked list is palindrome
function isPalindrome(head) {
  const stack = [];
  let curr = head;
  while (curr) {
    stack.push(curr.val);
    curr = curr.next;
  }
  console.log(stack);
  while (head && stack.length > 0) {
    const val = stack.pop();
    if (val !== head.val) {
      return false;
    }
    head = head.next;
  }
  return true;
}

// optimised way using reverse
function reverse(head) {
  let curr = head,
    prev = null,
    next = null;
  while (curr) {
    next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }
  return prev;
}

function isPalindrome(head) {
  let current = head;
  let listCopy = JSON.parse(JSON.stringify(head));
  let reversedList = reverse(listCopy);
  while (current && reversedList) {
    if (current.val !== reversedList.val) {
      return false;
    }
    current = current.next;
    reversedList = reversedList.next;
  }
  return true;
}

// optimesed way using reverse only half linked list
function findMiddle(head) {
  let fast = head,
    slow = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow;
}

function isPalindrome(head) {
  let current = head;
  const middle = findMiddle(head);

  let reversedList = reverse(middle);
  while (reversedList) {
    if (current.val !== reversedList.val) {
      return false;
    }
    current = current.next;
    reversedList = reversedList.next;
  }
  return true;
}

console.log(isPalindrome(head));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 43 - find the duplicate elements in linked list
function findDuplicate(head) {
  let map = new Set();
  let curr = head;
  while (curr) {
    if (map.has(curr.val)) {
      return curr.val;
    } else {
      map.add(curr.val);
    }
    curr = curr.next;
  }
  return -1;
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 44 - Program to find an element in array such that sum of left array is equal to sum of right array
function solution1(arr) {
  let start = 0,
    end = arr.length;
  for (let i = 1; i < end - 1; i++) {
    let arr1 = arr.slice(start, i);
    let arr2 = arr.slice(i + 1, end);
    let sum1 = arr1.reduce((a, n) => a + n, 0);
    let sum2 = arr2.reduce((a, n) => a + n, 0);
    if (sum1 === sum2) {
      return arr[i];
    }
  }
  return -1;
}

// more optimised way in O(n) but space is also O(n)
function solution1(arr) {
  let n = arr.length;
  let prefixSum = [];
  prefixSum[0] = arr[0];
  for (let i = 1; i < n; i++) {
    prefixSum[i] = prefixSum[i - 1] + arr[i];
  }
  let suffixSum = [];
  suffixSum[n - 1] = arr[n - 1];
  for (let i = n - 2; i >= 0; i--) {
    suffixSum[i] = suffixSum[i + 1] + arr[i];
  }
  for (let i = 0; i < n; i++) {
    if (prefixSum[i] === suffixSum[i]) {
      return arr[i];
    }
  }
  return -1;
}

// optimised way in O(n) but space is O(1)

console.log(solution1([2, 7, 3, 5, 2, 2]));
console.log(solution1([1, 1, 1, 1, 1, 4]));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 45 - Alternately merge 2 arrays

function alternateMerge(arr1, arr2) {
  let i = 0,
    j = 0;
  isTurn = true;
  temp = [];
  while (i < arr1.length && j < arr2.length) {
    if (isTurn) {
      temp.push(arr1[i]);
      i++;
      isTurn = false;
    } else {
      temp.push(arr2[j]);
      j++;
      isTurn = true;
    }
  }
  while (i < arr1.length) {
    temp.push(arr1[i]);
    i++;
  }
  while (j < arr2.length) {
    temp.push(arr2[j]);
    j++;
  }

  return temp;
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 46 - sum and products of all the nodes in linked list whole val is less then k
function sumAndProduct(head, k) {
  let sum = 0,
    product = 1;
  while (head) {
    if (head.val < k) {
      sum += head.val;
      product *= head.val;
    }
    head = head.next;
  }
  console.log("sum: ", sum);
  console.log("product: ", product);
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 47 - Decode a string
// brute force or random logic
function decodeString(str) {
  let stack = [],
    ans = "";
  for (let i = 0; i < str.length; i++) {
    if (str[i] !== "]") {
      stack.push(str[i]);
    } else {
      while (stack.length > 0 && stack[stack.length - 1] !== "[") {
        const top = stack.pop();
        if (top >= "0" && top <= "9") {
          let num = Number(top);
          while (num > 1) {
            ans = ans + ans;
            num--;
          }
        } else {
          ans = top + ans;
        }
      }
      stack.pop();
    }
  }
  while (stack.length > 0) {
    const top = stack.pop();
    if (top >= "0" && top <= "9") {
      let num = Number(top);
      while (num > 1) {
        ans = ans + ans;
        num--;
      }
    } else {
      ans = top + ans;
    }
  }
  return ans;
}

//main logic
function decodeString(str) {
  let stack = [];
  for (let i = 0; i < str.length; i++) {
    if (str[i] !== "]") {
      stack.push(str[i]);
    } else {
      let subStr = "";
      while (stack.length > 0 && stack[stack.length - 1] !== "[") {
        subStr = stack.pop() + subStr;
      }
      stack.pop();

      let numStr = "";
      while (
        stack.length > 0 &&
        !isNaN(stack[stack.length - 1]) &&
        stack[stack.length - 1] !== " "
      ) {
        numStr = stack.pop() + numStr;
      }
      const repeatCount = parseInt(numStr, 10);

      const repeated = subStr.repeat(repeatCount);
      stack.push(...repeated);
    }
  }
  return stack.join("");
}

console.log(decodeString("2[a2[b]]"));
console.log(decodeString("3[b2[ca]]"));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 48 - sort only positive numbers in array
function sortOnlyPositive(arr) {
  const filteredArr = arr.filter((v) => v > 0).sort((a, b) => a - b);

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > 0) {
      arr[i] = filteredArr.shift();
    }
  }
  return arr;
}

console.log(sortOnlyPositive([2, -6, -3, -8, 4, 1]));
console.log(sortOnlyPositive([9, -2, 3, -1, 1, 5]));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 49 - count number of substring recursively
function countSubString(str, subStr, n1 = str.length, n2 = subStr.length) {
  if (n2 > n1 || n1 === 0) {
    return 0;
  }
  if (str.substring(0, n2) === subStr) {
    return countSubString(str.substring(1, n1), subStr) + 1;
  } else {
    return countSubString(str.substring(1, n1), subStr);
  }
}

console.log(countSubString("learnersbucket", "buc"));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 50 - reverse a doubly linked list
function reverseDLL(head) {
  let curr = head,
    prev = null,
    next = null;
  while (curr) {
    next = curr.next;
    curr.next = prev;
    curr.prev = next;
    prev = curr;
    curr = next;
  }
  head = prev;
  return head;
}
console.log(reverseDLL(head));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 51 - merge two sorted linked list
function merge(l1, l2) {
  let newLL = new LinkedList();
  while (l1 && l2) {
    if (l1.element > l2.element) {
      newLL.append(l2.element);
      l2 = l2.next;
    } else {
      newLL.append(l1.element);
      l1 = l1.next;
    }
  }

  while (l1) {
    newLL.append(l1.element);
    l1 = l1.next;
  }
  while (l2) {
    newLL.append(l2.element);
    l2 = l2.next;
  }
  return newLL.getHead();
}

// more optimised way without using extra space
function merge(l1, l2) {
  if (!l1) {
    return l2;
  }
  if (!l2) {
    return l1;
  }
  if (l1.element > l2.element) {
    return mergeList(l2, l1);
  } else {
    return mergeList(l1, l2);
  }
}

function mergeList(l1, l2) {
  let curr1 = l1,
    next1 = l1.next;
  let curr2 = l2,
    next2 = l2.next;
  while (next1 && curr2) {
    if (next1.element < curr2.element) {
      if (next1.next) {
        curr1 = next1;
        next1 = curr1.next;
      } else {
        next1.next = curr2;
        return l1;
      }
    } else {
      next2 = curr2.next;
      curr1.next = curr2;
      curr2.next = next1;

      curr1 = curr2;
      curr2 = next2;
    }
  }
  return l1;
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 52 -detect loop in linked list
function detectLoop(head) {
  let slow = head,
    fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;

    if (slow === fast) {
      return true;
    }
  }
  return false;
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 53 - find the non duplicate element in array
function NonDuplicate(arr) {
  let map = new Map();
  for (let val of arr) {
    map.set(val, (map.get(val) || 0) + 1);
  }
  for (let [key, val] of map.entries()) {
    if (val % 2 !== 0) {
      return key;
    }
  }
}

console.log(NonDuplicate([2, 2, 1, 1, 1]));
console.log(NonDuplicate([1, 2, 1]));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 54 - check if two string are equal after backspace character
function backspaceCompare(s1, s2) {
  return getClearString(s1) === getClearString(s2);
}

function getClearString(s) {
  let subS = [];
  for (let ch of s) {
    if (ch === "#") {
      subS.pop();
    } else {
      subS.push(ch);
    }
  }
  return subS.join("");
}

console.log(backspaceCompare("ab#c", "ad#c"));
console.log(backspaceCompare("ab##", "c#d#"));
console.log(backspaceCompare("a##c", "#a#c"));
console.log(backspaceCompare("a#c", "b"));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 55 - search in sorted rotated Array
function binarySearch(arr, key, l, r) {
  if (l > r) {
    return -1;
  }

  let mid = Math.floor((l + r) / 2);

  if (arr[mid] === key) {
    return mid;
  }

  if (arr[l] <= arr[mid]) {
    if (key >= arr[l] && key <= arr[mid]) {
      return binarySearch(arr, key, l, mid - 1);
    }
    return binarySearch(arr, key, mid + 1, r);
  }

  if (key >= arr[mid] && key <= arr[r]) {
    return binarySearch(arr, key, mid + 1, r);
  }
  return binarySearch(arr, l, mid - 1, key);
}

let arr2 = [3, 4, 5, 1, 2];
console.log(binarySearch(arr2, 1, 0, arr.length - 1));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 56 - Median of two sorted array
function median(arr1, arr2) {
  let i = 0,
    l1 = arr1.length,
    j = 0,
    l2 = arr2.length;
  let arr = [];

  while (i < l1 && j < l2) {
    if (arr1[i] < arr2[j]) {
      arr.push(arr1[i]);
      i++;
    } else {
      arr.push(arr2[j]);
      j++;
    }
  }
  while (i < l1) {
    arr.push(arr1[i]);
    i++;
  }
  while (j < l2) {
    arr.push(arr2[j]);
    j++;
  }

  let mid = Math.floor(arr.length / 2);
  if (arr.length % 2 === 0) {
    return (arr[mid - 1] + arr[mid]) / 2;
  }
  return arr[mid];
}

// const arr1 = [1, 12, 15, 26, 38];
// const arr2 = [2, 13, 17, 30, 45, 47];
// console.log(median(arr1, arr2));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// TREES.....

// 57 - Height of binary tree
const heightOfBinaryTree = function (root) {
  if (!root) {
    return 0;
  }
  const left = maxDepth(root.left);
  const right = maxDepth(root.right);

  return Math.max(left, right) + 1;
};

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 58 - Width of binary tree
const widthOfBinaryTree = function (root) {
  if (!root) return 0;
  let queue = [[root, 0]];
  let maxWidth = 0;
  while (queue.length) {
    const size = queue.length;
    let startIdx = queue[0][1];
    let endIdx = queue[size - 1][1];
    for (let i = 0; i < size; i++) {
      const [node, idx] = queue.shift();
      const normalizedIdx = idx - startIdx;
      if (node.left) queue.push([node.left, 2 * normalizedIdx]);
      if (node.right) queue.push([node.right, 2 * normalizedIdx + 1]);
    }
    maxWidth = Math.max(maxWidth, endIdx - startIdx + 1);
  }
  return maxWidth;
};

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 59 - Flatten a binary tree to look like linked list
const flatten = function (root) {
  if (!root) return null;

  let left = flatten(root.left);
  let right = flatten(root.right);

  if (left) {
    root.right = left;
    root.left = null;
    let temp = left;
    if (temp) {
      while (temp.right) {
        temp = temp.right;
      }
      temp.right = right;
    }
  }
  return root;
};

//more optimised way
function flatten(root) {
  (function dfs(root, newTail = null) {
    if (!root) return newTail;

    //Traverse the list with DFS
    const right = dfs(root.right, newTail) || newTail;
    const left = dfs(root.left, right);

    //Flatten the tree
    root.right = left;
    root.left = null;

    return root;
  })(root);
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 60 - Path Sum in Binary Tree(root to leave)
function pathSum(root, targetSum) {
  if (!root) return false;

  if (!root.left && !root.right) {
    return targetSum === root.val;
  }

  const left = hasPathSum(root.left, targetSum - root.val);
  const right = hasPathSum(root.right, targetSum - root.val);

  return left || right;
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 61 - Symmetric Tree
function isSymmetric(root) {
  function isMirror(root1, root2) {
    if (!root1 && !root2) {
      return true;
    }

    if (root1 && root2 && root1.val === root2.val) {
      return (
        isMirror(root1.left, root2.right) && isMirror(root1.right, root2.left)
      );
    }
    return false;
  }
  return isMirror(root, root);
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 62 - is Full Binary Tree
function isFullBinaryTree(root) {
  if (!root) return true;
  if (!root.left && !root.right) return true;
  if (root.left && root.right) {
    return isFullBinaryTree(root.left) && isFullBinaryTree(root.right);
  }
  return false;
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 63 - is Complete Binary Tree
var isCompleteTree = function (root) {
  const queue = [root];
  let foundNull = false;

  while (queue.length > 0) {
    const node = queue.shift();
    if (!node) {
      foundNull = true;
    } else {
      if (foundNull) {
        return false;
      }

      queue.push(node.left);
      queue.push(node.right);
    }
  }
  return true;
};

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 64 - Print right view of binary tree
function rightSideView(root) {
  const result = [];
  function traverse(node, level) {
    if (!node) return;
    result[level] = node.val;
    traverse(node.left, level + 1);
    traverse(node.right, level + 1);
  }
  traverse(root, 0);
  return result;
}

// Iterative way using queue
function rightSideView(root) {
  if (!root) return [];
  let queue = [root],
    level = [],
    res = [];

  while (queue.length > 0) {
    const curr = queue.shift();

    if (curr.left) level.push(curr.left);
    if (curr.right) level.push(curr.right);

    if (queue.length === 0) {
      res.push(curr.val);
      queue = level;
      level = [];
    }
  }
  return res;
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 65 - Print left view of binary tree
function leftSideView(root) {
  const result = [];
  function traverse(node, level) {
    if (!node) return;
    if (!result[level]) {
      result[level] = node.val;
    }
    traverse(node.left, level + 1);
    traverse(node.right, level + 1);
  }
  traverse(root, 0);
  return result;
}

// Iterative way using queue
function leftSideView(root) {
  if (!root) return [];
  let queue = [root],
    level = [],
    res = [];

  while (queue.length > 0) {
    const curr = queue.shift();

    if (curr.right) level.push(curr.right);
    if (curr.left) level.push(curr.left);

    if (queue.length === 0) {
      res.push(curr.val);
      queue = level;
      level = [];
    }
  }
  return res;
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 66 - Print top view of binary tree
function printTopView(root) {
  if (!root) return [];

  const map = new Map();
  const queue = [{ node: root, dist: 0 }];

  while (queue.length > 0) {
    const { node, dist } = queue.shift();

    if (!map.has(dist)) {
      map.set(dist, node.val);
    }

    if (node.left) queue.push({ node: node.left, dist: dist - 1 });
    if (node.right) queue.push({ node: node.right, dist: dist + 1 });
  }

  // Sort by horizontal distance and return the node values
  return [...map.entries()]
    .sort(([dist1], [dist2]) => dist1 - dist2)
    .map(([, val]) => val);
}

// using dfs or recurssion
const printTopView = (root, dist, level, map) => {
  if (root === null) {
    return;
  }

  //if horizontal distance is not already cached or
  //current level < maximum level for same horizontal distance
  if (!map[dist] || level < map[dist].level) {
    // update value and level for current distance
    map[dist] = { val: root.val, level: level };
  }

  // decrease horizontal distance and increase level by 1
  // for left subtree
  printTopView(root.left, dist - 1, level + 1, map);

  // increase both level and horizontal distance by 1
  // for right subtree
  printTopView(root.right, dist + 1, level + 1, map);
};

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 67 - Print bottom view of binary tree
function bottomView(root) {
  if (!root) return;
  const queue = [{ node: root, dist: 0 }];
  const map = new Map();

  while (queue.length > 0) {
    const { node, dist } = queue.shift();
    map.set(dist, node.data);

    if (node.left) queue.push({ node: node.left, dist: dist - 1 });
    if (node.right) queue.push({ node: node.right, dist: dist + 1 });
  }

  return [...map.entries()]
    .sort(([dist1], [dist2]) => dist1 - dist2)
    .map(([, val]) => val);
}

// using recursion or dfs
function bottomView(root, dist = 0, level = 0, map = {}) {
  if (!root) return;

  if (!map[dist] || level >= map[dist].level) {
    map[dist] = { val: root.val, level: level };
  }

  if (root.left) bottomView(root.left, dist - 1, level + 1, map);
  if (root.right) bottomView(root.right, dist + 1, level + 1, map);
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 68 - Print bottom view of binary tree
// using recurssion or dfs
function diagonal(root) {
  // code here
  if (!root) return;
  const map = new Map();
  this.traverse(root, 0, map);

  const arr = [];
  map.forEach((value) => {
    arr.push(...value);
  });
  return arr;
}

function traverse(root, diagonal = 0, map) {
  if (!root) return;

  if (!map.has(diagonal)) {
    map.set(diagonal, [root.key]);
  } else {
    map.get(diagonal).push(root.key);
  }

  if (root.left) this.traverse(root.left, diagonal - 1, map);
  if (root.right) this.traverse(root.right, diagonal, map);
}

// iterative way using queue
function diagonal(root) {
  if (!root) return [];

  const queue = [{ node: root, diag: 0 }];
  const map = new Map();

  while (queue.length > 0) {
    const { node, diag } = queue.shift();

    if (!map.has(diag)) map.set(diag, []);
    map.get(diag).push(node.key);

    // Left child to smaller diagonal
    if (node.left) queue.push({ node: node.left, diag: diag - 1 });
    // Right child same diagonal
    if (node.right) queue.push({ node: node.right, diag: diag });
  }

  const arr = [];
  map.forEach((value) => {
    arr.push(...value);
  });
  return arr;
}
// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 69 -Invert a binary tree
function invertTree(root) {
  if (!root) return null;
  const left = invertTree(root.left);
  const right = invertTree(root.right);
  root.left = right;
  root.right = left;
  return root;
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 70 -Find ceil value in BST
function findCeil(root, x, ceil = null) {
  if (!root) {
    return ceil !== null ? ceil : -1;
  }

  if (root.data === x) {
    return x; // exact match found
  }

  if (root.data > x) {
    // root could be a potential ceil
    return this.findCeil(root.left, x, root.data);
  } else {
    // root.data < x: could only be in right subtree, keep current ceil
    return this.findCeil(root.right, x, ceil);
  }
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 71 -Find floor value in BST
function floor(root, x, floorVal = null) {
  // code here
  if (!root) return floorVal ? floorVal : -1;

  if (root.data === x) {
    return x;
  }

  if (root.data > x) {
    return floor(root.left, x, floorVal);
  } else {
    return floor(root.right, x, root.data);
  }
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 72 -Find floor and ceil value in BST
function floorAndCeilInBST(root, x) {
  function findFloorAndCeilInBST(root, x, store) {
    if (!root) return null;

    if (root.data === x) {
      store.floor = x;
      store.ceil = x;
    } else if (root.data > x) {
      store.ceil = root.data;
      findFloorAndCeilInBST(root.left, x, store);
    } else {
      store.floor = root.data;
      findFloorAndCeilInBST(root.right, x, store);
    }
  }

  const store = {
    ceil: -1,
    floor: -1,
  };
  findFloorAndCeilInBST(root, x, store);
  // console.log(store);
  return store;
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 73 - Lowest Common Ancestor(LCA) in a Binary Tree
function lowestCommonAncestor(root, p, q) {
  if (!root) return;
  if (root === p || root === q) {
    return root;
  }

  const left = lowestCommonAncestor(root.left, p, q);
  const right = lowestCommonAncestor(root.right, p, q);

  if (left && right) return root;
  return left ? left : right;
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 74 - Lowest Common Ancestor(LCA) in a Binary Search Tree
function lowestCommonAncestor(root, p, q) {
  if (!root) return null;
  if (root.val > p.val && root.val > q.val) {
    return lowestCommonAncestor(root.left, p, q);
  }
  if (root.val < p.val && root.val < q.val) {
    return lowestCommonAncestor(root.right, p, q);
  }

  return root;
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 75 - Kth smallest element in a BST
function kthSmallest(root, k, count = { i: 0 }) {
  if (!root) return;

  const left = kthSmallest(root.left, k, count);
  if (left) {
    return left;
  }
  count.i++;
  if (count.i === k) {
    return root.val;
  }
  return kthSmallest(root.right, k, count);
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 76 - Kth largest element in a BST
function kthLargest(root, k) {
  // code here
  let count = 0,
    result = null;

  function InOrder(root, k) {
    if (!root || result != null) return;

    InOrder(root.right, k);
    count++;
    if (count === k) {
      result = root.data;
      return;
    }
    InOrder(root.left, k);
  }
  InOrder(root, k);
  return result;
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 77 - Serialize and Deserialize a binary tree
function serialize(root) {
  if (!root) return [];
  const arr = [];
  function traverse(root) {
    if (!root) {
      arr.push(null);
      return;
    }
    arr.push(root.val);
    traverse(root.left);
    traverse(root.right);
  }
  traverse(root);
  return arr;
}

function deserialize(data) {
  if (data.length === 0) return null;
  function traverse() {
    if (data.length <= 0) {
      return;
    }
    const val = data.shift();

    if (val === null) return null;

    const node = new TreeNode(val);

    node.left = traverse();
    node.right = traverse();
    return node;
  }
  return traverse();
}
deserialize(serialize(root));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 78 - Find Inorder Successor and Predecessor in a BST
function findPreSuc(root, key) {
  let pred = null,
    succ = null;

  const helper = (node) => {
    if (!node) return;

    if (node.data === key) {
      // Find predecessor in left subtree
      if (node.left) {
        let temp = node.left;
        while (temp.right) temp = temp.right;
        this.pred = temp;
      }

      // Find successor in right subtree
      if (node.right) {
        let temp = node.right;
        while (temp.left) temp = temp.left;
        this.succ = temp;
      }
      return;
    }

    if (node.data > key) {
      this.succ = node;
      helper(node.left);
    } else {
      this.pred = node;
      helper(node.right);
    }
  };

  helper(root);

  return [pred, succ];
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 79- Find the sum of deppest leaves in a binary tree
function deepestLeavesSum(root) {
  let arr = [];

  function traverse(root, level) {
    if (!root) return;

    if (!arr[level]) arr[level] = [];
    arr[level].push(root.val);

    traverse(root.left, level + 1);
    traverse(root.right, level + 1);
  }
  traverse(root, 0);

  return arr[arr.length - 1].reduce((a, b) => a + b, 0);
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 80- Reverse a linked list between two given nodes
function reverseBetween(head, left, right) {
  if (!head || left === right) return head;

  let dummyNode = new ListNode(0);
  dummyNode.next = head;
  let prev = dummyNode;
  let curr = dummyNode.next;

  for (let i = 0; i < left - 1; i++) {
    curr = curr.next;
    prev = prev.next;
  }

  let prev_pointer = null,
    next = null;
  for (let i = 0; i < right - left + 1; i++) {
    next = curr.next;
    curr.next = prev_pointer;
    prev_pointer = curr;
    curr = next;
  }
  prev.next.next = curr;
  prev.next = prev_pointer;

  return dummyNode.next;
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 81 - Add two numbers represented by linked list
function addTwoNumbers(l1, l2) {
  if (!l1 && !l2) return null;
  if (!l1) return l2;
  if (!l2) return l1;

  let head = new ListNode(-1);
  let curr = head;
  let carry = 0;
  while (l1 && l2) {
    let sum = l1.val + l2.val + carry;
    carry = 0;
    if (sum >= 10) {
      sum = sum % 10;
      carry = 1;
    }
    let newNode = new ListNode(sum, null);
    curr.next = newNode;
    curr = curr.next;
    l1 = l1.next;
    l2 = l2.next;
  }
  while (l1) {
    let sum = l1.val + carry;
    carry = 0;
    if (sum >= 10) {
      sum = sum % 10;
      carry = 1;
    }
    let newNode = new ListNode(sum, null);
    curr.next = newNode;
    curr = curr.next;
    l1 = l1.next;
  }
  while (l2) {
    let sum = l2.val + carry;
    carry = 0;
    if (sum >= 10) {
      sum = sum % 10;
      carry = 1;
    }
    let newNode = new ListNode(sum, null);
    curr.next = newNode;
    curr = curr.next;
    l2 = l2.next;
  }
  if (carry === 1) {
    let newNode = new ListNode(1, null);
    curr.next = newNode;
    curr = curr.next;
  }
  return head.next;
}

// more optimised way or simple solution
function addTwoNumbers(l1, l2) {
  let head = new ListNode(0);
  let curr = head;
  let carry = 0;

  while (l1 || l2 || carry) {
    let sum = carry;
    if (l1) {
      sum += l1.val;
      l1 = l1.next;
    }
    if (l2) {
      sum += l2.val;
      l2 = l2.next;
    }
    carry = Math.floor(sum / 10);

    curr.next = new ListNode(sum % 10);
    curr = curr.next;
  }

  return head.next;
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 82 - Print last k nodes of linked list in reverse order
function printLastKRev(head, k) {
  let c = 0;
  function traverseRev(head, k) {
    if (!head) return;
    traverseRev(head.next, k);
    c++;
    if (c <= k) {
      console.log(head.data);
    }
  }
  traverseRev(head, k);
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 83 - Flood Fill Algorithm
function floodFill(image, sr, sc, color) {
  let curr = image[sr][sc];

  if (curr === color) {
    return image;
  }

  fill(image, sr, sc, color, curr);
  return image;
}
function fill(image, sr, sc, color, curr) {
  if (sr < 0 || sc < 0) {
    return;
  }

  if (sr > image.length - 1 || sc > image[sr].length - 1) {
    return;
  }
  if (image[sr][sc] !== curr) {
    return;
  }
  image[sr][sc] = color;

  fill(image, sr - 1, sc, color, curr);
  fill(image, sr + 1, sc, color, curr);
  fill(image, sr, sc - 1, color, curr);
  fill(image, sr, sc + 1, color, curr);
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 84 -Number Of Islands
function numIslands(grid) {
  if (!grid || grid.length === 0) return 0;
  const row = grid.length;
  const col = grid[0].length;
  let count = 0;

  function dfs(i, j) {
    if (i < 0 || j < 0) {
      return;
    }
    if (i >= row || j >= col) {
      return;
    }
    if (grid[i][j] !== "1") {
      return;
    }
    grid[i][j] = "0";
    dfs(i - 1, j);
    dfs(i + 1, j);
    dfs(i, j - 1);
    dfs(i, j + 1);
  }

  for (let i = 0; i < row; i++) {
    for (let j = 0; j < col; j++) {
      if (grid[i][j] === "1") {
        count++;
        dfs(i, j);
      }
    }
  }
  return count;
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 85 - Island Perimeter
function islandPerimeter(grid) {
  if (!grid || grid.length === 0) return 0;
  const row = grid.length;
  const col = grid[0].length;

  function dfs(i, j) {
    if (i < 0 || j < 0) return 1;
    if (i >= row || j >= col) return 1;
    if (grid[i][j] === 0) return 1;

    if (grid[i][j] === -1) return 0;
    grid[i][j] = -1;
    return dfs(i - 1, j) + dfs(i + 1, j) + dfs(i, j - 1) + dfs(i, j + 1);
  }

  for (let i = 0; i < row; i++) {
    for (let j = 0; j < col; j++) {
      if (grid[i][j] === 1) {
        return dfs(i, j);
      }
    }
  }
  return 0;
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 86 - Max Area of Island
function maxAreaOfIsland(grid) {
  if (!grid || grid.length === 0) return 0;
  const row = grid.length;
  const col = grid[0].length;
  let max = 0;

  function dfs(i, j) {
    if (i < 0 || j < 0) return 0;
    if (i >= row || j >= col) return 0;
    if (grid[i][j] !== 1) return 0;

    grid[i][j] = 0;
    return 1 + dfs(i - 1, j) + dfs(i + 1, j) + dfs(i, j - 1) + dfs(i, j + 1);
  }

  for (let i = 0; i < row; i++) {
    for (let j = 0; j < col; j++) {
      if (grid[i][j] === 1) {
        const area = dfs(i, j);
        max = Math.max(area, max);
      }
    }
  }
  return max;
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 87 - Longest Palindromic Substring
function longestPalindrome(s) {
  let maxPal = "";
  let maxPalLen = 0;
  for (let i = 0; i < s.length; i++) {
    if (maxPalLen > s.length - i) {
      break;
    }
    let forward = "";
    let reverse = "";
    for (j = i; j < s.length; j++) {
      forward += s[j];
      reverse = s[j] + reverse;

      if (forward === reverse) {
        if (forward.length > maxPalLen) {
          maxPal = forward;
          maxPalLen = forward.length;
        }
      }
    }
  }
  return maxPal;
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 88 - Find All Anagrams in a String
function findAnagrams(s, p) {
  const ans = [];
  const map = new Map();
  let i = 0,
    j = p.length - 1,
    k = 0;
  while (i <= j && j < s.length) {
    map.set(s[i], (map.get(s[i]) || 0) + 1);
    if (i === j) {
      const isAnagram = compare(p, new Map(map));
      if (isAnagram) {
        ans.push(k);
      }
      if (map.get(s[k]) === 1) {
        map.delete(s[k]);
      } else {
        map.set(s[k], map.get(s[k]) - 1);
      }
      k++;
      j++;
    }
    i++;
  }
  return ans;
}

function compare(s, map) {
  let isAnagram = true;
  for (let c of s) {
    map.set(c, (map.get(c) || 0) - 1);
  }
  for (let [key, value] of map) {
    if (value !== 0) {
      isAnagram = false;
      break;
    }
  }
  return isAnagram;
}

// more optimised way
function findAnagrams(s, p) {
  const ans = [];
  if (s.length < p.length) return ans;
  const sLen = s.length;
  const pLen = p.length;
  const sFreq = Array(26).fill(0);
  const pFreq = Array(26).fill(0);
  const aCode = "a".charCodeAt();

  for (let i = 0; i < pLen; i++) {
    sFreq[s[i].charCodeAt() - aCode]++;
    pFreq[p[i].charCodeAt() - aCode]++;
  }

  if (isEqual(sFreq, pFreq)) ans.push(0);

  for (let i = pLen; i < sLen; i++) {
    sFreq[s[i - pLen].charCodeAt() - aCode]--;
    sFreq[s[i].charCodeAt() - aCode]++;

    if (isEqual(sFreq, pFreq)) {
      ans.push(i - pLen + 1);
    }
  }

  return ans;
}

function isEqual(arr1, arr2) {
  for (let i = 0; i < arr1.length; i++) {
    if (arr1[i] !== arr2[i]) {
      return false;
    }
  }
  return true;
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 89 - Sort Characters By Frequency
function frequencySort(s) {
  let map = {};
  for (let c of s) {
    if (!map[c]) {
      map[c] = 0;
    }
    map[c] = map[c] + 1;
  }
  const sortedKeys = Object.keys(map).sort((a, b) => map[b] - map[a]);
  let ans = "";
  for (let key of sortedKeys) {
    ans += key.repeat(map[key]);
  }
  return ans;
}

console.log(frequencySort("tree"));
console.log(frequencySort("cccaaa"));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 90 - Find the maximum length of a contiguous subarray with equal number of 0 and 1
function findMaxLength(nums) {
  let c = 0;
  for (let i = 0; i < nums.length; i++) {
    let count = { 0: 0, 1: 0 };
    for (j = i; j < nums.length; j++) {
      count[nums[j]]++;

      if (count[0] === count[1]) {
        c = Math.max(c, count[0] * 2);
      }
    }
  }
  return c;
}

// optimised way in O(n) time complexity(using hashmap and prefix sum)
function findMaxLength(nums) {
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === 0) {
      nums[i] = -1;
    }
  }
  let max_len = 0;
  const map = new Map();
  map.set(0, -1);
  let prev_sum = 0;

  for (let i = 0; i < nums.length; i++) {
    prev_sum += nums[i];
    if (map.has(prev_sum)) {
      let idx = map.get(prev_sum);
      max_len = Math.max(max_len, i - idx);
    } else {
      map.set(prev_sum, i);
    }
  }

  return max_len;
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 91 - reverse last k elements of queue
function reverseQueue(q, k) {
  if (k > q.length) return q;
  let i = k - 1;
  j = q.length - 1;
  while (i < j) {
    [q[i], q[j]] = [q[j], q[i]];
    i++;
    j--;
  }
  return q;
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 92 - largest sum contiguous subarray

// at least one positive number
function maxSubArray(nums) {
  let maxSum = Number.MIN_SAFE_INTEGER,
    sum = 0;
  for (let i = 0; i < nums.length; i++) {
    sum += nums[i];

    if (sum < 0) {
      sum = 0;
    }
    maxSum = Math.max(maxSum, sum);
  }
  return maxSum;
}

// for all negative numbers
function maxSubArray(nums) {
  let maxSum = Number.MIN_SAFE_INTEGER,
    sum = 0;
  for (let i = 0; i < nums.length; i++) {
    sum += nums[i];

    sum = Math.max(sum, nums[i]);
    maxSum = Math.max(maxSum, sum);
  }
  return maxSum;
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 93 - Rotate Matrix 90 degrees clockwise
function rotate(matrix) {
  let n = matrix.length;
  for (let i = 0; i < n / 2; i++) {
    for (let j = i; j < n - i - 1; j++) {
      let temp = matrix[i][j];
      // bottom left to top left;
      matrix[i][j] = matrix[n - j - 1][i];

      // bottom right to bottom left
      matrix[n - j - 1][i] = matrix[n - i - 1][n - j - 1];

      // top right to bottom right
      matrix[n - i - 1][n - j - 1] = matrix[j][n - i - 1];

      // top left to top right
      matrix[j][n - i - 1] = temp;
    }
  }
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 94 - Set Matrix Zeroes
function setZeroes(matrix) {
  let rowSet = new Set();
  let colSet = new Set();
  for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[i].length; j++) {
      if (matrix[i][j] === 0) {
        rowSet.add(i);
        colSet.add(j);
      }
    }
  }
  for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[i].length; j++) {
      if (rowSet.has(i) || colSet.has(j)) {
        matrix[i][j] = 0;
      }
    }
  }
}

// more optimised way in space O(1)
function setZeroes(matrix) {
  const rows = matrix.length;
  const cols = matrix[0].length;
  let col0 = 1;
  for (let i = 0; i < rows; i++) {
    if (matrix[i][0] === 0) col0 = 0;
    for (let j = 1; j < cols; j++) {
      if (matrix[i][j] === 0) {
        matrix[i][0] = 0;
        matrix[0][j] = 0;
      }
    }
  }
  for (let i = rows - 1; i >= 0; i--) {
    for (let j = cols - 1; j > 0; j--) {
      if (matrix[i][0] === 0 || matrix[0][j] === 0) matrix[i][j] = 0;
    }

    if (col0 === 0) {
      matrix[i][0] = 0;
    }
  }
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 95 - Rain Water Trapping
function trap(height) {
  let max = 0;
  for (let i = 0; i < height.length; i++) {
    let leftMax = 0;

    for (let j = 0; j <= i; j++) {
      leftMax = Math.max(leftMax, height[j]);
    }

    let rightMax = 0;
    for (let j = i; j < height.length; j++) {
      rightMax = Math.max(rightMax, height[j]);
    }

    max += Math.min(leftMax, rightMax) - height[i];
  }
  return max;
}

// optimised way in O(n) time complexity
function trap(height) {
  let leftMax = -1,
    rightMax = -1;
  let left = 0,
    right = height.length - 1;
  let waterTrap = 0;

  while (left < right) {
    leftMax = Math.max(leftMax, height[left]);
    rightMax = Math.max(rightMax, height[right]);

    if (leftMax > rightMax) {
      waterTrap += rightMax - height[right];
      right--;
    } else {
      waterTrap += leftMax - height[left];
      left++;
    }
  }
  return waterTrap;
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 96 - Find Max Consecutive Ones
function findMaxConsecutiveOnes(nums) {
  let max = 0;
  let inner_max = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === 1) {
      inner_max++;
    } else {
      max = Math.max(max, inner_max);
      inner_max = 0;
    }
  }
  if (inner_max > 0) {
    max = Math.max(max, inner_max);
  }
  return max;
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 97- Find Unique Paths in a Grid
function uniquePaths(m, n) {
  function recur(r, c) {
    if (r === m && c === n) return 1;
    if (r > m || c > n) return 0;

    return recur(r + 1, c) + recur(r, c + 1);
  }
  return recur(1, 1);
}

// using DP memoization
function uniquePaths(m, n) {
  let dp = new Array(m + 1).fill(1).map((x) => new Array(n + 1).fill(0));
  function recur(r, c) {
    if (r === m && c === n) return 1;
    if (r > m || c > n) return 0;

    if (dp[r][c]) return dp[r][c];

    dp[r][c] = recur(r + 1, c) + recur(r, c + 1);
    return dp[r][c];
  }
  return recur(1, 1);
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 98- Find Combination Sum
function combinationSum(arr, target) {
  let res = [];
  let temp = [];
  let sum = 0,
    index = 0;

  function backtrack(temp, sum, idx) {
    if (sum > target) return;

    if (sum === target) {
      res.push([...temp]);
      return;
    }

    for (let i = idx; i < arr.length; i++) {
      temp.push(arr[i]);
      backtrack(temp, sum + arr[i], i);
      temp.pop();
    }
  }
  backtrack(temp, sum, index);
  return res;
}
// for duplicate elements don't use index and start loop with 0 always;

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 99- Print Combination for ? in a string
function printCombination(p, i) {
  if (i === p.length) {
    console.log(p.join(""));
    return;
  }
  if (p[i] === "?") {
    for (let c of ["0", "1"]) {
      p[i] = c;
      printCombination(p, i + 1);
    }
    p[i] = "?";
  } else {
    printCombination(p, i + 1);
  }
}
printCombination("1?1??".split(""), 0);

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 100- Word Break Problem
function wordBreak(s, wordDict) {
  let wordSet = new Set(wordDict);
  return wordBreakRecursive(s, wordSet, 0);
}

function wordBreakRecursive(s, wordSet, start) {
  if (start === s.length) {
    return true;
  }

  for (let end = start + 1; end <= s.length; end++) {
    if (
      wordSet.has(s.substring(start, end)) &&
      wordBreakRecursive(s, wordSet, end)
    ) {
      return true;
    }
  }
  return false;
}

// using dp memoization
function wordBreak(s, wordDict) {
  let wordSet = new Set(wordDict);
  const memo = new Array(s.length);
  return wordBreakRecursive(s, wordSet, 0, memo);
}

function wordBreakRecursive(s, wordSet, start, memo) {
  if (memo[start] !== undefined) {
    return memo[start];
  }

  if (start === s.length) {
    return true;
  }

  for (let end = start + 1; end <= s.length; end++) {
    if (
      wordSet.has(s.substring(start, end)) &&
      wordBreakRecursive(s, wordSet, end, memo)
    ) {
      return (memo[start] = true);
    }
  }
  return (memo[start] = false);
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 101- Longest Common Prefix
function longestCommonPrefix(strs) {
  if (strs.length === 1) {
    return strs[0];
  }
  let w = strs[0];
  let idx = w.length;
  for (let i = 1; i < strs.length; i++) {
    let c = strs[i];
    let l = w.length > c.length ? c.length : w.length;
    let k = 0;
    let count = 0;
    for (let j = 0; j < l && k < l; j++, k++) {
      if (w[k] === c[j]) {
        count++;
      } else {
        break;
      }
    }
    idx = Math.min(count, idx);
  }
  if (idx === 0) return "";
  return w.slice(0, idx);
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 102- Reverse Words in a String
function reverseWords(s) {
  let ans = "";
  let ch = "";
  for (let c of s) {
    if (c === " ") {
      if (ch.length > 0) {
        ans = ch + " " + ans;
        ch = "";
      }
    } else {
      ch += c;
    }
  }
  if (ch) {
    ans = ch + " " + ans;
  }

  console.log(ans);
  return ans.trim();
}

//more fast and single line
function reverseWords(s) {
  return s.trim().split(/\s+/).reverse().join(" ");
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 103- Merge the overlapping intervals
function merge(intervals) {
  let sorted = intervals.sort((a, b) => a[0] - b[0]);
  for (let i = 0; i < sorted.length - 1; i++) {
    let curr = sorted[i];
    let next = sorted[i + 1];
    if (curr[1] >= next[0]) {
      // merge the interval;
      const newInterval = [
        Math.min(curr[0], next[0]),
        Math.max(curr[1], next[1]),
      ];
      sorted.splice(i, 2, newInterval);
      i--;
    }
  }
  return intervals;
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 104- Maximum meetings in one room
function maxMeetings(start, end) {
  const mettings = [];
  for (let i = 0; i < start.length; i++) {
    mettings.push([start[i], end[i]]);
  }
  const sorted = mettings.sort((a, b) => a[1] - b[1]);

  // optional to store actual meetings timestamp
  let result = [];
  result[0] = sorted[0];
  let timeLimit = sorted[0][1];
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i][0] > timeLimit) {
      result.push(sorted[i]);
      timeLimit = sorted[i][1];
    }
  }
  return result.length;
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 105 -  0/1 kmapsack problem

// uisng recursion
function knapSack(values, weights, n, target) {
  if (target < 0) {
    return Number.MIN_SAFE_INTEGER;
  }

  if (n < 0 || target === 0) {
    return 0;
  }
  const include =
    values[n] + knapSack(values, weights, n - 1, target - weights[n]);

  const exclude = knapSack(values, weights, n - 1, target);

  return Math.max(include, exclude);
}

// using dp memoization

const values = [12, 2, 1, 4, 1];
const weights = [4, 2, 1, 10, 2];
const target = 15;

console.log(knapSack(values, weights, values.length - 1, target));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 106 -  LRU Cache Implementation
class Node {
  constructor(key, val) {
    this.key = key;
    this.val = val;
    this.prev = null;
    this.next = null;
  }
}

var LRUCache = function (capacity) {
  this.capacity = capacity;
  this.map = new Map();
  this.head = null;
  this.tail = null;
  this.count = 0;
};

LRUCache.prototype.get = function (key) {
  if (!this.map.has(key)) return -1;
  const node = this.map.get(key);
  this.use(key);
  return node.val;
};

LRUCache.prototype.put = function (key, value) {
  if (this.map.has(key)) {
    const node = this.map.get(key);
    node.val = value;
    this.use(key);
    this.map.set(key, node);
  } else {
    // check for cap
    if (this.count >= this.capacity) {
      // remove LRU node and its key
      this.evict();
    }
    // add new node
    this.insert(key, value);
    this.use(key);
  }
};

LRUCache.prototype.use = function (key) {
  const node = this.map.get(key);
  if (node === this.head) return;
  if (node === this.tail) {
    node.prev.next = null;
    this.tail = node.prev;
    node.prev = null;
    node.next = this.head;
    this.head.prev = node;
    this.head = node;
  } else {
    if (node.prev) node.prev.next = node.next;
    if (node.next) node.next.prev = node.prev;
    node.next = this.head;
    node.prev = null;
    this.head.prev = node;
    this.head = node;
  }
};

LRUCache.prototype.evict = function () {
  const keyToEvict = this.tail ? this.tail.key : null;
  if (!this.tail) return;
  if (this.tail === this.head) {
    this.tail = null;
    this.head = null;
  } else {
    this.tail.prev.next = null;
    this.tail = this.tail.prev;
  }
  this.count--;
  this.map.delete(keyToEvict);
};

LRUCache.prototype.insert = function (key, value) {
  const newnode = new Node(key, value);
  this.map.set(key, newnode);
  this.count++;

  if (!this.head) {
    this.head = newnode;
    this.tail = newnode;
  } else {
    newnode.next = this.head;
    this.head.prev = newnode;
    this.head = newnode;
  }
};

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 107 -  Longest Common Subsequence
function longestCommonSubsequence(
  text1,
  text2,
  m = text1.length,
  n = text2.length
) {
  if (m === 0 || n === 0) return 0;
  if (text1[m - 1] === text2[n - 1]) {
    return 1 + longestCommonSubsequence(text1, text2, m - 1, n - 1);
  } else {
    return Math.max(
      longestCommonSubsequence(text1, text2, m - 1, n),
      longestCommonSubsequence(text1, text2, m, n - 1)
    );
  }
}

// using dp memoization
function longestCommonSubsequence(
  text1,
  text2,
  m = text1.length,
  n = text2.length
) {
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (text1[i - 1] === text2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }
  return dp[m][n];
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 108 -  Longest Repeating Subsequence
function LongestRepeatingSubsequence(s) {
  // code here
  let n = s.length;
  const dp = Array.from({ length: n + 1 }, () => Array(n + 1).fill(0));

  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= n; j++) {
      if (s[i - 1] === s[j - 1] && i !== j) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }
  return dp[n][n];
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 109 -  Longest Consicutive Subsequence
function longestConsecutive(nums) {
  nums = [...new Set(nums)];
  nums = nums.sort((a, b) => a - b);
  console.log(nums);
  let max = 0,
    count = 1;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] + 1 === nums[i + 1]) {
      count++;
    } else {
      count = 1;
    }
    max = Math.max(count, max);
  }
  return max;
}

// without sorting -  O(n) time complexity
function longestConsecutive(nums) {
  const set = new Set(nums);
  let max = 0;
  for (let num of set) {
    if (!set.has(num - 1)) {
      let count = 1;
      while (set.has(num + count)) {
        count++;
      }
      max = Math.max(count, max);
    }
  }
  return max;
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 110 -  Valid Palindrome II
function validPalindrome(s) {
  let i = 0,
    j = s.length - 1;
  while (i < j) {
    if (s[i] !== s[j]) {
      return isPalindrom(s, i + 1, j) || isPalindrom(s, i, j - 1);
    }
    i++;
    j--;
  }
  return true;
}
function isPalindrom(s, i, j) {
  while (i < j) {
    if (s[i] !== s[j]) return false;
    i++;
    j--;
  }
  return true;
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 111 - Move Zeroes to end of array(same way we can do this for 2d array also)
function moveZeroes(nums) {
  let i = 0,
    j = 0;
  while (i < nums.length) {
    if (nums[i] !== 0) {
      if (i !== j) {
        [nums[i], nums[j]] = [nums[j], nums[i]];
      }
      j++;
    }
    i++;
  }
}

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 112 - Maximum Possible Score
function maxPossibleScore(arr) {
  const score = {
    0: 0,
    1: 1,
  };
  let turn = 0;
  while (arr.length > 0) {
    let l = arr.length;
    let max;
    if (arr[0] > arr[l - 1]) {
      const val = arr.shift();
      max = val;
    } else {
      const val = arr.pop();
      max = val;
    }
    score[turn] += max;
    turn = turn === 1 ? 0 : 1;
  }
  return score[0];
}

const arrr = [40, 30, 20, 10];
console.log(maxPossibleScore(arrr));

// ---------------------------------------------------------
// ---------------------------------------------------------
// ---------------------------------------------------------

// 113 - Maximum Possible Score
