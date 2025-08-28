/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React, { useState, useEffect } from 'react';

interface SpinnerProps {
  messages?: string[];
}

const Spinner: React.FC<SpinnerProps> = ({ messages }) => {
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);

  useEffect(() => {
    if (messages && messages.length > 1) {
      const intervalId = setInterval(() => {
        setCurrentMessageIndex(prevIndex => (prevIndex + 1) % messages.length);
      }, 3000); // Change message every 3 seconds

      return () => clearInterval(intervalId);
    }
  }, [messages]);

  return (
    <div className="flex flex-col items-center justify-center gap-6">
      <div className="relative w-20 h-20">
        <div 
          className="absolute inset-0 rounded-full border-4 border-indigo-400/50"
          style={{ animation: 'elegant-spin 2s linear infinite' }}
        ></div>
        <div 
          className="absolute inset-2 rounded-full bg-indigo-500"
          style={{ animation: 'elegant-pulse 2s ease-in-out infinite' }}
        ></div>
      </div>
      {messages && messages.length > 0 && (
        <p 
            key={currentMessageIndex}
            className="text-lg text-gray-300 text-center px-4"
            style={{ animation: 'text-fade-in-out 3s ease-in-out forwards' }}
        >
            {messages[currentMessageIndex]}
        </p>
      )}
    </div>
  );
};

export default Spinner;
