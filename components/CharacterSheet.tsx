'use client';

import { useState } from 'react';
import { AbilityScoresWithSaves } from './AbilityScoresWithSaves';
import { SkillsList } from './SkillsList';
import { UnifiedActionsSection } from './UnifiedActionsSection';
import { CombatLog, type EventLogEntry, type AbilityCheckEntry, type AttackEntry, type HealthChangeEntry, type ResourceConsumptionEntry } from './CombatLog';
import HealthCard from './HealthCard';
import type { Character, AbilityScores as AbilityScoresType, Skill, SavingThrow, Attack, Spell, Resource, ActiveBuff } from '@/lib/types';
import type { AttackRoll, DamageRoll } from '@/lib/dice';
import { rollDie } from '@/lib/dice';
import { supabase } from '@/lib/supabase';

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

interface CharacterSheetProps {
  character: Character;
  abilityScores: AbilityScoresType;
  skills: Skill[];
  savingThrows: SavingThrow[];
  attacks: Attack[];
  spells: Spell[];
  resources: Resource[];
  onRollUpdate?: (roll: DiceRoll | null, name: string | null) => void;
}

export function CharacterSheet({
  character: initialCharacter,
  abilityScores,
  skills,
  savingThrows,
  attacks,
  spells,
  resources: initialResources,
  onRollUpdate,
}: CharacterSheetProps) {
  const [character, setCharacter] = useState(initialCharacter);
  const [resources, setResources] = useState(initialResources);
  const [eventLog, setEventLog] = useState<EventLogEntry[]>([]);
  const [selectedResource, setSelectedResource] = useState<Resource | null>(null);
  const [activeBuffs, setActiveBuffs] = useState<ActiveBuff[]>([]);
  const [usedActions, setUsedActions] = useState({
    action: false,
    bonus_action: false,
    reaction: false,
    movement: false,
    opportunity: false,
  });

  const handleAbilityCheck = (name: string, modifier: number, mode: 'normal' | 'advantage' | 'disadvantage') => {
    const d20_1 = rollDie(20);
    const d20_2 = mode !== 'normal' ? rollDie(20) : undefined;

    let effectiveRoll = d20_1;
    if (mode === 'advantage' && d20_2 !== undefined) {
      effectiveRoll = Math.max(d20_1, d20_2);
    } else if (mode === 'disadvantage' && d20_2 !== undefined) {
      effectiveRoll = Math.min(d20_1, d20_2);
    }

    const total = effectiveRoll + modifier;

    // Show the dice rolling in header with total
    const diceRoll = { d20_1, d20_2, mode, modifier, total, rollType: 'ability_check' as const };
    onRollUpdate?.(diceRoll, name);

    const entry: AbilityCheckEntry = {
      type: 'ability_check',
      id: `${Date.now()}-${Math.random()}`,
      timestamp: new Date(),
      name,
      d20_1,
      d20_2,
      modifier,
      total,
      mode,
    };

    // Add to event log after a delay
    setTimeout(() => {
      setEventLog([entry, ...eventLog]);
    }, 1500);
  };


  const handleClearLog = () => {
    setEventLog([]);
  };

  const handleCharacterUpdate = (updates: Partial<Character>) => {
    setCharacter((prev) => ({ ...prev, ...updates }));
  };

  const handleHealthChange = (changeType: 'damage' | 'heal' | 'temp_hp' | 'reset', amount: number, newCurrent: number, newTemp?: number) => {
    const entry: HealthChangeEntry = {
      type: 'health_change',
      id: `${Date.now()}-${Math.random()}`,
      timestamp: new Date(),
      changeType,
      amount,
      newCurrent,
      newTemp,
    };

    setEventLog([entry, ...eventLog]);
  };

  const handleResourceToggle = async (resourceId: string, checked: boolean) => {
    const resource = resources.find((r) => r.id === resourceId);
    if (!resource) return;

    // If checking (consuming), decrement current. If unchecking (restoring), increment current
    const newCurrent = checked ? resource.current - 1 : resource.current + 1;

    // Don't go below 0 or above max
    if (newCurrent < 0 || newCurrent > resource.max) return;

    const { error } = await supabase
      .from('resources')
      .update({ current: newCurrent })
      .eq('id', resourceId);

    if (!error) {
      setResources((prev) =>
        prev.map((r) =>
          r.id === resourceId ? { ...r, current: newCurrent } : r
        )
      );
    }
  };

  const handleActionUsed = (actionType: string) => {
    setUsedActions((prev) => ({ ...prev, [actionType]: true }));
  };

  const handleResetTurn = () => {
    setUsedActions({ action: false, bonus_action: false, reaction: false, movement: false, opportunity: false });
  };

  const handleToggleBuff = async (spell: Spell, active: boolean) => {
    if (active) {
      // Activate buff - create buff from spell
      if (spell.name === 'Hex') {
        // Find the spell slot resource
        const slot = resources.find(r => r.resource_type === 'spell_slot' && r.level === spell.level);

        // Consume spell slot
        await handleConsumeSpellSlot(spell.level);

        // Log resource consumption
        if (slot) {
          const resourceEntry: ResourceConsumptionEntry = {
            type: 'resource_consumption',
            id: `${Date.now()}-${Math.random()}`,
            timestamp: new Date(),
            resourceName: slot.name,
            actionName: spell.name,
            amount: 1,
          };
          setEventLog([resourceEntry, ...eventLog]);
        }

        // Create Hex buff that applies to all attacks
        const hexBuff: ActiveBuff = {
          id: `${Date.now()}-hex`,
          name: 'Hex',
          type: 'hex',
          damage_bonus: '1d6',
          damage_type: 'necrotic',
          concentration: true,
          appliesTo: attacks.map(a => a.id), // Apply to all attacks
        };
        setActiveBuffs((prev) => [...prev, hexBuff]);
      }
    } else {
      // Deactivate buff
      setActiveBuffs((prev) => prev.filter(b => b.name !== spell.name));
    }
  };

  const handleConsumeSpellSlot = async (level: number) => {
    const slot = resources.find(r => r.resource_type === 'spell_slot' && r.level === level);
    if (slot && slot.current > 0) {
      await handleResourceToggle(slot.id, true); // Consumes one slot
    }
  };

  const handleUnifiedActionExecuted = (action: Attack | Spell, hitRoll: AttackRoll, damageRolls: DamageRoll[], totalDamage: number) => {
    // Convert to AttackEntry for logging
    const entry: AttackEntry = {
      type: 'attack',
      id: `${Date.now()}-${Math.random()}`,
      timestamp: new Date(),
      attack: action as Attack, // Type assertion for logging
      hitRoll,
      damageRolls,
      totalDamage,
    };

    setEventLog([entry, ...eventLog]);
  };

  return (
    <>
      <div className="grid grid-cols-12 gap-6">
        {/* Left Column - Character Info */}
        <div className="col-span-3 space-y-6">
        <div className="bg-gray-800 rounded-lg p-4 border border-purple-500/30">
          <h3 className="text-sm font-bold text-purple-400 mb-3">Abilities & Saves</h3>
          <AbilityScoresWithSaves
            abilityScores={abilityScores}
            savingThrows={savingThrows}
            onRoll={handleAbilityCheck}
          />
        </div>

        {/* Passive Scores */}
        <div className="bg-gray-800 rounded-lg p-4 border border-purple-500/30">
          <h3 className="text-sm font-bold text-purple-400 mb-3">Passive Scores</h3>
          <div className="space-y-2">
            {(() => {
              const perception = skills.find(s => s.name === 'Perception');
              const investigation = skills.find(s => s.name === 'Investigation');
              const insight = skills.find(s => s.name === 'Insight');

              return (
                <>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-300">Passive Perception</span>
                    <span className="font-bold text-purple-400">{10 + (perception?.modifier || 0)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-300">Passive Investigation</span>
                    <span className="font-bold text-purple-400">{10 + (investigation?.modifier || 0)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-300">Passive Insight</span>
                    <span className="font-bold text-purple-400">{10 + (insight?.modifier || 0)}</span>
                  </div>
                </>
              );
            })()}
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-4 border border-purple-500/30">
          <h3 className="text-sm font-bold text-purple-400 mb-3">Skills</h3>
          <SkillsList skills={skills} onRoll={handleAbilityCheck} />
        </div>
      </div>

      {/* Center Column - Unified Actions */}
      <div className="col-span-6">
        <UnifiedActionsSection
          attacks={attacks}
          spells={spells}
          resources={resources}
          activeBuffs={activeBuffs}
          usedActions={usedActions}
          onActionUsed={handleActionUsed}
          onResetTurn={handleResetTurn}
          onToggleBuff={handleToggleBuff}
          onAttackExecuted={handleUnifiedActionExecuted}
          onConsumeSpellSlot={handleConsumeSpellSlot}
          onRollUpdate={onRollUpdate}
        />
      </div>

      {/* Right Column - Resources & Combat Log */}
      <div className="col-span-3 space-y-4">
        {/* Health Card */}
        <HealthCard character={character} onUpdate={handleCharacterUpdate} onHealthChange={handleHealthChange} />

        {/* Other Resources */}
        <div className="bg-gray-800 rounded-lg p-3 border border-amber-500/30">
          <h3 className="text-xs font-bold text-amber-400 mb-2 uppercase tracking-wide">Resources</h3>
          <div className="space-y-2">
            {resources.map((resource) => (
              <div key={resource.id} className="bg-gray-700/50 rounded p-2">
                <div className="flex items-start justify-between gap-3">
                  {/* Left side - Name and Reset Type */}
                  <div className="flex-shrink-0">
                    <button
                      onClick={() => resource.description && setSelectedResource(resource)}
                      className={`text-xs font-semibold text-gray-200 block mb-0.5 ${
                        resource.description ? 'hover:text-amber-400 cursor-pointer' : ''
                      }`}
                      disabled={!resource.description}
                    >
                      {resource.name}
                    </button>
                    <div className="text-xs text-gray-400 capitalize">
                      {resource.reset_type.replace('_', ' ')}
                    </div>
                  </div>

                  {/* Right side - Checkboxes and Count */}
                  <div className="flex flex-col items-end">
                    <div className="flex gap-1 mb-1">
                      {Array.from({ length: resource.max }).map((_, index) => {
                        const isUsed = index >= resource.current;
                        return (
                          <button
                            key={index}
                            onClick={() => handleResourceToggle(resource.id, !isUsed)}
                            className={`w-6 h-6 rounded border-2 transition-all ${
                              isUsed
                                ? 'border-gray-600 bg-gray-800'
                                : 'border-amber-500 bg-amber-500/30'
                            }`}
                          >
                            {!isUsed && (
                              <svg className="w-full h-full text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                              </svg>
                            )}
                          </button>
                        );
                      })}
                    </div>
                    <div className="text-xs text-gray-500">
                      {resource.current} of {resource.max} available
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-4 border border-cyan-500/30">
          <CombatLog entries={eventLog} onClear={handleClearLog} />
        </div>
      </div>
      </div>

      {/* Resource Description Modal */}
      {selectedResource && (
        <div
          className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
          onClick={() => setSelectedResource(null)}
        >
          <div
            className="bg-gray-800 border-2 border-amber-400/50 rounded-lg p-6 max-w-lg w-full mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-amber-400">{selectedResource.name}</h3>
              <button
                onClick={() => setSelectedResource(null)}
                className="text-gray-400 hover:text-white text-xl leading-none"
              >
                ×
              </button>
            </div>
            <div
              className="text-sm text-gray-300 prose prose-invert prose-sm max-w-none"
              dangerouslySetInnerHTML={{ __html: selectedResource.description || '' }}
            />
          </div>
        </div>
      )}
    </>
  );
}
