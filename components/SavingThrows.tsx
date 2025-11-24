'use client';

import { useState } from 'react';
import type { SavingThrow } from '@/lib/types';
import { RollContextMenu } from './RollContextMenu';

interface SavingThrowsProps {
  savingThrows: SavingThrow[];
  onRoll: (name: string, modifier: number, mode: 'normal' | 'advantage' | 'disadvantage') => void;
}

export function SavingThrows({ savingThrows, onRoll }: SavingThrowsProps) {
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; name: string; modifier: number } | null>(null);

  const handleClick = (save: SavingThrow) => {
    onRoll(`${save.ability} Save`, save.modifier, 'normal');
  };

  const handleContextMenu = (e: React.MouseEvent<HTMLButtonElement>, save: SavingThrow) => {
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    setContextMenu({
      x: rect.right + 8,
      y: rect.top,
      name: `${save.ability} Save`,
      modifier: save.modifier
    });
  };

  const handleRoll = (mode: 'normal' | 'advantage' | 'disadvantage') => {
    if (contextMenu) {
      onRoll(contextMenu.name, contextMenu.modifier, mode);
      setContextMenu(null);
    }
  };

  return (
    <>
      <div className="space-y-1">
        {savingThrows.map((save) => (
          <button
            key={save.id}
            onClick={() => handleClick(save)}
            onContextMenu={(e) => handleContextMenu(e, save)}
            className={`w-full flex items-center justify-between px-3 py-1.5 rounded ${
              save.proficient ? 'bg-purple-600/20 hover:bg-purple-600/30' : 'bg-gray-700/20 hover:bg-gray-700/40'
            } transition-colors cursor-pointer`}
          >
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400">
                {save.ability}
              </span>
            </div>
            <span className="text-sm font-bold text-gray-400 min-w-[2rem] text-right">
              {save.modifier >= 0 ? '+' : ''}{save.modifier}
            </span>
          </button>
        ))}
      </div>

      {contextMenu && (
        <RollContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          onRoll={handleRoll}
          onClose={() => setContextMenu(null)}
        />
      )}
    </>
  );
}
