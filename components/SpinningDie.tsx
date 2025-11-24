'use client';

import { useEffect, useState } from 'react';

interface SpinningDieProps {
  sides: 4 | 6 | 8 | 10 | 12 | 20;
  finalValue: number;
  isActive?: boolean;
  duration?: number;
  label?: string; // e.g., "force", "necrotic"
}

// Color schemes for different die types
const DIE_COLORS = {
  4: { gradient: 'from-green-600 via-green-700 to-green-900', border: 'border-green-400', shadow: 'shadow-green-600/50' },
  6: { gradient: 'from-blue-600 via-blue-700 to-blue-900', border: 'border-blue-400', shadow: 'shadow-blue-600/50' },
  8: { gradient: 'from-indigo-600 via-indigo-700 to-indigo-900', border: 'border-indigo-400', shadow: 'shadow-indigo-600/50' },
  10: { gradient: 'from-red-600 via-red-700 to-red-900', border: 'border-red-400', shadow: 'shadow-red-600/50' },
  12: { gradient: 'from-orange-600 via-orange-700 to-orange-900', border: 'border-orange-400', shadow: 'shadow-orange-600/50' },
  20: { gradient: 'from-purple-600 via-purple-700 to-purple-900', border: 'border-purple-400', shadow: 'shadow-purple-600/50' },
};

export function SpinningDie({ sides, finalValue, isActive = true, duration = 1500, label }: SpinningDieProps) {
  const [currentValue, setCurrentValue] = useState(finalValue);
  const [isRolling, setIsRolling] = useState(true);

  useEffect(() => {
    setIsRolling(true);
    setCurrentValue(1);

    const rollSpeed = 50; // milliseconds per number change
    const rolls = Math.floor(duration / rollSpeed);
    let count = 0;

    const interval = setInterval(() => {
      setCurrentValue(Math.floor(Math.random() * sides) + 1);
      count++;

      if (count >= rolls) {
        clearInterval(interval);
        setCurrentValue(finalValue);
        setTimeout(() => setIsRolling(false), 100);
      }
    }, rollSpeed);

    return () => clearInterval(interval);
  }, [finalValue, sides, duration]);

  const colors = DIE_COLORS[sides];
  const isMaxRoll = finalValue === sides && !isRolling;

  return (
    <div className="relative inline-block">
      {/* Glow effect for max rolls */}
      {isMaxRoll && (
        <div className="absolute inset-0 animate-pulse">
          <div className="absolute inset-0 bg-yellow-400/30 rounded-xl blur-xl"></div>
        </div>
      )}

      {/* Die container */}
      <div
        className={`
          relative w-16 h-16 rounded-xl
          flex flex-col items-center justify-center
          transition-all duration-300
          ${isRolling ? 'animate-spin-fast' : 'animate-settle'}
          ${isMaxRoll
            ? 'bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 shadow-yellow-500/50 border-yellow-300'
            : isActive
            ? `bg-gradient-to-br ${colors.gradient} ${colors.shadow} ${colors.border}`
            : 'bg-gradient-to-br from-gray-600 to-gray-800 opacity-60 shadow-gray-700/30 border-gray-500'
          }
          shadow-2xl border-2
        `}
      >
        {/* Number display */}
        <span
          className={`
            font-bold text-white
            transition-all duration-200
            ${isRolling ? 'text-2xl opacity-70 blur-[1px]' : isMaxRoll ? 'text-3xl' : 'text-3xl'}
          `}
        >
          {currentValue}
        </span>

        {/* Die type label */}
        {!isRolling && (
          <span className="text-[10px] text-white/60 font-semibold mt-0.5">
            d{sides}
          </span>
        )}

        {/* Subtle dots in corners to suggest die face */}
        {!isRolling && (
          <>
            <div className="absolute top-1.5 left-1.5 w-1 h-1 bg-white/30 rounded-full"></div>
            <div className="absolute top-1.5 right-1.5 w-1 h-1 bg-white/30 rounded-full"></div>
            <div className="absolute bottom-1.5 left-1.5 w-1 h-1 bg-white/30 rounded-full"></div>
            <div className="absolute bottom-1.5 right-1.5 w-1 h-1 bg-white/30 rounded-full"></div>
          </>
        )}
      </div>

      {/* Active indicator */}
      {!isRolling && isActive && !isMaxRoll && (
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white shadow-lg animate-pulse"></div>
      )}

      {/* Max roll sparkle */}
      {isMaxRoll && (
        <div className="absolute -top-2 -right-2 text-xl animate-bounce">✨</div>
      )}

      {/* Damage type label */}
      {label && !isRolling && (
        <div className="absolute -bottom-5 left-1/2 transform -translate-x-1/2 text-xs text-gray-400 whitespace-nowrap">
          {label}
        </div>
      )}
    </div>
  );
}
