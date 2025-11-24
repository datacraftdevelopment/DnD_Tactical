'use client';

import { useEffect, useState } from 'react';

interface D20DieProps {
  finalValue: number;
  isActive?: boolean;
  duration?: number;
}

export function D20Die({ finalValue, isActive = true, duration = 1200 }: D20DieProps) {
  const [currentValue, setCurrentValue] = useState(1);
  const [isRolling, setIsRolling] = useState(true);

  useEffect(() => {
    let rollCount = 0;
    const maxRolls = 20;

    const rollInterval = setInterval(() => {
      setCurrentValue(Math.floor(Math.random() * 20) + 1);
      rollCount++;

      if (rollCount >= maxRolls) {
        clearInterval(rollInterval);
        setCurrentValue(finalValue);
        setIsRolling(false);
      }
    }, duration / maxRolls);

    return () => {
      clearInterval(rollInterval);
    };
  }, [finalValue, duration]);

  const isCritical = finalValue === 20 && !isRolling;
  const isCriticalFail = finalValue === 1 && !isRolling;

  return (
    <div className="relative">
      <div
        className={`
          relative w-24 h-24 flex items-center justify-center
          ${isRolling ? 'animate-dice-roll' : 'animate-dice-settle'}
        `}
        style={{
          perspective: '1000px',
        }}
      >
        {/* D20 Die Face */}
        <div
          className={`
            relative w-full h-full flex items-center justify-center
            bg-gradient-to-br rounded-lg shadow-2xl
            border-4 transition-all duration-300
            ${isCritical
              ? 'from-yellow-500 to-orange-600 border-yellow-300 shadow-yellow-500/50'
              : isCriticalFail
              ? 'from-gray-700 to-gray-900 border-gray-600 shadow-gray-900/50'
              : isActive
              ? 'from-purple-600 to-purple-800 border-purple-400 shadow-purple-600/50'
              : 'from-gray-600 to-gray-700 border-gray-500 opacity-60'
            }
          `}
          style={{
            transform: isRolling ? 'rotateX(360deg) rotateY(360deg)' : 'rotateX(0deg) rotateY(0deg)',
            transition: isRolling ? 'transform 0.06s linear' : 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
          }}
        >
          <span className={`
            font-bold text-white transition-all
            ${isRolling ? 'text-3xl blur-sm' : isCritical || isCriticalFail ? 'text-5xl' : 'text-4xl'}
          `}>
            {currentValue}
          </span>
        </div>

        {/* D20 Shape Outline */}
        <div className={`
          absolute inset-0 pointer-events-none
          ${isRolling ? 'opacity-30' : 'opacity-20'}
        `}>
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <polygon
              points="50,10 90,35 90,65 50,90 10,65 10,35"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-white"
            />
          </svg>
        </div>
      </div>

      {/* Critical Hit Effect */}
      {isCritical && (
        <div className="absolute -inset-2 animate-pulse">
          <div className="absolute inset-0 bg-yellow-400/20 rounded-lg blur-xl"></div>
        </div>
      )}

      {/* Active Indicator */}
      {!isRolling && isActive && !isCritical && !isCriticalFail && (
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow-lg"></div>
      )}
    </div>
  );
}
