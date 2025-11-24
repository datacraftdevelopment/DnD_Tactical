'use client';

import { useState } from 'react';
import type { Attack } from '@/lib/types';
import type { AttackRoll, DamageRoll } from '@/lib/dice';
import { formatAttackRoll, formatDamageRoll, formatCombinedDamage } from '@/lib/dice';

export interface AbilityCheckEntry {
  type: 'ability_check';
  id: string;
  timestamp: Date;
  name: string; // e.g., "Arcana", "STR", "WIS Save"
  d20_1: number;
  d20_2?: number; // For advantage/disadvantage
  modifier: number;
  total: number;
  mode: 'normal' | 'advantage' | 'disadvantage';
}

export interface AttackEntry {
  type: 'attack';
  id: string;
  timestamp: Date;
  attack: Attack;
  hitRoll: AttackRoll;
  damageRolls: DamageRoll[];
  totalDamage: number;
}

export interface HealthChangeEntry {
  type: 'health_change';
  id: string;
  timestamp: Date;
  changeType: 'damage' | 'heal' | 'temp_hp' | 'reset';
  amount: number;
  newCurrent: number;
  newTemp?: number;
}

export interface ResourceConsumptionEntry {
  type: 'resource_consumption';
  id: string;
  timestamp: Date;
  resourceName: string;  // e.g., "Level 1 Spell Slot"
  actionName: string;    // e.g., "Hex"
  amount: number;        // Usually 1
}

export type EventLogEntry = AbilityCheckEntry | AttackEntry | HealthChangeEntry | ResourceConsumptionEntry;

interface CombatLogProps {
  entries: EventLogEntry[];
  onClear: () => void;
}

