'use client';

import { SpinningD20 } from './SpinningD20';

interface DiceRoll {
  d20_1: number;
  d20_2?: number;
  mode: 'normal' | 'advantage' | 'disadvantage';
}

interface DiceRollingAreaProps {
  currentRoll: DiceRoll | null;
  rollName: string | null;
}

export function DiceRollingArea({ currentRoll, rollName }: DiceRollingAreaProps) {
  if (!currentRoll) {
    return (
      <div className="bg-gray-900/50 rounded-lg p-6 border border-gray-700/50 min-h-[140px] flex items-center justify-center">
        <div className="text-center text-gray-500">
          <div className="text-2xl mb-2">🎲</div>
          <div className="text-sm">Click any ability, save, or skill to roll</div>
        </div>
      </div>
    );
  }

  const showTwoDice = currentRoll.mode !== 'normal' && currentRoll.d20_2 !== undefined;

  let activeDie: 1 | 2 = 1;
  if (showTwoDice) {
    if (currentRoll.mode === 'advantage') {
      activeDie = currentRoll.d20_1 >= (currentRoll.d20_2 || 0) ? 1 : 2;
    } else {
      activeDie = currentRoll.d20_1 <= (currentRoll.d20_2 || 0) ? 1 : 2;
    }
  }

  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-lg p-6 border border-purple-500/30 shadow-xl">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-lg font-bold text-white">{rollName}</div>
          <div className="text-sm text-gray-400">
            {currentRoll.mode === 'advantage' && '✨ Rolling with Advantage'}
            {currentRoll.mode === 'disadvantage' && '⚠️ Rolling with Disadvantage'}
            {currentRoll.mode === 'normal' && 'Rolling...'}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center gap-8">
        <SpinningD20
          finalValue={currentRoll.d20_1}
          isActive={activeDie === 1}
          duration={1500}
        />

        {showTwoDice && currentRoll.d20_2 !== undefined && (
          <SpinningD20
            finalValue={currentRoll.d20_2}
            isActive={activeDie === 2}
            duration={1500}
          />
        )}
      </div>
    </div>
  );
}
