'use client';

import { useState } from 'react';
import type { Attack, Spell, ActiveBuff } from '@/lib/types';
import { RollContextMenu } from './RollContextMenu';

interface UnifiedActionCardProps {
  action: Attack | Spell;
  activeBuffs: ActiveBuff[];
  onExecute: (action: Attack | Spell, rollMode: 'normal' | 'advantage' | 'disadvantage') => void;
  onToggleBuff?: (action: Spell, active: boolean) => void;
  canCast?: boolean;
}

export function UnifiedActionCard({ action, activeBuffs, onExecute, onToggleBuff, canCast = true }: UnifiedActionCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);

  const isSpell = 'level' in action;
  const isAttack = 'to_hit' in action;
  const isBuffSpell = isSpell && (action.name === 'Hex' || action.name === 'Bless');
  const buffActive = activeBuffs.find(b => b.name === action.name);

  const applicableBuffs = activeBuffs.filter(buff =>
    buff.appliesTo.includes(action.id)
  );

  // Get description
  const description = action.description || 'No description available.';

  // Format functions (same as before)
  const getRange = () => {
    if (isSpell) {
      const spell = action as Spell;
      if (spell.range_type === 'self') return 'Self';
      if (spell.range_type === 'touch') return 'Touch';
      if (spell.range_value) return `${spell.range_value} ft`;
      return '—';
    } else {
      const attack = action as Attack;
      if (attack.range_normal && attack.range_long) {
        return `${attack.range_normal}/${attack.range_long} ft`;
      } else if (attack.range_normal) {
        return `${attack.range_normal} ft`;
      }
      return attack.attack_type?.includes('melee') ? '5 ft (Reach)' : '—';
    }
  };

  const getCastingTime = () => {
    if (isSpell) {
      const spell = action as Spell;
      if (spell.casting_time?.includes('1 action')) return '1A';
      if (spell.casting_time?.includes('1 bonus')) return '1BA';
      if (spell.casting_time?.includes('1 reaction')) return '1R';
      return spell.casting_time || '1A';
    }
    return '1A';
  };

  const getHitOrDC = () => {
    if (isSpell) {
      const spell = action as Spell;
      if (spell.save_dc) return `DC ${spell.save_dc}`;
      if (isAttack) return `+${(action as Attack).to_hit}`;
      return '—';
    }
    return `+${(action as Attack).to_hit}`;
  };

  const getDamage = () => {
    if (isSpell) {
      const spell = action as Spell;
      if (spell.damage_dice) return `${spell.damage_dice}`;
      return '—';
    } else {
      const attack = action as Attack;
      return `${attack.damage_dice}+${attack.damage_bonus}`;
    }
  };

  const getNotes = () => {
    const notes: string[] = [];

    if (isSpell) {
      const spell = action as Spell;
      if (spell.components && spell.components.length > 0) {
        const componentStr = spell.components
          .map(c => {
            if (c === 'V') return 'V';
            if (c === 'S') return 'S';
            if (c === 'M') return 'M';
            return c;
          })
          .join('/');
        notes.push(componentStr);
      }

      if (spell.duration) {
        const durationShort = spell.duration
          .replace('Concentration, up to ', 'D: ')
          .replace(' minute', 'm')
          .replace(' hour', 'h')
          .replace('Instantaneous', 'Instant');
        notes.push(durationShort);
      }
    } else {
      const attack = action as Attack;
      if (attack.properties) {
        const props = Object.keys(attack.properties);
        if (props.length > 0) {
          notes.push(props.join(', '));
        }
      }
    }

    return notes.join(' • ');
  };

  const handleRowClick = (e: React.MouseEvent) => {
    if (expanded) return; // Don't execute when expanded

    if (isBuffSpell && onToggleBuff) {
      onToggleBuff(action as Spell, !buffActive);
    } else {
      onExecute(action, 'normal');
    }
  };

  const handleRowContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isBuffSpell || expanded) return; // No context menu for buffs or when expanded

    const rect = e.currentTarget.getBoundingClientRect();
    setContextMenu({
      x: rect.right + 8,
      y: rect.top,
    });
  };

  const handleIconClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setExpanded(!expanded);
  };

  const handleExecuteButton = (mode: 'normal' | 'advantage' | 'disadvantage') => {
    if (isBuffSpell && onToggleBuff) {
      onToggleBuff(action as Spell, !buffActive);
    } else {
      onExecute(action, mode);
    }
    setContextMenu(null);
  };

  return (
    <>
      <div
        className={`
          bg-gray-700/30 rounded border transition-all
          ${expanded ? 'border-cyan-500/50' : 'border-gray-600/50'}
          ${!expanded && !isBuffSpell ? 'hover:border-cyan-500/30 cursor-pointer' : ''}
          ${isBuffSpell && buffActive ? 'border-amber-500/50 bg-amber-500/5' : ''}
          ${!canCast && isSpell ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        {/* Main Row */}
        <div
          className="flex items-center gap-3 p-2 text-sm"
          onClick={handleRowClick}
          onContextMenu={handleRowContextMenu}
        >
          {/* Name Column with Icon */}
          <div className="flex-shrink-0 w-40">
            <div className="flex items-center gap-2">
              {/* Expansion Icon */}
              <button
                onClick={handleIconClick}
                className="text-gray-400 hover:text-cyan-400 transition-colors"
              >
                {expanded ? '▼' : 'ⓘ'}
              </button>

              {isSpell && (action as Spell).concentration && (
                <span className="text-xs text-blue-400 font-semibold">C</span>
              )}

              <div>
                <div className="font-semibold text-white flex items-center gap-2">
                  {action.name}
                  {/* ACTIVE badge for Hex when active */}
                  {isBuffSpell && buffActive && (
                    <span className="px-2 py-0.5 text-xs font-bold bg-amber-500 text-white rounded uppercase">
                      Active
                    </span>
                  )}
                  {/* HEX badge for attacks when Hex is active */}
                  {!isSpell && applicableBuffs.some(b => b.name === 'Hex') && (
                    <span className="px-1.5 py-0.5 text-xs font-bold bg-purple-600 text-white rounded uppercase">
                      Hex
                    </span>
                  )}
                </div>
                <div className="text-xs text-gray-400">
                  {isSpell ? (
                    <>
                      {(action as Spell).level === 0 ? 'Cantrip' : `Level ${(action as Spell).level}`}
                      {' • '}
                      {(action as Spell).school}
                    </>
                  ) : (
                    action.attack_type?.replace('_', ' ')
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Casting Time */}
          <div className="flex-shrink-0 w-16 text-center text-gray-300">
            {getCastingTime()}
          </div>

          {/* Range */}
          <div className="flex-shrink-0 w-24 text-center text-gray-300">
            {getRange()}
          </div>

          {/* Hit/DC */}
          <div className="flex-shrink-0 w-20 text-center">
            <span className={`font-bold ${isSpell && (action as Spell).save_dc ? 'text-purple-400' : 'text-cyan-400'}`}>
              {getHitOrDC()}
            </span>
          </div>

          {/* Damage */}
          <div className="flex-shrink-0 w-28 text-center">
            <span className="font-mono text-red-300">
              {getDamage()}
            </span>
            {(isAttack && (action as Attack).beams > 1) && (
              <span className="text-xs text-purple-300 ml-1">
                x{(action as Attack).beams}
              </span>
            )}
          </div>

          {/* Notes & Status */}
          <div className="flex-1 min-w-0 text-xs text-gray-400 truncate">
            {getNotes()}
            {applicableBuffs.length > 0 && (
              <span className="ml-2 text-amber-400">
                + {applicableBuffs.map(b => b.name).join(', ')}
              </span>
            )}
            {isBuffSpell && (
              <span className={`ml-2 font-semibold ${buffActive ? 'text-amber-400' : 'text-gray-500'}`}>
                {buffActive ? '[ON]' : '[OFF]'}
              </span>
            )}
          </div>
        </div>

        {/* Expanded Details */}
        {expanded && (
          <div className="border-t border-gray-600/50 bg-gray-800/50 p-3">
            {/* Description */}
            <div className="text-sm text-gray-300 mb-3 leading-relaxed">
              {description}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              {isBuffSpell ? (
                <button
                  onClick={() => handleExecuteButton('normal')}
                  disabled={!canCast}
                  className={`
                    px-4 py-2 rounded text-sm font-semibold transition-colors
                    ${buffActive
                      ? 'bg-amber-600 hover:bg-amber-500 text-white'
                      : 'bg-gray-600 hover:bg-gray-500 text-gray-200'}
                    ${!canCast ? 'opacity-50 cursor-not-allowed' : ''}
                  `}
                >
                  Toggle {buffActive ? 'OFF' : 'ON'}
                </button>
              ) : (
                <>
                  <button
                    onClick={() => handleExecuteButton('normal')}
                    disabled={!canCast}
                    className={`
                      px-4 py-2 rounded text-sm font-semibold transition-colors
                      bg-cyan-600 hover:bg-cyan-500 text-white
                      ${!canCast ? 'opacity-50 cursor-not-allowed' : ''}
                    `}
                  >
                    Normal
                  </button>
                  <button
                    onClick={() => handleExecuteButton('advantage')}
                    disabled={!canCast}
                    className={`
                      px-4 py-2 rounded text-sm font-semibold transition-colors
                      bg-green-600 hover:bg-green-500 text-white
                      ${!canCast ? 'opacity-50 cursor-not-allowed' : ''}
                    `}
                  >
                    Advantage
                  </button>
                  <button
                    onClick={() => handleExecuteButton('disadvantage')}
                    disabled={!canCast}
                    className={`
                      px-4 py-2 rounded text-sm font-semibold transition-colors
                      bg-red-600 hover:bg-red-500 text-white
                      ${!canCast ? 'opacity-50 cursor-not-allowed' : ''}
                    `}
                  >
                    Disadvantage
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {contextMenu && (
        <RollContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          onRoll={(mode) => {
            onExecute(action, mode);
            setContextMenu(null);
          }}
          onClose={() => setContextMenu(null)}
        />
      )}
    </>
  );
}
