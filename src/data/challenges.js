export const challenges = [
    // Arrow Functions
    {
        id: 'arrow-1',
        category: 'Arrow Functions',
        title: 'Basic Arrow Syntax',
        description: 'Convert the function "add(a, b)" that returns a + b into an arrow function named "add". Log the result of add(5, 3).',
        initialCode: "// const add = ...\n// console.log(add(5, 3));",
        expectedOutput: ["8"],
        hint: "const add = (a, b) => a + b;"
    },
    {
        id: 'arrow-2',
        category: 'Arrow Functions',
        title: 'Implicit Return',
        description: 'Create an arrow function "square" that takes n and returns n * n using implicit return (no curly braces). Log square(4).',
        initialCode: "// const square = ...\n// console.log(square(4));",
        expectedOutput: ["16"],
        hint: "const square = n => n * n;"
    },
    {
        id: 'arrow-3',
        category: 'Arrow Functions',
        title: 'No Arguments',
        description: 'Create an arrow function "sayHi" that takes no arguments and returns "Hi". Log the result.',
        initialCode: "// const sayHi = ...\n// console.log(sayHi());",
        expectedOutput: ["Hi"],
        hint: "const sayHi = () => 'Hi';"
    },
    {
        id: 'arrow-4',
        category: 'Arrow Functions',
        title: 'One Argument',
        description: 'Create an arrow function "double" that takes one argument x and returns x * 2. Omit the parentheses around x. Log double(10).',
        initialCode: "// const double = ...\n// console.log(double(10));",
        expectedOutput: ["20"],
        hint: "const double = x => x * 2;"
    },
    {
        id: 'arrow-5',
        category: 'Arrow Functions',
        title: 'Object Return',
        description: 'Create an arrow function "makeObj" that takes a value and returns an object { value: value }. Remember to wrap the object in parentheses. Log makeObj(5).',
        initialCode: "// const makeObj = ...\n// console.log(makeObj(5));",
        expectedOutput: [JSON.stringify({ value: 5 }, null, 2)],
        hint: "const makeObj = val => ({ value: val });"
    },

    // Variables
    {
        id: 'var-1',
        category: 'Variables',
        title: 'Let Reassignment',
        description: 'Declare a variable "x" using let, set it to 10, then change it to 20. Log x.',
        initialCode: "// let x = ...\n// ...\n// console.log(x);",
        expectedOutput: ["20"],
        hint: "let x = 10; x = 20;"
    },
    {
        id: 'var-2',
        category: 'Variables',
        title: 'Const Declaration',
        description: 'Declare a constant "PI" set to 3.14. Log PI.',
        initialCode: "// const PI = ...\n// console.log(PI);",
        expectedOutput: ["3.14"],
        hint: "const PI = 3.14;"
    },
    {
        id: 'var-3',
        category: 'Variables',
        title: 'Block Scope',
        description: 'Create a block using curly braces. Inside, declare "y" with let set to 5. Trying to log y outside will fail, but for this task, just log y INSIDE the block.',
        initialCode: "{\n  // declare y here\n  // console.log(y);\n}",
        expectedOutput: ["5"],
        hint: "{ let y = 5; console.log(y); }"
    },
    {
        id: 'var-4',
        category: 'Variables',
        title: 'Const Object Mutation',
        description: 'Declare a const object "obj" with property { a: 1 }. Change "obj.a" to 2. Log obj.a. (This proves const objects can be mutated).',
        initialCode: "// const obj = { a: 1 };\n// ...\n// console.log(obj.a);",
        expectedOutput: ["2"],
        hint: "const obj = { a: 1 }; obj.a = 2;"
    },
    {
        id: 'var-5',
        category: 'Variables',
        title: 'Loop Variable',
        description: 'Use a for loop with "let i" to print numbers 0 to 2.',
        initialCode: "// for (let i = 0; ... ) { ... }",
        expectedOutput: ["0", "1", "2"],
        hint: "for (let i = 0; i < 3; i++) console.log(i);"
    },

    // Classes
    {
        id: 'class-1',
        category: 'Classes',
        title: 'Basic Class',
        description: 'Define a class "Person" with a constructor that takes "name". Create an instance with name "Alice" and log the name property.',
        initialCode: "// class Person ...\n// const p = ...\n// console.log(p.name);",
        expectedOutput: ["Alice"],
        hint: "class Person { constructor(n) { this.name = n; } } const p = new Person('Alice'); console.log(p.name);"
    },
    {
        id: 'class-2',
        category: 'Classes',
        title: 'Class Method',
        description: 'Add a method "sayHello" to Person that returns "Hello". Create an instance and log the result of sayHello().',
        initialCode: "// class Person ...\n// ...\n// console.log(p.sayHello());",
        expectedOutput: ["Hello"],
        hint: "sayHello() { return 'Hello'; }"
    },
    {
        id: 'class-3',
        category: 'Classes',
        title: 'Inheritance',
        description: 'Create a class "Dog" that extends "Animal". "Animal" has a method "speak" returning "Noise". "Dog" overrides it to return "Bark". Log a new Dog().speak().',
        initialCode: "class Animal { speak() { return 'Noise'; } }\n// class Dog ...\n// console.log(new Dog().speak());",
        expectedOutput: ["Bark"],
        hint: "class Dog extends Animal { speak() { return 'Bark'; } }"
    },
    {
        id: 'class-4',
        category: 'Classes',
        title: 'Static Method',
        description: 'Add a static method "info" to class "Util" that returns "Utility". Log Util.info().',
        initialCode: "class Util {\n  // static info ...\n}\n// console.log(Util.info());",
        expectedOutput: ["Utility"],
        hint: "static info() { return 'Utility'; }"
    },
    {
        id: 'class-5',
        category: 'Classes',
        title: 'Constructor Super',
        description: 'Class B extends A. A takes "id". B takes "id" and "name". Call super(id) in B. Create new B(1, "Bob") and log its id.',
        initialCode: "class A { constructor(id) { this.id = id; } }\nclass B extends A {\n  // constructor ...\n}\nconsole.log(new B(1, 'Bob').id);",
        expectedOutput: ["1"],
        hint: "constructor(id, name) { super(id); this.name = name; }"
    },

    // Destructuring
    {
        id: 'destr-1',
        category: 'Destructuring',
        title: 'Array Destructuring',
        description: 'Given const arr = [10, 20]. Destructure them into variables a and b. Log a.',
        initialCode: "const arr = [10, 20];\n// const [ ... ] = arr;\n// console.log(a);",
        expectedOutput: ["10"],
        hint: "const [a, b] = arr;"
    },
    {
        id: 'destr-2',
        category: 'Destructuring',
        title: 'Object Destructuring',
        description: 'Given const obj = { x: 5, y: 10 }. Destructure x into a variable. Log x.',
        initialCode: "const obj = { x: 5, y: 10 };\n// const { ... } = obj;\n// console.log(x);",
        expectedOutput: ["5"],
        hint: "const { x } = obj;"
    },
    {
        id: 'destr-3',
        category: 'Destructuring',
        title: 'Renaming Variables',
        description: 'Given const o = { p: 42 }. Destructure "p" into a variable named "answer". Log answer.',
        initialCode: "const o = { p: 42 };\n// const { ... } = o;\n// console.log(answer);",
        expectedOutput: ["42"],
        hint: "const { p: answer } = o;"
    },
    {
        id: 'destr-4',
        category: 'Destructuring',
        title: 'Default Values',
        description: 'Given const a = [1]. Destructure "first" and "second" with "second" having a default of 2. Log second.',
        initialCode: "const a = [1];\n// const [ ... ] = a;\n// console.log(second);",
        expectedOutput: ["2"],
        hint: "const [first, second = 2] = a;"
    },
    {
        id: 'destr-5',
        category: 'Destructuring',
        title: 'Function Parameter',
        description: 'Create a function "logId" that takes an object and destructures "id" directly in the parameter. Call it with { id: 99 }.',
        initialCode: "// const logId = ({ ... }) => ...\n// logId({ id: 99 });",
        expectedOutput: ["99"],
        hint: "const logId = ({ id }) => console.log(id);"
    },

    // Promises
    {
        id: 'prom-1',
        category: 'Promises',
        title: 'Create Promise',
        description: 'Create a Promise that resolves immediately with "Done". Use .then() to log the result.',
        initialCode: "// const p = new Promise( ... )\n// p.then( ... )",
        expectedOutput: ["Done"],
        hint: "new Promise(r => r('Done')).then(console.log);"
    },
    {
        id: 'prom-2',
        category: 'Promises',
        title: 'Resolve Value',
        description: 'Create a helper function "wait" that returns a resolved promise with value 42. Log the value.',
        initialCode: "const wait = () => Promise.resolve(42);\n// wait().then(...)",
        expectedOutput: ["42"],
        hint: "wait().then(console.log);"
    },
    {
        id: 'prom-3',
        category: 'Promises',
        title: 'Chaining',
        description: 'Start with Promise.resolve(1). Chain a .then to add 1, then another .then to log the final result (should be 2).',
        initialCode: "Promise.resolve(1)\n// .then ...\n// .then ...",
        expectedOutput: ["2"],
        hint: ".then(n => n + 1).then(console.log);"
    },
    {
        id: 'prom-4',
        category: 'Promises',
        title: 'Catch Error',
        description: 'Create a Promise that rejects with "Error!". Catch it and log the error message.',
        initialCode: "Promise.reject('Error!')\n// .catch( ... )",
        expectedOutput: ["Error!"],
        hint: ".catch(console.log);"
    },
    {
        id: 'prom-5',
        category: 'Promises',
        title: 'Async/Await',
        description: 'Use an async IIFE (Immediately Invoked Function Expression) to await Promise.resolve("Waited"). Log the result.',
        initialCode: "(async () => {\n  // const res = await ...\n  // console.log(res);\n})();",
        expectedOutput: ["Waited"],
        hint: "const res = await Promise.resolve('Waited');"
    },

    // Modules
    // Note: Modules are hard to test in this simple playground environment since we can't easily create multiple files. 
    // We will simulate module concepts.
    {
        id: 'mod-1',
        category: 'Modules',
        title: 'Simulate Export',
        description: 'Create an object "math" with a function "add". This simulates a module namespace. Log math.add(1,1).',
        initialCode: "const math = {\n  add: (a, b) => a + b\n};\nconsole.log(math.add(1, 1));",
        expectedOutput: ["2"],
        hint: "Just define the object."
    },
    {
        id: 'mod-2',
        category: 'Modules',
        title: 'Named Import Pattern',
        description: 'Given object lib = { val: 10 }. Use destructuring to simulate importing "val". Log val.',
        initialCode: "const lib = { val: 10 };\n// const { ... } = lib;\n// console.log(val);",
        expectedOutput: ["10"],
        hint: "const { val } = lib;"
    },
    {
        id: 'mod-3',
        category: 'Modules',
        title: 'Default Import Pattern',
        description: 'Given object module = { default: "Main" }. Assign the default property to a variable "Main". Log Main.',
        initialCode: "const module = { default: 'Main' };\n// const Main = ...\n// console.log(Main);",
        expectedOutput: ["Main"],
        hint: "const Main = module.default;"
    },
    {
        id: 'mod-4',
        category: 'Modules',
        title: 'Feature Detection',
        description: 'Check if "import" is a keyword? (Just kidding). Create an object "Config" with prop "env". Log Config.env.',
        initialCode: "const Config = { env: 'DEV' };\nconsole.log(Config.env);",
        expectedOutput: ["DEV"],
        hint: "Simple object access."
    },
    {
        id: 'mod-5',
        category: 'Modules',
        title: 'Dynamic Import Simulation',
        description: 'Create a function "load" that returns a Promise resolving to "Loaded". Call it and log the result. This mimics import().',
        initialCode: "const load = () => Promise.resolve('Loaded');\n// load().then(...)",
        expectedOutput: ["Loaded"],
        hint: "load().then(console.log);"
    }
];
