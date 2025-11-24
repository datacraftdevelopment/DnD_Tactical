'use client';

import { useEffect, useState } from 'react';

interface SpinningD20Props {
  finalValue: number;
  isActive?: boolean;
  duration?: number;
}

export function SpinningD20({ finalValue, isActive = true, duration = 1500 }: SpinningD20Props) {
  const [currentValue, setCurrentValue] = useState(finalValue);
  const [isRolling, setIsRolling] = useState(true);

  useEffect(() => {
    setIsRolling(true);
    setCurrentValue(1);

    const rollSpeed = 50; // milliseconds per number change
    const rolls = Math.floor(duration / rollSpeed);
    let count = 0;

    const interval = setInterval(() => {
      setCurrentValue(Math.floor(Math.random() * 20) + 1);
      count++;

      if (count >= rolls) {
        clearInterval(interval);
        setCurrentValue(finalValue);
        setTimeout(() => setIsRolling(false), 100);
      }
    }, rollSpeed);

    return () => clearInterval(interval);
  }, [finalValue, duration]);

  const isCritical = finalValue === 20 && !isRolling;
  const isCriticalFail = finalValue === 1 && !isRolling;

  return (
    <div className="relative inline-block">
      {/* Glow effect for critical hits */}
      {isCritical && (
        <div className="absolute inset-0 animate-pulse">
          <div className="absolute inset-0 bg-yellow-400/30 rounded-xl blur-xl"></div>
        </div>
      )}

      {/* Die container */}
      <div
        className={`
          relative w-20 h-20 rounded-xl
          flex items-center justify-center
          transition-all duration-300
          ${isRolling ? 'animate-spin-fast' : 'animate-settle'}
          ${isCritical
            ? 'bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 shadow-yellow-500/50'
            : isCriticalFail
            ? 'bg-gradient-to-br from-gray-700 to-gray-900 shadow-gray-900/50'
            : isActive
            ? 'bg-gradient-to-br from-purple-600 via-purple-700 to-purple-900 shadow-purple-600/50'
            : 'bg-gradient-to-br from-gray-600 to-gray-800 opacity-60 shadow-gray-700/30'
          }
          shadow-2xl border-2
          ${isCritical
            ? 'border-yellow-300'
            : isCriticalFail
            ? 'border-gray-600'
            : isActive
            ? 'border-purple-400'
            : 'border-gray-500'
          }
        `}
      >
        {/* Number display */}
        <span
          className={`
            font-bold text-white
            transition-all duration-200
            ${isRolling ? 'text-3xl opacity-70 blur-[1px]' : isCritical || isCriticalFail ? 'text-5xl' : 'text-4xl'}
          `}
        >
          {currentValue}
        </span>

        {/* Subtle dots in corners to suggest die face */}
        {!isRolling && (
          <>
            <div className="absolute top-2 left-2 w-1.5 h-1.5 bg-white/30 rounded-full"></div>
            <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-white/30 rounded-full"></div>
            <div className="absolute bottom-2 left-2 w-1.5 h-1.5 bg-white/30 rounded-full"></div>
            <div className="absolute bottom-2 right-2 w-1.5 h-1.5 bg-white/30 rounded-full"></div>
          </>
        )}
      </div>

      {/* Active indicator */}
      {!isRolling && isActive && !isCritical && !isCriticalFail && (
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow-lg animate-pulse"></div>
      )}

      {/* Critical hit sparkle */}
      {isCritical && (
        <div className="absolute -top-2 -right-2 text-2xl animate-bounce">✨</div>
      )}
    </div>
  );
}
