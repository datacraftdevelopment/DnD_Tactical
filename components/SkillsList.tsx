'use client';

import { useState } from 'react';
import type { Skill } from '@/lib/types';
import { RollContextMenu } from './RollContextMenu';

interface SkillsListProps {
  skills: Skill[];
  onRoll: (name: string, modifier: number, mode: 'normal' | 'advantage' | 'disadvantage') => void;
}

export function SkillsList({ skills, onRoll }: SkillsListProps) {
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; name: string; modifier: number } | null>(null);

  const handleClick = (skill: Skill) => {
    onRoll(skill.name, skill.modifier, 'normal');
  };

  const handleContextMenu = (e: React.MouseEvent<HTMLButtonElement>, skill: Skill) => {
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    setContextMenu({
      x: rect.right + 8,
      y: rect.top,
      name: skill.name,
      modifier: skill.modifier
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
        {skills.map((skill) => (
          <button
            key={skill.id}
            onClick={() => handleClick(skill)}
            onContextMenu={(e) => handleContextMenu(e, skill)}
            className={`w-full flex items-center justify-between px-3 py-1.5 rounded ${
              skill.proficient ? 'bg-purple-600/20 hover:bg-purple-600/30' : 'bg-gray-700/20 hover:bg-gray-700/40'
            } transition-colors cursor-pointer`}
          >
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400">
                {skill.name}
              </span>
              {skill.expertise && (
                <span className="text-xs bg-purple-600 text-white px-1.5 py-0.5 rounded">
                  EXP
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500">
                {skill.ability}
              </span>
              <span className="text-sm font-bold text-gray-400 min-w-[2rem] text-right">
                {skill.modifier >= 0 ? '+' : ''}{skill.modifier}
              </span>
            </div>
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
