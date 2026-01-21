import React, { useState, useEffect } from 'react';

const CodeEditor = ({ initialCode, onRun }) => {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    setCode(initialCode);
    setOutput([]);
    setError(null);
  }, [initialCode]);

  const runCode = () => {
    setOutput([]);
    setError(null);

    const logs = [];
    const originalConsoleLog = console.log;
    
    // Override console.log to capture output
    console.log = (...args) => {
      logs.push(args.map(arg => {
          if (typeof arg === 'object') {
              try {
                  return JSON.stringify(arg, null, 2);
              } catch (e) {
                  return String(arg);
              }
          }
          return String(arg);
      }).join(' '));
    };

    let executionError = null;

    try {
      // Execute the code safely
      new Function(code)();
    } catch (err) {
      executionError = err.toString();
      setError(executionError);
    } finally {
      // Restore console.log
      console.log = originalConsoleLog;
      if (logs.length > 0) {
        setOutput(logs);
      }
      
      // Callback for parent component (Practice Mode)
      if (onRun) {
          onRun(logs, executionError);
      }
    }
  };

  return (
    <div className="bg-gray-900 rounded-lg shadow-xl overflow-hidden border border-gray-700 mt-6">
      <div className="bg-gray-800 px-4 py-2 border-b border-gray-700 flex justify-between items-center">
        <span className="text-gray-300 font-mono text-sm">Interactive Editor</span>
        <button 
          onClick={runCode}
          className="bg-green-600 hover:bg-green-700 text-white text-xs font-bold py-1 px-3 rounded transition-colors"
        >
          RUN CODE
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="border-r border-gray-700 p-0">
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full h-64 p-4 bg-[#1e1e1e] text-gray-100 font-mono text-sm focus:outline-none resize-none"
            spellCheck="false"
          />
        </div>
        <div className="bg-[#1e1e1e] p-4 h-64 overflow-y-auto font-mono text-sm">
          <div className="text-gray-500 text-xs mb-2 uppercase tracking-wide">Output</div>
          {output.length > 0 ? (
            output.map((line, index) => (
              <div key={index} className="text-green-400 mb-1 font-semibold">
                {"> " + line}
              </div>
            ))
          ) : error ? (
             <div className="text-red-400 font-semibold">{error}</div>
          ) : (
            <div className="text-gray-600 italic">Click Run to see output...</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CodeEditor;
