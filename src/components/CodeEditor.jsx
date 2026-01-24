import React, { useState, useEffect } from 'react';

const CodeEditor = ({ initialCode, onRun }) => {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState([]);
  const [error, setError] = useState(null);
  const [showLineNumbers, setShowLineNumbers] = useState(true);
  const [copied, setCopied] = useState(false);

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

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy code:', err);
    }
  };

  const getLineNumberedCode = () => {
    if (!showLineNumbers) return code;
    
    const lines = code.split('\n');
    return lines.map((line, i) => ({
      number: i + 1,
      content: line
    }));
  };

  return (
    <div className="bg-gray-900 rounded-lg shadow-xl overflow-hidden border border-gray-700 mt-6">
      <div className="bg-gray-800 px-4 py-2 border-b border-gray-700 flex justify-between items-center">
        <span className="text-gray-300 font-mono text-sm">Interactive Editor</span>
        <div className="flex items-center gap-2">
          {/* Line Numbers Toggle */}
          <button
            onClick={() => setShowLineNumbers(!showLineNumbers)}
            className="text-gray-400 hover:text-gray-200 text-xs font-medium py-1 px-2 rounded transition-colors"
            title="Toggle line numbers"
          >
            {showLineNumbers ? 'Hide' : 'Show'} Lines
          </button>
          
          {/* Copy Button */}
          <button
            onClick={copyToClipboard}
            className="text-gray-400 hover:text-gray-200 py-1 px-2 rounded transition-colors"
            title="Copy code"
          >
            {copied ? (
              <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
              </svg>
            )}
          </button>
          
          {/* Run Button */}
          <button 
            onClick={runCode}
            className="bg-green-600 hover:bg-green-700 text-white text-xs font-bold py-1 px-3 rounded transition-colors flex items-center gap-1"
          >
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
            </svg>
            RUN CODE
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="border-r border-gray-700 p-0 relative">
          {showLineNumbers && (
            <div className="absolute left-0 top-0 bottom-0 w-12 bg-gray-800 border-r border-gray-700 p-4 text-gray-500 text-sm font-mono select-none overflow-hidden">
              {code.split('\n').map((_, i) => (
                <div key={i} className="text-right pr-2 leading-6">
                  {i + 1}
                </div>
              ))}
            </div>
          )}
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className={`w-full h-64 p-4 bg-[#1e1e1e] text-gray-100 font-mono text-sm focus:outline-none resize-none ${
              showLineNumbers ? 'pl-14' : ''
            }`}
            style={{ lineHeight: '1.5' }}
            spellCheck="false"
          />
        </div>
        
        <div className="bg-[#1e1e1e] p-4 h-64 overflow-y-auto font-mono text-sm">
          <div className="text-gray-500 text-xs mb-2 uppercase tracking-wide flex items-center gap-2">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Console Output
          </div>
          {output.length > 0 ? (
            <div className="space-y-1">
              {output.map((line, index) => (
                <div key={index} className="text-green-400 mb-1">
                  <span className="text-gray-600 mr-2">&gt;</span>
                  <span className="font-semibold">{line}</span>
                </div>
              ))}
              <div className="text-green-500 text-xs mt-3 flex items-center gap-1">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Executed successfully
              </div>
            </div>
          ) : error ? (
            <div>
              <div className="text-red-400 font-semibold mb-2 flex items-center gap-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                Error
              </div>
              <div className="text-red-300 text-xs bg-red-900/20 p-2 rounded border border-red-800">
                {error}
              </div>
            </div>
          ) : (
            <div className="text-gray-600 italic flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Click "Run Code" to execute your JavaScript...
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CodeEditor;

