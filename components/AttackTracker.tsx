'use client';

import { useState } from 'react';
import type { Attack } from '@/lib/types';
import { rollAttack, rollDamage, formatAttackRoll, formatDamageRoll } from '@/lib/dice';
import type { AttackRoll, DamageRoll } from '@/lib/dice';

interface AttackTrackerProps {
  attacks: Attack[];
  onAttackExecuted: (attack: Attack, hitRoll: AttackRoll, damageRolls: DamageRoll[]) => void;
}

export function AttackTracker({ attacks, onAttackExecuted }: AttackTrackerProps) {
  const [advantage, setAdvantage] = useState(false);
  const [disadvantage, setDisadvantage] = useState(false);

  const executeAttack = (attack: Attack) => {
    // Roll to hit
    const hitRoll = rollAttack(attack.to_hit, advantage, disadvantage);

    // Roll damage (if it's a critical hit, double the dice)
    const damageRolls: DamageRoll[] = [];

    // Roll for each beam/attack
    for (let i = 0; i < attack.beams; i++) {
      const damageRoll = rollDamage(
        attack.damage_dice,
        attack.damage_bonus,
        attack.damage_type,
        hitRoll.criticalHit
      );
      damageRolls.push(damageRoll);
    }

    // Report to parent for combat log
    onAttackExecuted(attack, hitRoll, damageRolls);
  };

  // Group attacks by action type
  const actionGroups = {
    action: attacks.filter(a => a.action_type === 'action'),
    bonus_action: attacks.filter(a => a.action_type === 'bonus_action'),
    reaction: attacks.filter(a => a.action_type === 'reaction'),
  };

  return (
    <div className="space-y-6">
      {/* Advantage/Disadvantage Toggles */}
      <div className="flex gap-3 mb-4">
        <button
          onClick={() => {
            setAdvantage(!advantage);
            if (!advantage) setDisadvantage(false);
          }}
          className={`flex-1 px-4 py-2 rounded-lg border-2 transition-all ${
            advantage
              ? 'bg-green-600 border-green-500 text-white'
              : 'bg-gray-700/50 border-gray-600 text-gray-400 hover:border-green-500/50'
          }`}
        >
          <div className="text-xs font-bold">ADVANTAGE</div>
          <div className="text-xs">Roll 2d20, take higher</div>
        </button>
        <button
          onClick={() => {
            setDisadvantage(!disadvantage);
            if (!disadvantage) setAdvantage(false);
          }}
          className={`flex-1 px-4 py-2 rounded-lg border-2 transition-all ${
            disadvantage
              ? 'bg-red-600 border-red-500 text-white'
              : 'bg-gray-700/50 border-gray-600 text-gray-400 hover:border-red-500/50'
          }`}
        >
          <div className="text-xs font-bold">DISADVANTAGE</div>
          <div className="text-xs">Roll 2d20, take lower</div>
        </button>
      </div>

      {/* Actions */}
      {actionGroups.action.length > 0 && (
        <div>
          <h4 className="text-sm font-bold text-pink-400 mb-3 flex items-center gap-2">
            <span className="w-2 h-2 bg-pink-400 rounded-full"></span>
            ACTION
          </h4>
          <AttackTable attacks={actionGroups.action} executeAttack={executeAttack} advantage={advantage} disadvantage={disadvantage} />
        </div>
      )}

      {/* Bonus Actions */}
      {actionGroups.bonus_action.length > 0 && (
        <div>
          <h4 className="text-sm font-bold text-cyan-400 mb-3 flex items-center gap-2">
            <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
            BONUS ACTION
          </h4>
          <AttackTable attacks={actionGroups.bonus_action} executeAttack={executeAttack} advantage={advantage} disadvantage={disadvantage} />
        </div>
      )}

      {/* Reactions */}
      {actionGroups.reaction.length > 0 && (
        <div>
          <h4 className="text-sm font-bold text-amber-400 mb-3 flex items-center gap-2">
            <span className="w-2 h-2 bg-amber-400 rounded-full"></span>
            REACTION
          </h4>
          <AttackTable attacks={actionGroups.reaction} executeAttack={executeAttack} advantage={advantage} disadvantage={disadvantage} />
        </div>
      )}
    </div>
  );
}

// Attack Table Component (DnDRoll style)
function AttackTable({
  attacks,
  executeAttack,
  advantage,
  disadvantage,
}: {
  attacks: Attack[];
  executeAttack: (attack: Attack) => void;
  advantage: boolean;
  disadvantage: boolean;
}) {
  return (
    <div className="bg-gray-800/50 rounded-lg border border-pink-500/30 overflow-hidden">
      <table className="w-full">
        <thead className="bg-pink-900/30">
          <tr className="text-xs text-gray-400">
            <th className="px-4 py-2 text-left">ACTION</th>
            <th className="px-4 py-2 text-center">TO HIT</th>
            <th className="px-4 py-2 text-center">DAMAGE</th>
            <th className="px-4 py-2 text-center">TYPE</th>
            <th className="px-4 py-2 text-center">RANGE</th>
            <th className="px-4 py-2 text-center"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-700">
          {attacks.map((attack) => (
            <tr key={attack.id} className="hover:bg-gray-700/30 transition-colors">
              <td className="px-4 py-3">
                <div className="font-semibold text-white">{attack.name}</div>
                <div className="text-xs text-gray-400">
                  {attack.attack_type.replace('_', ' ')}
                  {attack.beams > 1 && ` • ${attack.beams} beams`}
                </div>
              </td>
              <td className="px-4 py-3 text-center">
                <span className="text-green-400 font-bold text-lg">
                  +{attack.to_hit}
                </span>
              </td>
              <td className="px-4 py-3 text-center">
                <div className="text-white font-semibold">
                  {attack.damage_dice}
                  {attack.damage_bonus > 0 && `+${attack.damage_bonus}`}
                </div>
                {attack.beams > 1 && (
                  <div className="text-xs text-gray-400">
                    per beam
                  </div>
                )}
              </td>
              <td className="px-4 py-3 text-center">
                <span className="text-xs text-gray-300 capitalize">
                  {attack.damage_type}
                </span>
              </td>
              <td className="px-4 py-3 text-center">
                <span className="text-xs text-gray-400">
                  {attack.range_normal}ft
                  {attack.range_long && ` / ${attack.range_long}ft`}
                </span>
              </td>
              <td className="px-4 py-3 text-center">
                <button
                  onClick={() => executeAttack(attack)}
                  className="px-4 py-2 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 rounded-lg font-bold text-sm transition-all hover:scale-105 shadow-lg"
                >
                  <span className="flex items-center gap-2">
                    {advantage && <span className="text-green-300">⬆</span>}
                    {disadvantage && <span className="text-red-300">⬇</span>}
                    ROLL
                  </span>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
