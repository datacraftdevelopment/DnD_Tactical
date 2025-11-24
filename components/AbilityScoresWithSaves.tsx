'use client';

import { useState } from 'react';
import type { AbilityScores, SavingThrow } from '@/lib/types';
import { RollContextMenu } from './RollContextMenu';

interface AbilityScoresWithSavesProps {
  abilityScores: AbilityScores;
  savingThrows: SavingThrow[];
  onRoll: (name: string, modifier: number, mode: 'normal' | 'advantage' | 'disadvantage') => void;
}

export function AbilityScoresWithSaves({ abilityScores, savingThrows, onRoll }: AbilityScoresWithSavesProps) {
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; name: string; modifier: number } | null>(null);

  const abilities = [
    { name: 'STR', score: abilityScores.strength, modifier: abilityScores.str_modifier },
    { name: 'DEX', score: abilityScores.dexterity, modifier: abilityScores.dex_modifier },
    { name: 'CON', score: abilityScores.constitution, modifier: abilityScores.con_modifier },
    { name: 'INT', score: abilityScores.intelligence, modifier: abilityScores.int_modifier },
    { name: 'WIS', score: abilityScores.wisdom, modifier: abilityScores.wis_modifier },
    { name: 'CHA', score: abilityScores.charisma, modifier: abilityScores.cha_modifier },
  ];

  const handleCheckClick = (ability: typeof abilities[0]) => {
    onRoll(ability.name, ability.modifier, 'normal');
  };

  const handleCheckContextMenu = (e: React.MouseEvent<HTMLButtonElement>, ability: typeof abilities[0]) => {
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    setContextMenu({
      x: rect.right + 8,
      y: rect.top,
      name: ability.name,
      modifier: ability.modifier
    });
  };

  const handleSaveClick = (save: SavingThrow) => {
    onRoll(`${save.ability} Save`, save.modifier, 'normal');
  };

  const handleSaveContextMenu = (e: React.MouseEvent<HTMLButtonElement>, save: SavingThrow) => {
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
        {abilities.map((ability) => {
          const save = savingThrows.find(s => s.ability === ability.name);
          return (
            <div
              key={ability.name}
              className="flex items-center justify-between px-3 py-1.5 rounded bg-gray-700/20"
            >
              {/* Ability Name and Score */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400 font-semibold min-w-[2rem]">
                  {ability.name}
                </span>
                <span className="text-xs text-gray-500">
                  {ability.score}
                </span>
              </div>

              {/* Ability Check Modifier (centered) */}
              <button
                onClick={() => handleCheckClick(ability)}
                onContextMenu={(e) => handleCheckContextMenu(e, ability)}
                className="px-2 py-0.5 rounded bg-gray-600/40 hover:bg-gray-600/60 transition-colors cursor-pointer"
              >
                <span className="text-sm font-bold text-gray-300">
                  {ability.modifier >= 0 ? '+' : ''}{ability.modifier}
                </span>
              </button>

              {/* Saving Throw (right-aligned) */}
              {save && (
                <button
                  onClick={() => handleSaveClick(save)}
                  onContextMenu={(e) => handleSaveContextMenu(e, save)}
                  className={`flex items-center gap-1 px-2 py-0.5 rounded transition-colors cursor-pointer ${
                    save.proficient
                      ? 'bg-purple-600/30 hover:bg-purple-600/50'
                      : 'bg-gray-600/40 hover:bg-gray-600/60'
                  }`}
                >
                  <span className="text-xs">🛡️</span>
                  <span className={`text-sm font-bold ${
                    save.proficient ? 'text-purple-300' : 'text-gray-300'
                  }`}>
                    {save.modifier >= 0 ? '+' : ''}{save.modifier}
                  </span>
                </button>
              )}
            </div>
          );
        })}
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
