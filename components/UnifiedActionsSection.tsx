'use client';

import { useState } from 'react';
import type { Attack, Spell, ActiveBuff, Resource } from '@/lib/types';
import type { AttackRoll, DamageRoll } from '@/lib/dice';
import { rollAttack, rollDamage } from '@/lib/dice';
import { ActionEconomyTracker } from './ActionEconomyTracker';
import { UnifiedActionCard } from './UnifiedActionCard';

interface DiceRoll {
  d20_1: number;
  d20_2?: number;
  mode: 'normal' | 'advantage' | 'disadvantage';
  modifier: number;
  total: number;
  rollType: 'ability_check' | 'attack' | 'damage';
  attackTotal?: number;
  criticalHit?: boolean;
  criticalMiss?: boolean;
  damageDice?: string;
  damageRolls?: number[];
  damageBonus?: number;
  totalDamage?: number;
  damageType?: string;
  allDamageRolls?: DamageRoll[];
  beamNumber?: number;
  totalBeams?: number;
}

interface UnifiedActionsSectionProps {
  attacks: Attack[];
  spells: Spell[];
  resources: Resource[];
  activeBuffs: ActiveBuff[];
  usedActions: {
    action: boolean;
    bonus_action: boolean;
    reaction: boolean;
    movement: boolean;
  };
  onActionUsed: (actionType: string) => void;
  onResetTurn: () => void;
  onToggleBuff: (spell: Spell, active: boolean) => void;
  onAttackExecuted: (action: Attack | Spell, hitRoll: AttackRoll, damageRolls: DamageRoll[], totalDamage: number) => void;
  onConsumeSpellSlot: (level: number) => Promise<void>;
  onRollUpdate?: (roll: DiceRoll | null, name: string | null) => void;
}

