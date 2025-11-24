'use client';

import { useEffect, useState } from 'react';

interface RollingDieProps {
  finalValue: number;
  duration?: number;
}

export function RollingDie({ finalValue, duration = 600 }: RollingDieProps) {
  const [currentValue, setCurrentValue] = useState(1);
  const [isRolling, setIsRolling] = useState(true);

  useEffect(() => {
    const rollInterval = setInterval(() => {
      setCurrentValue(Math.floor(Math.random() * 20) + 1);
    }, 50);

    const timeout = setTimeout(() => {
      clearInterval(rollInterval);
      setCurrentValue(finalValue);
      setIsRolling(false);
    }, duration);

    return () => {
      clearInterval(rollInterval);
      clearTimeout(timeout);
    };
  }, [finalValue, duration]);

  return (
    <div className="inline-flex items-center justify-center">
      <div
        className={`
          w-12 h-12 bg-gradient-to-br from-purple-600 to-purple-800
          rounded-lg shadow-lg flex items-center justify-center
          font-bold text-white text-xl border-2 border-purple-400
          ${isRolling ? 'animate-spin' : 'animate-bounce-once'}
        `}
        style={{
          animationDuration: isRolling ? '0.3s' : '0.5s',
        }}
      >
        {currentValue}
      </div>
    </div>
  );
}
