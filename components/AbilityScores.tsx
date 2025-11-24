'use client';

import { useState } from 'react';
import type { AbilityScores } from '@/lib/types';
import { RollContextMenu } from './RollContextMenu';

interface AbilityScoresProps {
  abilityScores: AbilityScores;
  onRoll: (name: string, modifier: number, mode: 'normal' | 'advantage' | 'disadvantage') => void;
}

export function AbilityScores({ abilityScores, onRoll }: AbilityScoresProps) {
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; name: string; modifier: number } | null>(null);

  const abilities = [
    { name: 'STR', score: abilityScores.strength, modifier: abilityScores.str_modifier },
    { name: 'DEX', score: abilityScores.dexterity, modifier: abilityScores.dex_modifier },
    { name: 'CON', score: abilityScores.constitution, modifier: abilityScores.con_modifier },
    { name: 'INT', score: abilityScores.intelligence, modifier: abilityScores.int_modifier },
    { name: 'WIS', score: abilityScores.wisdom, modifier: abilityScores.wis_modifier },
    { name: 'CHA', score: abilityScores.charisma, modifier: abilityScores.cha_modifier },
  ];

  const handleClick = (ability: typeof abilities[0]) => {
    onRoll(ability.name, ability.modifier, 'normal');
  };

  const handleContextMenu = (e: React.MouseEvent<HTMLButtonElement>, ability: typeof abilities[0]) => {
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    setContextMenu({
      x: rect.right + 8,
      y: rect.top,
      name: ability.name,
      modifier: ability.modifier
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
        {abilities.map((ability) => (
          <button
            key={ability.name}
            onClick={() => handleClick(ability)}
            onContextMenu={(e) => handleContextMenu(e, ability)}
            className="w-full flex items-center justify-between px-3 py-1.5 rounded bg-gray-700/20 hover:bg-gray-700/40 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400 font-semibold min-w-[2rem]">
                {ability.name}
              </span>
              <span className="text-xs text-gray-500">
                ({ability.score})
              </span>
            </div>
            <span className="text-sm font-bold text-gray-400 min-w-[2rem] text-right">
              {ability.modifier >= 0 ? '+' : ''}{ability.modifier}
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