export function UnifiedActionsSection({
  attacks,
  spells,
  resources,
  activeBuffs,
  usedActions,
  onActionUsed,
  onResetTurn,
  onToggleBuff,
  onAttackExecuted,
  onConsumeSpellSlot,
  onRollUpdate,
}: UnifiedActionsSectionProps) {

  const handleExecuteAction = async (
    action: Attack | Spell,
    rollMode: 'normal' | 'advantage' | 'disadvantage'
  ) => {
    const isSpell = 'level' in action;

    // Mark action type as used
    if (action.action_type) {
      onActionUsed(action.action_type);
    }

    // Consume spell slot if needed
    if (isSpell && (action as Spell).level > 0 && (action as Spell).uses_spell_slot) {
      await onConsumeSpellSlot((action as Spell).level);
    }

    // Collect applicable buffs
    const applicableBuffs = activeBuffs.filter(buff =>
      buff.appliesTo.includes(action.id)
    );

    // Calculate modified to_hit
    let toHit = 0;
    if ('to_hit' in action) {
      toHit = action.to_hit;
    }

    applicableBuffs.forEach(buff => {
      if (buff.to_hit_bonus) toHit += buff.to_hit_bonus;
    });

    // Get multi-attack info
    const beams = ('beams' in action) ? action.beams : 1;
    const damageDice = ('damage_dice' in action) ? action.damage_dice : '';
    const damageBonus = ('damage_bonus' in action) ? action.damage_bonus : 0;
    const damageType = ('damage_type' in action) ? action.damage_type : 'force';

    // Execute each beam sequentially with dice animations
    const allHitRolls: AttackRoll[] = [];
    const allDamageRolls: DamageRoll[] = [];

    for (let beamIdx = 0; beamIdx < beams; beamIdx++) {
      // === STEP 1: Roll and show attack ===
      const hitRoll = rollAttack(
        toHit,
        rollMode === 'advantage',
        rollMode === 'disadvantage'
      );
      allHitRolls.push(hitRoll);

      // Show attack roll in dice roller
      if (onRollUpdate) {
        const attackRoll: DiceRoll = {
          d20_1: hitRoll.d20,
          d20_2: hitRoll.d20_second,
          mode: rollMode,
          modifier: hitRoll.modifier,
          total: hitRoll.total,
          rollType: 'attack',
          attackTotal: hitRoll.total,
          criticalHit: hitRoll.criticalHit,
          criticalMiss: hitRoll.criticalMiss,
          beamNumber: beams > 1 ? beamIdx + 1 : undefined,
          totalBeams: beams > 1 ? beams : undefined,
        };
        onRollUpdate(attackRoll, action.name);
      }

      // Wait for attack animation (1500ms) + time to read results (1500ms)
      await new Promise(resolve => setTimeout(resolve, 3000));

      // === STEP 2: Roll and show damage (unless crit miss) ===
      if (!hitRoll.criticalMiss && damageDice) {
        // Roll base damage
        const baseDamage = rollDamage(
          damageDice,
          damageBonus,
          damageType,
          hitRoll.criticalHit
        );
        const beamDamageRolls: DamageRoll[] = [baseDamage];

        // Add buff damage for this beam
        applicableBuffs.forEach(buff => {
          if (buff.damage_bonus && buff.damage_type) {
            const buffDamage = rollDamage(
              buff.damage_bonus,
              0,
              buff.damage_type,
              hitRoll.criticalHit
            );
            beamDamageRolls.push(buffDamage);
          }
        });

        allDamageRolls.push(...beamDamageRolls);

        // Calculate total damage for this beam
        const beamTotalDamage = beamDamageRolls.reduce((sum, roll) => sum + roll.total, 0);

        // Show damage roll in dice roller
        if (onRollUpdate) {
          // Get all individual die rolls for display
          const allRolls: number[] = [];
          beamDamageRolls.forEach(roll => {
            allRolls.push(...roll.rolls);
          });

          const damageRoll: DiceRoll = {
            d20_1: 0, // Not used for damage
            mode: 'normal',
            modifier: 0,
            total: 0,
            rollType: 'damage',
            damageDice: damageDice,
            damageRolls: allRolls,
            damageBonus: damageBonus,
            totalDamage: beamTotalDamage,
            damageType: damageType,
            allDamageRolls: beamDamageRolls,  // Pass full damage roll objects
            beamNumber: beams > 1 ? beamIdx + 1 : undefined,
            totalBeams: beams > 1 ? beams : undefined,
          };
          onRollUpdate(damageRoll, action.name);
        }

        // Wait for damage animation (1500ms) - results stay up
        await new Promise(resolve => setTimeout(resolve, 1500));
      }
    }

    // DON'T clear dice roller - let results stay visible until next action
    // The next roll will replace the current display

    // === STEP 3: Log to combat log ===
    // Calculate total damage across all beams
    const totalDamage = allDamageRolls.reduce((sum, roll) => sum + roll.total, 0);

    // Use the first hit roll for logging (or average/combined logic)
    const attackForLog: Attack = {
      ...(action as any),
      to_hit: toHit,
      damage_dice: damageDice,
      damage_bonus: damageBonus,
      damage_type: damageType,
    };

    onAttackExecuted(attackForLog, allHitRolls[0], allDamageRolls, totalDamage);
  };

  const handleToggleAction = (actionType: keyof typeof usedActions) => {
    onActionUsed(actionType);
  };

  // Group all actions by type
  const allActions = [
    ...attacks.map(a => ({ ...a, isSpell: false })),
    ...spells.map(s => ({ ...s, isSpell: true })),
  ];

  const standardActions = allActions.filter(a => a.action_type === 'action');
  const bonusActions = allActions.filter(a => a.action_type === 'bonus_action');
  const reactions = allActions.filter(a => a.action_type === 'reaction');

  // Within standard actions, separate spells from weapons
  const standardSpells = standardActions.filter(a => a.isSpell);
  const standardWeapons = standardActions.filter(a => !a.isSpell);

  // Check available spell slots
  const getAvailableSlots = (level: number): boolean => {
    const slot = resources.find(r => r.resource_type === 'spell_slot' && r.level === level);
    return slot ? slot.current > 0 : false;
  };

  return (
    <div className="space-y-4">
      {/* Action Economy Tracker */}
      <ActionEconomyTracker
        usedActions={usedActions}
        onToggle={handleToggleAction}
        onReset={onResetTurn}
      />

      {/* Standard Actions - Spells First */}
      {standardActions.length > 0 && (
        <div className="bg-gray-800 rounded-lg p-4 border border-cyan-500/30">
          <h3 className="text-sm font-bold text-cyan-400 mb-3 uppercase tracking-wide">Standard Actions</h3>
          <div className="space-y-2">
            {standardSpells.map(action => (
              <UnifiedActionCard
                key={action.id}
                action={action as Spell}
                activeBuffs={activeBuffs}
                onExecute={handleExecuteAction}
                onToggleBuff={onToggleBuff}
                canCast={(action as Spell).level === 0 || getAvailableSlots((action as Spell).level)}
              />
            ))}
            {standardWeapons.map(action => (
              <UnifiedActionCard
                key={action.id}
                action={action as Attack}
                activeBuffs={activeBuffs}
                onExecute={handleExecuteAction}
              />
            ))}
          </div>
        </div>
      )}

      {/* Bonus Actions */}
      {bonusActions.length > 0 && (
        <div className="bg-gray-800 rounded-lg p-4 border border-amber-500/30">
          <h3 className="text-sm font-bold text-amber-400 mb-3 uppercase tracking-wide">Bonus Actions</h3>
          <div className="space-y-2">
            {bonusActions.map(action => (
              <UnifiedActionCard
                key={action.id}
                action={action.isSpell ? (action as Spell) : (action as Attack)}
                activeBuffs={activeBuffs}
                onExecute={handleExecuteAction}
                onToggleBuff={action.isSpell ? onToggleBuff : undefined}
                canCast={action.isSpell ? ((action as Spell).level === 0 || getAvailableSlots((action as Spell).level)) : true}
              />
            ))}
          </div>
        </div>
      )}

      {/* Reactions */}
      {reactions.length > 0 && (
        <div className="bg-gray-800 rounded-lg p-4 border border-purple-500/30">
          <h3 className="text-sm font-bold text-purple-400 mb-3 uppercase tracking-wide">Reactions</h3>
          <div className="space-y-2">
            {reactions.map(action => (
              <UnifiedActionCard
                key={action.id}
                action={action.isSpell ? (action as Spell) : (action as Attack)}
                activeBuffs={activeBuffs}
                onExecute={handleExecuteAction}
                onToggleBuff={action.isSpell ? onToggleBuff : undefined}
                canCast={action.isSpell ? ((action as Spell).level === 0 || getAvailableSlots((action as Spell).level)) : true}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
