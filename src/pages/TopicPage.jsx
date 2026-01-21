import React from 'react';
import CodeEditor from '../components/CodeEditor';

const TopicPage = ({ title, content, codeExample }) => {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden animate-fade-in-up">
        <div className="p-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6 border-b dark:border-gray-700 pb-4 border-gray-200">
            {title}
          </h1>
          <div className="prose prose-lg text-gray-700 dark:text-gray-300 mb-8 max-w-none">
            <p>{content}</p>
          </div>
          
          {codeExample && (
            <div className="mb-8">
                <div className="bg-gray-900 rounded-lg p-6 shadow-inner font-mono text-sm text-gray-100 overflow-x-auto border border-gray-800 dark:border-gray-700">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-xs text-gray-500 uppercase tracking-wider">Example Code (Read Only)</span>
                    </div>
                  <pre>
                    <code>{codeExample}</code>
                  </pre>
                </div>
            </div>
          )}

          <div className="border-t border-gray-200 dark:border-gray-700 pt-8">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Try it yourself</h3>
             <CodeEditor initialCode="// Write your code here to test concepts...
// console.log('Hello World');" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopicPage;
