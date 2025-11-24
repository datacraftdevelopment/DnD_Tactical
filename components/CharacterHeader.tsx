'use client'

import { useState, useEffect } from 'react';
import type { Character, AbilityScores } from '@/lib/types';
import { SpinningD20 } from './SpinningD20';
import { SpinningDie } from './SpinningDie';

import type { DamageRoll } from '@/lib/dice';
import { formatCombinedDamage } from '@/lib/dice';

interface DiceRoll {
  // Core d20 fields (for ability checks and attacks)
  d20_1: number;
  d20_2?: number;
  mode: 'normal' | 'advantage' | 'disadvantage';
  modifier: number;
  total: number;

  // Roll type identification
  rollType: 'ability_check' | 'attack' | 'damage';

  // Attack-specific fields
  attackTotal?: number;        // Attack roll total (hit value)
  criticalHit?: boolean;
  criticalMiss?: boolean;

  // Damage-specific fields
  damageDice?: string;         // e.g., "1d10", "2d6"
  damageRolls?: number[];      // Individual die results [5, 3, 7]
  damageBonus?: number;
  totalDamage?: number;
  damageType?: string;         // e.g., "force", "necrotic"
  allDamageRolls?: DamageRoll[];  // Full damage roll objects for combined display

  // Multi-attack info
  beamNumber?: number;         // e.g., 1 (for "Beam 1/3")
  totalBeams?: number;         // e.g., 3
}

interface CharacterHeaderProps {
  character: Character;
  abilityScores: AbilityScores;
  currentRoll: DiceRoll | null;
  rollName: string | null;
}