function AbilityCheckFull({ entry }: { entry: AbilityCheckEntry }) {
  return (
    <div className="bg-gray-800/70 rounded-lg p-3 border border-purple-500/30">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="text-sm font-semibold text-white">{entry.name}</div>
            <div className="text-xs font-mono text-gray-300">
              {entry.mode !== 'normal' && entry.d20_2 !== undefined ? (
                <>
                  <span>({entry.d20_1},{entry.d20_2})</span>
                  <span>{entry.modifier >= 0 ? '+' : ''}{entry.modifier}</span>
                </>
              ) : (
                <>
                  <span>d20</span>
                  <span>{entry.modifier >= 0 ? '+' : ''}{entry.modifier}</span>
                </>
              )}
            </div>
            {entry.mode !== 'normal' && (
              <div className="text-xs px-1.5 py-0.5 rounded bg-gray-700">
                {entry.mode === 'advantage' ? '+ADV' : 'DISADV'}
              </div>
            )}
          </div>
          <div className="text-xs text-gray-500">
            {new Date(entry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>
        <div className="text-3xl font-bold text-purple-400">
          {entry.total}
        </div>
      </div>
    </div>
  );
}

function AbilityCheckCompact({ entry, onClick }: { entry: AbilityCheckEntry; onClick: () => void }) {
  return (
    <div
      onClick={onClick}
      className="bg-gray-800/50 rounded px-3 py-2 border border-gray-700 hover:border-purple-500/50 transition-colors cursor-pointer"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-gray-300">{entry.name}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-purple-400">{entry.total}</span>
          <span className="text-xs text-gray-500">
            {new Date(entry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      </div>
    </div>
  );
}

function AttackFull({ entry }: { entry: AttackEntry }) {
  return (
    <div className="bg-gray-800/70 rounded-lg p-4 border border-cyan-500/30">
      {/* Attack Header */}
      <div className="flex items-start justify-between mb-2">
        <div>
          <div className="font-bold text-white text-lg">{entry.attack.name}</div>
          <div className="text-xs text-gray-400">
            {new Date(entry.timestamp).toLocaleTimeString()}
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold">
            <span className="text-cyan-400">{entry.hitRoll.total}</span>
            <span className="text-gray-500 mx-1">|</span>
            <span className="text-red-400">{entry.totalDamage}</span>
          </div>
          <div className="text-xs text-gray-400">hit | damage</div>
          {/* Combined damage summary for multiple damage types */}
          {entry.damageRolls.length > 1 && (
            <div className="text-xs text-gray-300 mt-1">
              {formatCombinedDamage(entry.damageRolls)}
            </div>
          )}
        </div>
      </div>

      {/* Attack Roll */}
      <div className="mb-2 p-2 bg-gray-900/50 rounded">
        <div className="text-xs text-gray-500 mb-1">Attack Roll</div>
        <div className={`text-sm font-mono ${
          entry.hitRoll.criticalHit
            ? 'text-green-400 font-bold'
            : entry.hitRoll.criticalMiss
            ? 'text-red-400'
            : 'text-white'
        }`}>
          {formatAttackRoll(entry.hitRoll)}
        </div>
      </div>

      {/* Damage Rolls */}
      <div className="space-y-1">
        <div className="text-xs text-gray-500 mb-1">
          Damage {entry.damageRolls.length > 1 && `(${entry.damageRolls.length} beams)`}
        </div>
        {entry.damageRolls.map((roll, idx) => (
          <div key={idx} className="text-sm font-mono text-gray-300 p-1.5 bg-gray-900/30 rounded">
            {entry.damageRolls.length > 1 && (
              <span className="text-gray-500">Beam {idx + 1}: </span>
            )}
            {formatDamageRoll(roll)}
          </div>
        ))}
      </div>

      {/* Critical Hit Banner */}
      {entry.hitRoll.criticalHit && (
        <div className="mt-2 text-center bg-gradient-to-r from-yellow-600 to-orange-600 text-white font-bold py-1 px-3 rounded text-sm">
          ⚡ CRITICAL HIT! ⚡
        </div>
      )}

      {/* Critical Miss Banner */}
      {entry.hitRoll.criticalMiss && (
        <div className="mt-2 text-center bg-gray-700 text-gray-400 font-bold py-1 px-3 rounded text-sm">
          💀 Critical Miss
        </div>
      )}
    </div>
  );
}

function AttackCompact({ entry, onClick }: { entry: AttackEntry; onClick: () => void }) {
  return (
    <div
      onClick={onClick}
      className="bg-gray-800/50 rounded px-3 py-2 border border-gray-700 hover:border-cyan-500/50 transition-colors cursor-pointer"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-gray-300">{entry.attack.name}</span>
          {entry.hitRoll.criticalHit && <span className="text-xs">⚡</span>}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold">
            <span className="text-cyan-400">{entry.hitRoll.total}</span>
            <span className="text-gray-500 mx-1">|</span>
            <span className="text-red-400">{entry.totalDamage}</span>
          </span>
          <span className="text-xs text-gray-500">
            {new Date(entry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      </div>
    </div>
  );
}

function HealthChangeFull({ entry }: { entry: HealthChangeEntry }) {
  const getColor = () => {
    switch (entry.changeType) {
      case 'damage': return 'red';
      case 'heal': return 'green';
      case 'temp_hp': return 'cyan';
      case 'reset': return 'blue';
    }
  };

  const getLabel = () => {
    switch (entry.changeType) {
      case 'damage': return 'Damage Taken';
      case 'heal': return 'Healed';
      case 'temp_hp': return 'Temp HP';
      case 'reset': return 'Full Rest';
    }
  };

  const color = getColor();

  return (
    <div className={`bg-gray-800/70 rounded-lg p-3 border border-${color}-500/30`}>
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className={`text-sm font-semibold text-${color}-300`}>{getLabel()}</div>
            {entry.changeType !== 'reset' && (
              <div className="text-xs font-mono text-gray-300">
                {entry.changeType === 'damage' ? '-' : '+'}{entry.amount}
              </div>
            )}
          </div>
          <div className="text-xs text-gray-500">
            {new Date(entry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>
        <div className={`text-3xl font-bold text-${color}-400`}>
          {entry.newCurrent}
          {entry.newTemp !== undefined && entry.newTemp > 0 && (
            <span className="text-sm text-cyan-300 ml-2">+{entry.newTemp}</span>
          )}
        </div>
      </div>
    </div>
  );
}

function HealthChangeCompact({ entry, onClick }: { entry: HealthChangeEntry; onClick: () => void }) {
  const getColor = () => {
    switch (entry.changeType) {
      case 'damage': return 'red';
      case 'heal': return 'green';
      case 'temp_hp': return 'cyan';
      case 'reset': return 'blue';
    }
  };

  const getLabel = () => {
    switch (entry.changeType) {
      case 'damage': return 'Damage';
      case 'heal': return 'Heal';
      case 'temp_hp': return 'Temp HP';
      case 'reset': return 'Reset';
    }
  };

  const color = getColor();

  return (
    <div
      onClick={onClick}
      className={`bg-gray-800/50 rounded px-3 py-2 border border-gray-700 hover:border-${color}-500/50 transition-colors cursor-pointer`}
    >
      <div className="flex items-center justify-between">
        <span className={`text-sm font-semibold text-${color}-300`}>{getLabel()}</span>
        <div className="flex items-center gap-2">
          <span className={`text-lg font-bold text-${color}-400`}>{entry.newCurrent}</span>
          <span className="text-xs text-gray-500">
            {new Date(entry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      </div>
    </div>
  );
}

function ResourceConsumptionFull({ entry }: { entry: ResourceConsumptionEntry }) {
  return (
    <div className="bg-gray-800/70 rounded-lg p-3 border border-amber-500/30">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-lg">📜</span>
            <div className="text-sm font-semibold text-amber-300">{entry.actionName} cast</div>
          </div>
          <div className="text-xs text-gray-400 ml-7">
            {entry.resourceName} used
          </div>
          <div className="text-xs text-gray-500 ml-7">
            {new Date(entry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>
        <div className="text-2xl font-bold text-amber-400">
          -{entry.amount}
        </div>
      </div>
    </div>
  );
}

function ResourceConsumptionCompact({ entry, onClick }: { entry: ResourceConsumptionEntry; onClick: () => void }) {
  return (
    <div
      onClick={onClick}
      className="bg-gray-800/50 rounded px-3 py-2 border border-gray-700 hover:border-amber-500/50 transition-colors cursor-pointer"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm">📜</span>
          <span className="text-sm font-semibold text-amber-300">{entry.actionName}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-400">{entry.resourceName}</span>
          <span className="text-xs text-gray-500">
            {new Date(entry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      </div>
    </div>
  );
}

export function CombatLog({ entries, onClear }: CombatLogProps) {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-cyan-400">Event Log</h3>
        {entries.length > 0 && (
          <button
            onClick={onClear}
            className="px-3 py-1 text-xs bg-gray-700 hover:bg-gray-600 rounded border border-gray-600 text-gray-300 transition-colors"
          >
            Clear Log
          </button>
        )}
      </div>

      <div className="space-y-2 max-h-96 overflow-y-auto">
        {entries.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <div className="text-4xl mb-2">🎲</div>
            <div className="text-sm">No events yet</div>
            <div className="text-xs">Roll dice to see results here</div>
          </div>
        ) : (
          entries.map((entry, index) => {
            const isLatest = index === 0;
            const isExpanded = expandedIds.has(entry.id);
            const shouldShowFull = isLatest || isExpanded;

            if (entry.type === 'ability_check') {
              return shouldShowFull ? (
                <AbilityCheckFull key={entry.id} entry={entry} />
              ) : (
                <AbilityCheckCompact
                  key={entry.id}
                  entry={entry}
                  onClick={() => toggleExpanded(entry.id)}
                />
              );
            } else if (entry.type === 'attack') {
              return shouldShowFull ? (
                <AttackFull key={entry.id} entry={entry} />
              ) : (
                <AttackCompact
                  key={entry.id}
                  entry={entry}
                  onClick={() => toggleExpanded(entry.id)}
                />
              );
            } else if (entry.type === 'resource_consumption') {
              return shouldShowFull ? (
                <ResourceConsumptionFull key={entry.id} entry={entry} />
              ) : (
                <ResourceConsumptionCompact
                  key={entry.id}
                  entry={entry}
                  onClick={() => toggleExpanded(entry.id)}
                />
              );
            } else {
              return shouldShowFull ? (
                <HealthChangeFull key={entry.id} entry={entry} />
              ) : (
                <HealthChangeCompact
                  key={entry.id}
                  entry={entry}
                  onClick={() => toggleExpanded(entry.id)}
                />
              );
            }
          })
        )}
      </div>
    </div>
  );
}
