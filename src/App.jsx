import React from 'react'
import "./index.css"
import Navbar from './components/Navbar'
import { Routes, Route } from 'react-router-dom'
import Home from "./pages/Home.jsx"
import TopicPage from './pages/TopicPage.jsx'
import PracticePage from './pages/PracticePage.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Profile from './pages/Profile.jsx'
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';

const App = () => {
  return (
   <AuthProvider>
    <ThemeProvider>
     <div className="font-sans antialiased transition-colors duration-300">
      <Navbar/>
     <div className="pt-0"> {/* Padding top handled by specific pages or global layout if needed */}
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
        <Route path="/profile" element={<Profile/>} />
       <Route path="/arrow-functions" element={
         <TopicPage 
           title="Arrow Functions" 
           content="Arrow functions allow for a shorter syntax for writing function expressions. They also handle the 'this' keyword lexically, making them ideal for callbacks."
           codeExample={`// Traditional Function
function add(a, b) {
  return a + b;
}

// Arrow Function
const add = (a, b) => a + b;

// With array methods
const numbers = [1, 2, 3];
const squares = numbers.map(n => n * n);`}
         />
       } />
       <Route path="/variables" element={
         <TopicPage 
           title="Variables (Let & Const)" 
           content="ES6 introduced 'let' and 'const' for variable declaration. 'let' allows you to declare variables that are limited to the scope of a block statement, while 'const' allows you to declare variables whose values are intended to remain constant."
           codeExample={`// let - block scoped, reassignable
let count = 10;
if (true) {
  let count = 20; // different variable
  console.log(count); // 20
}
console.log(count); // 10

// const - block scoped, not reassignable
const PI = 3.14159;
// PI = 3; // TypeError: Assignment to constant variable.`}
         />
       } />
       <Route path="/classes" element={
         <TopicPage 
           title="Classes" 
           content="ES6 classes provide a much simpler and clearer syntax to create objects and deal with inheritance. They are primarily syntactical sugar over JavaScript's existing prototype-based inheritance."
           codeExample={`class Animal {
  constructor(name) {
    this.name = name;
  }
  
  speak() {
    console.log(this.name + ' makes a noise.');
  }
}

class Dog extends Animal {
  speak() {
    console.log(this.name + ' barks.');
  }
}

const d = new Dog('Mitzie');
d.speak(); // Mitzie barks.`}
         />
       } />
       <Route path="/destructuring" element={
         <TopicPage 
           title="Destructuring" 
           content="Destructuring assignment is a special syntax that allows you to 'unpack' arrays or objects into a bunch of variables, as sometimes that is more convenient."
           codeExample={`// Object Destructuring
const person = { name: 'John', age: 30 };
const { name, age } = person;
console.log(name); // John

// Array Destructuring
const rgb = [255, 200, 0];
const [red, green, blue] = rgb;
console.log(green); // 200`}
         />
       } />
       <Route path="/promises" element={
         <TopicPage 
           title="Promises" 
           content="A Promise is an object representing the eventual completion or failure of an asynchronous operation. It produces a value at some point in the future."
           codeExample={`const myPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Success!");
  }, 1000);
});

myPromise
  .then((value) => console.log(value))
  .catch((error) => console.error(error));`}
         />
       } />
       <Route path="/modules" element={
         <TopicPage 
           title="Modules" 
           content="ES6 Modules allow you to export and import code between different files. This makes it easier to maintain and reuse code across your application."
           codeExample={`// math.js
export const add = (x, y) => x + y;
export const subtract = (x, y) => x - y;

// main.js
import { add, subtract } from './math.js';

console.log(add(1, 2)); // 3`}
         />
       } />
       <Route path="/practice" element={<PracticePage />} />
     </Routes>
    </div>
   </div>
   </ThemeProvider>
   </AuthProvider>
  )
}

export default App