export function CharacterHeader({ character, abilityScores, currentRoll, rollName }: CharacterHeaderProps) {
  const [showTotal, setShowTotal] = useState(false);
  const [accumulatedAttack, setAccumulatedAttack] = useState<number | null>(null);
  const [accumulatedDamage, setAccumulatedDamage] = useState<{ total: number; type: string } | null>(null);
  const [attackBreakdown, setAttackBreakdown] = useState<string | null>(null);
  const [damageBreakdown, setDamageBreakdown] = useState<string | null>(null);
  const showTwoDice = currentRoll && currentRoll.mode !== 'normal' && currentRoll.d20_2 !== undefined;

  // Delay showing the total until after dice finish rolling (1500ms)
  useEffect(() => {
    if (currentRoll) {
      setShowTotal(false);
      const timer = setTimeout(() => {
        setShowTotal(true);

        // Accumulate results based on roll type
        if (currentRoll.rollType === 'attack') {
          setAccumulatedAttack(currentRoll.total);
          // Clear damage when starting new attack
          setAccumulatedDamage(null);
          setDamageBreakdown(null);

          // Build attack breakdown
          // Format: 1d20 (15) + 5 = 20 or 1d20 (18,13) [ADV] + 5 = 23
          let breakdown = '1d20';
          if (currentRoll.mode === 'advantage' || currentRoll.mode === 'disadvantage') {
            breakdown += ` (${currentRoll.d20_1},${currentRoll.d20_2})`;
            breakdown += currentRoll.mode === 'advantage' ? ' [ADV]' : ' [DIS]';
          } else {
            breakdown += ` (${currentRoll.d20_1})`;
          }
          const modStr = currentRoll.modifier >= 0 ? `+${currentRoll.modifier}` : `${currentRoll.modifier}`;
          breakdown += ` ${modStr} = ${currentRoll.total}`;
          setAttackBreakdown(breakdown);
        } else if (currentRoll.rollType === 'damage' && currentRoll.totalDamage !== undefined) {
          // Use combined damage format if allDamageRolls is available (for Hex, etc.)
          const combinedDisplay = currentRoll.allDamageRolls
            ? formatCombinedDamage(currentRoll.allDamageRolls)
            : `${currentRoll.totalDamage} ${currentRoll.damageType}`;

          setAccumulatedDamage({
            total: currentRoll.totalDamage,
            type: combinedDisplay  // Store formatted string
          });

          // Build damage breakdown
          // Format: 1d10 [4] +3 = 7 force (or combined format)
          const rolls = currentRoll.damageRolls?.join(',') || '';
          const bonusStr = currentRoll.damageBonus && currentRoll.damageBonus > 0
            ? ` +${currentRoll.damageBonus}`
            : '';
          const breakdown = currentRoll.allDamageRolls
            ? formatCombinedDamage(currentRoll.allDamageRolls)
            : `${currentRoll.damageDice} [${rolls}]${bonusStr} = ${currentRoll.totalDamage} ${currentRoll.damageType}`;
          setDamageBreakdown(breakdown);
        }
      }, 1500);
      return () => clearTimeout(timer);
    } else {
      setShowTotal(false);
    }
  }, [currentRoll]);

  let activeDie: 1 | 2 = 1;
  if (currentRoll && showTwoDice) {
    if (currentRoll.mode === 'advantage') {
      activeDie = currentRoll.d20_1 >= (currentRoll.d20_2 || 0) ? 1 : 2;
    } else {
      activeDie = currentRoll.d20_1 <= (currentRoll.d20_2 || 0) ? 1 : 2;
    }
  }

  return (
    <div className="bg-gradient-to-r from-purple-900/40 to-pink-900/40 border-2 border-purple-500/50 rounded-lg p-4">
      <div className="grid grid-cols-2 gap-4">
        {/* Left Half: Character Info */}
        <div className="flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
              {character.name}
            </h1>
            <div className="text-sm text-gray-300 mt-1">
              {character.class} {character.level}
              {character.subclass && (
                <span className="text-purple-400"> ({character.subclass})</span>
              )}
              {' • '}
              <span className="text-gray-400">{character.race}</span>
            </div>
          </div>

          {/* Proficiency & Initiative */}
          <div className="flex items-center gap-3 mt-3">
            {/* Proficiency Bonus */}
            <div className="bg-gray-800/70 rounded-lg px-3 py-2 border border-cyan-500/30">
              <div className="text-xs text-gray-400">Proficiency</div>
              <div className="text-2xl font-bold text-cyan-400">
                +{character.proficiency_bonus}
              </div>
            </div>

            {/* Initiative (DEX modifier) */}
            <div className="bg-gray-800/70 rounded-lg px-3 py-2 border border-green-500/30">
              <div className="text-xs text-gray-400">Initiative</div>
              <div className="text-2xl font-bold text-green-400">
                {abilityScores.dex_modifier >= 0 ? '+' : ''}
                {abilityScores.dex_modifier}
              </div>
            </div>
          </div>
        </div>

        {/* Right Half: Compact Dice Roller */}
        <div className="flex items-center justify-center">
          {!currentRoll ? (
            <div className="text-center text-gray-500">
              <div className="text-2xl mb-1">🎲</div>
              <div className="text-xs">Roll to see results</div>
            </div>
          ) : currentRoll.rollType === 'damage' ? (
            // Damage Roll Display
            <div className="flex flex-col items-center">
              <div className="flex items-baseline gap-2 mb-1">
                <div className="text-sm font-bold text-white">
                  {rollName}
                  {currentRoll.beamNumber && currentRoll.totalBeams && (
                    <span className="text-gray-400 ml-1">
                      (Beam {currentRoll.beamNumber}/{currentRoll.totalBeams})
                    </span>
                  )}
                </div>
                {/* Show both attack and damage results */}
                {(accumulatedAttack !== null || (showTotal && currentRoll.totalDamage !== undefined)) && (
                  <div className="text-2xl font-bold">
                    {accumulatedAttack !== null && (
                      <span className="text-cyan-400">{accumulatedAttack}</span>
                    )}
                    {accumulatedAttack !== null && accumulatedDamage !== null && (
                      <span className="text-gray-500 mx-1">|</span>
                    )}
                    {accumulatedDamage !== null && (
                      <span className="text-red-400">{accumulatedDamage.type}</span>
                    )}
                    {showTotal && currentRoll.totalDamage !== undefined && accumulatedDamage === null && (
                      <span className="text-red-400">
                        {currentRoll.allDamageRolls
                          ? formatCombinedDamage(currentRoll.allDamageRolls)
                          : `${currentRoll.totalDamage} ${currentRoll.damageType}`}
                      </span>
                    )}
                  </div>
                )}
              </div>
              {/* Breakdown display */}
              {showTotal && (attackBreakdown || damageBreakdown) && (
                <div className="text-xs text-gray-400 mb-2 font-mono">
                  {attackBreakdown && <span className="text-cyan-300">{attackBreakdown}</span>}
                  {attackBreakdown && damageBreakdown && <span className="text-gray-500 mx-2">||</span>}
                  {damageBreakdown && <span className="text-red-300">{damageBreakdown}</span>}
                </div>
              )}
              <div className="flex items-center justify-center gap-3">
                {currentRoll.allDamageRolls?.map((damageRoll, rollIdx) => {
                  // Extract die size from each damage roll's dice notation
                  const diceMatch = damageRoll.dice.match(/\d+d(\d+)/);
                  const sides = diceMatch ? parseInt(diceMatch[1], 10) : 10;

                  // Render each individual die from this damage roll
                  return damageRoll.rolls.map((dieValue, dieIdx) => {
                    const key = `${rollIdx}-${dieIdx}`;
                    return (
                      <SpinningDie
                        key={key}
                        sides={sides as 4 | 6 | 8 | 10 | 12 | 20}
                        finalValue={dieValue}
                        duration={1500}
                        label={dieIdx === 0 ? damageRoll.type : undefined}
                      />
                    );
                  });
                })}
              </div>
            </div>
          ) : (
            // Attack or Ability Check Display (d20)
            <div className="flex flex-col items-center">
              <div className="flex items-baseline gap-2 mb-1">
                <div className="text-sm font-bold text-white">
                  {rollName}
                  {currentRoll.beamNumber && currentRoll.totalBeams && (
                    <span className="text-gray-400 ml-1">
                      (Beam {currentRoll.beamNumber}/{currentRoll.totalBeams})
                    </span>
                  )}
                </div>
                {showTotal && (
                  <div className="text-2xl font-bold text-purple-400">
                    {currentRoll.total}
                  </div>
                )}
              </div>
              {/* Breakdown display for attack/ability check */}
              {showTotal && attackBreakdown && currentRoll.rollType === 'attack' && (
                <div className="text-xs text-gray-400 mb-2 font-mono">
                  <span className="text-cyan-300">{attackBreakdown}</span>
                </div>
              )}
              <div className="text-xs text-gray-400 mb-2">
                {currentRoll.mode === 'advantage' && '✨ Advantage'}
                {currentRoll.mode === 'disadvantage' && '⚠️ Disadvantage'}
                {currentRoll.mode === 'normal' && (currentRoll.rollType === 'attack' ? 'Attack Roll' : 'Rolling...')}
              </div>
              <div className="flex items-center justify-center gap-4">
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
          )}
        </div>
      </div>
    </div>
  );
}
