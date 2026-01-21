import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gradient-to-br dark:from-gray-900 dark:via-gray-800 dark:to-black text-gray-900 dark:text-white flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="text-center max-w-4xl mx-auto animate-fade-in-up">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8">
          Master Modern <span className="bg-gradient-to-r from-blue-600 to-purple-600 dark:from-yellow-400 dark:to-orange-500 bg-clip-text text-transparent">JavaScript</span>
        </h1>
        <p className="mt-4 text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-10">
          Dive deep into ES6+ features. Learn Arrow Functions, Classes, Destructuring, and more with interactive examples and clear explanations.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            to="/arrow-functions"
            className="px-8 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg transition-transform transform hover:scale-105 shadow-lg"
          >
            Start Learning
          </Link>
          <a
            href="https://developer.mozilla.org/en-US/docs/Web/JavaScript"
            target="_blank"
            rel="noreferrer"
            className="px-8 py-3 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-semibold text-lg transition-transform transform hover:scale-105 shadow-lg"
          >
            MDN References
          </a>
        </div>
      </div>
      
      <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
        {[
            { title: 'Modern Syntax', desc: 'Write cleaner code with arrow functions and destructuring.' },
            { title: 'Better State', desc: 'Manage complexity with Classes and Modules.' },
            { title: 'Async Control', desc: 'Handle asynchronous operations gracefully with Promises.' }
        ].map((feature, idx) => (
            <div key={idx} className="bg-white dark:bg-gray-800 p-6 rounded-xl hover:shadow-xl dark:hover:bg-gray-750 transition duration-300 border border-gray-200 dark:border-gray-700 hover:border-blue-500">
                <h3 className="text-xl font-bold text-blue-600 dark:text-blue-400 mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.desc}</p>
            </div>
        ))}
      </div>
    </div>
  );
};

export default Home;