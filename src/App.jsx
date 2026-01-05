import React, { useState } from 'react';

function App() {
  // 1. State to track visibility (boolean)
  const [isVisible, setIsVisible] = useState(false);

  // 2. Toggle function
  const toggleContent = () => {
    setIsVisible(!isVisible);
  };

  return (
    <div className="min-h-screen bg-[#282c34] flex flex-col items-center justify-center text-white p-4">
      
      {/* Heading */}
      <h1 className="text-3xl md:text-4xl font-bold mb-8 text-center">
        Conditional Rendering Example
      </h1>

      {/* Toggle Button */}
      <button
        onClick={toggleContent}
        className="bg-gray-100 text-gray-800 px-4 py-1 rounded shadow-md hover:bg-white transition-all mb-8"
      >
        {isVisible ? 'Hide Content' : 'Show Content'}
      </button>

      {/* 3. Conditional Rendering Section */}
      {isVisible && (
        <div className="border border-gray-500 rounded p-6 max-w-sm text-center animate-fade-in">
          <p className="text-gray-300">
            This content is displayed conditionally.
          </p>
        </div>
      )}

    </div>
  );
}

export default App;