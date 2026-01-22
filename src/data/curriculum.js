export const curriculum = [
  {
    id: "basics",
    title: "JS Basics",
    topics: [
      {
        id: "variables",
        title: "Variables",
        description: "Learn how to store data using var, let, and const.",
        content: `
### Variables in JavaScript

Variables are containers for storing data values. In modern JavaScript, we primarily use \`let\` and \`const\`.

- **let**: Declares a block-scoped local variable, optionally initializing it to a value.
- **const**: Declares a block-scoped, read-only named constant.
- **var**: Declares a function-scoped or globally-scoped variable (older way, try to avoid).

\`\`\`javascript
let name = "John";
const PI = 3.14;
var oldWay = "Avoid this if possible";
\`\`\`
        `,
        challenges: [
          {
            id: "var-1",
            title: "Declare a Variable",
            description: "Declare a variable named 'city' using 'let' and assign it the value 'New York'.",
            initialCode: "// Write your code here\n",
            expectedOutput: ["New York"],
            hint: "let city = 'New York'; console.log(city);",
            testCode: "console.log(city);"
          },
          {
            id: "var-2",
            title: "Constant Value",
            description: "Declare a constant named 'GRAVITY' and set it to 9.8. Try to log it.",
            initialCode: "// Write your code here\n",
            expectedOutput: ["9.8"],
            hint: "const GRAVITY = 9.8; console.log(GRAVITY);",
            testCode: "console.log(GRAVITY);"
          }
        ]
      },
      {
        id: "datatypes",
        title: "Data Types",
        description: "Understand internal types: String, Number, Boolean, Null, Undefined.",
        content: `
### Data Types

JavaScript variables can hold many data types: numbers, strings, objects and more:

\`\`\`javascript
let length = 16;                               // Number
let lastName = "Johnson";                      // String
let x = {firstName:"John", lastName:"Doe"};    // Object
let isOpen = true;                             // Boolean
\`\`\`
        `,
        challenges: [
          {
            id: "type-1",
            title: "Check Type",
            description: "Use 'typeof' operator to check the type of the value 42. Log the result.",
            initialCode: "// console.log(typeof ...)",
            expectedOutput: ["number"],
            hint: "console.log(typeof 42);",
            testCode: ""
          }
        ]
      },
      {
        id: "operators",
        title: "Operators",
        description: "Arithmetic, Assignment, Comparison, Logical operators.",
        content: `
### Operators

Operators are used to perform operations on variables and values.

**Arithmetic Operators**:
\`\`\`javascript
let sum = 10 + 5;  // 15
let product = 10 * 2; // 20
\`\`\`

**Comparison Operators**:
\`\`\`javascript
let isEqual = (5 == "5"); // true (loose equality)
let isStrictEqual = (5 === "5"); // false (strict equality)
\`\`\`
        `
      }
    ]
  },
  {
    id: "control-flow",
    title: "Control Flow",
    topics: [
      {
        id: "if-else",
        title: "If / Else",
        description: "Conditional logic to execute code based on criteria.",
        content: `
### If / Else Statements

Use \`if\`, \`else if\`, and \`else\` to execute different code based on different conditions.

\`\`\`javascript
let hour = 14;

if (hour < 12) {
  console.log("Good morning");
} else if (hour < 18) {
  console.log("Good afternoon");
} else {
  console.log("Good evening");
}
\`\`\`
        `,
        challenges: [
          {
            id: "if-1",
            title: "Check Number",
            description: "Write an if statement that checks if 'num' is positive. If so, log 'Positive'.",
            initialCode: "let num = 10;\n// Write if statement here",
            expectedOutput: ["Positive"],
            hint: "if (num > 0) console.log('Positive');",
            testCode: "if(num > 0) console.log('Positive');"
          }
        ]
      },
      {
        id: "switch",
        title: "Switch",
        description: "Select one of many code blocks to be executed.",
        content: `
### Switch Statement

The \`switch\` statement executes a block of code depending on different cases.

\`\`\`javascript
let day = 3;
let dayName;

switch (day) {
  case 1:
    dayName = "Monday";
    break;
  case 2:
    dayName = "Tuesday";
    break;
  case 3:
    dayName = "Wednesday";
    break;
  default:
    dayName = "Unknown";
}
\`\`\`
        `
      },
      {
        id: "loops",
        title: "Loops",
        description: "For, While, Do While loops for iteration.",
        content: `
### Loops

Loops are handy, if you want to run the same code over and over again, each time with a different value.

**For Loop**:
\`\`\`javascript
for (let i = 0; i < 5; i++) {
  console.log("Iteration " + i);
}
\`\`\`

**While Loop**:
\`\`\`javascript
let i = 0;
while (i < 5) {
  console.log(i);
  i++;
}
\`\`\`
        `,
        challenges: [
          {
            id: "loop-1",
            title: "Count to 3",
            description: "Use a for loop to log numbers 0, 1, 2.",
            initialCode: "// Write for loop",
            expectedOutput: ["0", "1", "2"],
            hint: "for(let i=0; i<3; i++) console.log(i);",
            testCode: "for(let i=0; i<3; i++) console.log(i);"
          }
        ]
      }
    ]
  },
  {
    id: "functions",
    title: "Functions",
    topics: [
      {
        id: "func-declaration",
        title: "Declarations",
        description: "Standard function definitions.",
        content: `
### Function Declarations

A function is a block of code designed to perform a particular task.

\`\`\`javascript
function greet(name) {
  return "Hello, " + name + "!";
}

let message = greet("Alice"); // "Hello, Alice!"
\`\`\`
         `
      },
      {
        id: "arrow-functions",
        title: "Arrow Functions",
        description: "Modern concise syntax for writing functions.",
        content: `
### Arrow Functions

Arrow functions allow us to write shorter function syntax:

\`\`\`javascript
const add = (a, b) => a + b;

console.log(add(5, 3)); // 8
\`\`\`
         `
      }
    ]
  },
  {
    id: "objects-arrays",
    title: "Objects & Arrays",
    topics: [
      {
        id: "objects",
        title: "Objects",
        description: "Key-value pairs storage.",
        content: `
### Objects

Objects are variables that can contain many values. The values are written as \`name:value\` pairs.

\`\`\`javascript
const car = {
  type: "Fiat",
  model: "500",
  color: "white"
};

console.log(car.type); // "Fiat"
\`\`\`
              `
      },
      {
        id: "arrays",
        title: "Arrays",
        description: "Ordered lists of values.",
        content: `
### Arrays

An array is a special variable, which can hold more than one value.

\`\`\`javascript
const cars = ["Saab", "Volvo", "BMW"];

console.log(cars[0]); // "Saab"
cars.push("Audi"); // Adds a new element
\`\`\`
              `
      },
      {
        id: "destructuring",
        title: "Destructuring",
        description: "Unpacking values from arrays or properties from objects.",
        content: `
### Destructuring

Destructuring assignment makes it possible to unpack values from arrays, or properties from objects, into distinct variables.

**Object Destructuring**:
\`\`\`javascript
const person = { firstName: "John", lastName: "Doe" };
const { firstName, lastName } = person;
\`\`\`

**Array Destructuring**:
\`\`\`javascript
const numbers = [10, 20];
const [a, b] = numbers;
\`\`\`
              `
      }
    ]
  },
  {
    id: "dom",
    title: "DOM Manipulation",
    topics: [
      {
        id: "selectors",
        title: "Selectors",
        description: "getElementById, querySelector, etc.",
        content: `
### Finding HTML Elements

You can find elements in the DOM using several methods:

- \`document.getElementById(id)\`
- \`document.getElementsByClassName(name)\`
- \`document.getElementsByTagName(name)\`
- \`document.querySelector(cssSelector)\`

\`\`\`javascript
const element = document.getElementById("intro");
const buttons = document.querySelectorAll(".btn");
\`\`\`
              `
      },
      {
        id: "events",
        title: "Events",
        description: "Handling clicks, inputs, and other user actions.",
        content: `
### DOM Events

Events are things that happen to HTML elements. JavaScript can "react" when these events occur.

\`\`\`javascript
const btn = document.querySelector("#myBtn");

btn.addEventListener("click", function() {
  alert("Button clicked!");
});
\`\`\`
              `
      },
      {
        id: "manipulation",
        title: "Changing Content",
        description: "innerHTML, textContent, style changes.",
        content: `
### Changing HTML Content

You can modify the content and style of HTML elements.

\`\`\`javascript
const p = document.getElementById("demo");

p.innerHTML = "New content!";
p.style.color = "blue";
p.classList.add("highlight");
\`\`\`
              `
      }
    ]
  },
  {
    id: "advanced",
    title: "Advanced JS",
    topics: [
      {
        id: "promises",
        title: "Promises & Async",
        description: "Handling asynchronous operations.",
        content: `
### Promises and Async/Await

Promises are used to handle asynchronous operations in JavaScript.

\`\`\`javascript
const myPromise = new Promise((resolve, reject) => {
  setTimeout(() => resolve("Success!"), 1000);
});

myPromise.then(value => console.log(value));
\`\`\`

**Async/Await**:
\`\`\`javascript
async function fetchData() {
  const response = await fetch('https://api.example.com/data');
  const data = await response.json();
  console.log(data);
}
\`\`\`
              `
      },
      {
        id: "classes",
        title: "Classes",
        description: "Object-oriented programming templates.",
        content: `
### Classes

Classes are templates for creating objects.

\`\`\`javascript
class Car {
  constructor(name, year) {
    this.name = name;
    this.year = year;
  }
  
  age() {
    let date = new Date();
    return date.getFullYear() - this.year;
  }
}

let myCar = new Car("Ford", 2014);
\`\`\`
              `
      },
      {
        id: "modules",
        title: "Modules",
        description: "Importing and exporting code.",
        content: `
### JavaScript Modules

Modules allow you to break up your code into separate files.

**Exporting**:
\`\`\`javascript
// math.js
export const add = (a, b) => a + b;
\`\`\`

**Importing**:
\`\`\`javascript
import { add } from './math.js';
console.log(add(2, 3));
\`\`\`
              `
      },
      {
        id: "closures",
        title: "Closures",
        description: "Scope and lexical environments.",
        content: `
### Closures

A closure is a function having access to the parent scope, even after the parent function has closed.

\`\`\`javascript
function makeAdder(x) {
  return function(y) {
    return x + y;
  };
}

var add5 = makeAdder(5);
console.log(add5(2));  // 7
\`\`\`
               `
      }
    ]
  }
];
