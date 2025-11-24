'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function TacticalDashboard() {
  const [hp, setHp] = useState(20);
  const [maxHp] = useState(20);
  const [spellSlots, setSpellSlots] = useState({ level1: 2, level1Max: 2 });
  const [luckyUses, setLuckyUses] = useState(3);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white">
      {/* Header */}
      <div className="border-b border-purple-500/30 bg-gray-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-gray-400 hover:text-white transition-colors">
            ← Back to Concepts
          </Link>
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
            Tactical Dashboard
          </h1>
          <div className="text-sm text-gray-400">Concept A - Mock</div>
        </div>
      </div>

      {/* Three Column Layout */}
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-12 gap-4">

          {/* LEFT COLUMN - Character Stats & Resources */}
          <div className="col-span-3 space-y-4">

            {/* Character Header */}
            <div className="bg-gray-800/50 border border-purple-500/30 rounded-lg p-4">
              <h2 className="text-xl font-bold mb-1">Cipher</h2>
              <p className="text-sm text-gray-400">Level 2 Warlock (Fiend)</p>
              <p className="text-xs text-gray-500">Changeling</p>
            </div>

            {/* Hit Points */}
            <div className="bg-gray-800/50 border border-red-500/30 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-gray-300">Hit Points</span>
                <span className="text-2xl font-bold text-red-400">{hp}/{maxHp}</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-3 mb-3">
                <div
                  className="bg-gradient-to-r from-red-500 to-pink-500 h-3 rounded-full transition-all"
                  style={{ width: `${(hp / maxHp) * 100}%` }}
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button className="px-2 py-1 bg-red-600/20 border border-red-500/50 rounded text-xs hover:bg-red-600/30 transition-colors">
                  - Damage
                </button>
                <button className="px-2 py-1 bg-green-600/20 border border-green-500/50 rounded text-xs hover:bg-green-600/30 transition-colors">
                  + Heal
                </button>
              </div>
            </div>

            {/* Stats */}
            <div className="bg-gray-800/50 border border-purple-500/30 rounded-lg p-4">
              <h3 className="text-sm font-semibold mb-3 text-purple-300">Ability Scores</h3>
              <div className="grid grid-cols-3 gap-2 text-center">
                {[
                  { name: 'STR', value: 8, mod: -1 },
                  { name: 'DEX', value: 14, mod: +2 },
                  { name: 'CON', value: 16, mod: +3 },
                  { name: 'INT', value: 12, mod: +1 },
                  { name: 'WIS', value: 10, mod: 0 },
                  { name: 'CHA', value: 16, mod: +3 },
                ].map(stat => (
                  <div key={stat.name} className="bg-gray-700/50 rounded p-2">
                    <div className="text-xs text-gray-400">{stat.name}</div>
                    <div className="text-lg font-bold">{stat.mod >= 0 ? '+' : ''}{stat.mod}</div>
                    <div className="text-xs text-gray-500">{stat.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Resources */}
            <div className="bg-gray-800/50 border border-cyan-500/30 rounded-lg p-4">
              <h3 className="text-sm font-semibold mb-3 text-cyan-300">Resources</h3>

              {/* Spell Slots */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-gray-400">Level 1 Slots</span>
                  <span className="text-sm font-bold">{spellSlots.level1}/{spellSlots.level1Max}</span>
                </div>
                <div className="flex gap-1">
                  {[...Array(spellSlots.level1Max)].map((_, i) => (
                    <div
                      key={i}
                      className={`h-2 flex-1 rounded ${i < spellSlots.level1 ? 'bg-cyan-500' : 'bg-gray-700'}`}
                    />
                  ))}
                </div>
              </div>

              {/* Lucky Feat */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-gray-400">Lucky (Long Rest)</span>
                  <span className="text-sm font-bold">{luckyUses}/3</span>
                </div>
                <div className="flex gap-1">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className={`h-2 flex-1 rounded ${i < luckyUses ? 'bg-amber-500' : 'bg-gray-700'}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Rest Buttons */}
            <div className="space-y-2">
              <button className="w-full px-4 py-2 bg-blue-600/20 border border-blue-500/50 rounded-lg text-sm font-semibold hover:bg-blue-600/30 transition-colors">
                Short Rest
              </button>
              <button className="w-full px-4 py-2 bg-purple-600/20 border border-purple-500/50 rounded-lg text-sm font-semibold hover:bg-purple-600/30 transition-colors">
                Long Rest
              </button>
            </div>
          </div>

          {/* CENTER COLUMN - Action Economy */}
          <div className="col-span-6 space-y-4">

            {/* Standard Actions */}
            <div className="bg-gray-800/30 border border-orange-500/30 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
                    <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"/>
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-orange-300">Action</h3>
              </div>

              <div className="space-y-2">
                {/* Eldritch Blast */}
                <button className="w-full bg-purple-600/20 border-2 border-purple-500/50 rounded-lg p-4 hover:bg-purple-600/30 hover:border-purple-500 transition-all text-left group">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-purple-300">Eldritch Blast</span>
                      <span className="text-xs bg-purple-500/30 px-2 py-1 rounded">Cantrip</span>
                    </div>
                    <span className="text-2xl font-bold text-purple-400">×2</span>
                  </div>
                  <p className="text-sm text-gray-400 mb-2">2 beams of crackling energy</p>
                  <div className="flex gap-4 text-xs">
                    <span className="text-green-400">+5 to hit</span>
                    <span className="text-red-400">1d10+3 force each</span>
                    <span className="text-cyan-400">Range 120 ft</span>
                  </div>
                </button>

                {/* Dagger Attack */}
                <button className="w-full bg-gray-700/30 border-2 border-gray-600/50 rounded-lg p-4 hover:bg-gray-700/50 hover:border-gray-500 transition-all text-left">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold">Dagger</span>
                      <span className="text-xs bg-gray-600/30 px-2 py-1 rounded">Weapon</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-400 mb-2">Melee or ranged weapon attack</p>
                  <div className="flex gap-4 text-xs">
                    <span className="text-green-400">+4 to hit</span>
                    <span className="text-red-400">1d4+2 piercing</span>
                    <span className="text-cyan-400">Range 20/60 ft</span>
                  </div>
                </button>

                {/* Hellish Rebuke - Spell Slot Required */}
                {spellSlots.level1 > 0 && (
                  <button
                    onClick={() => setSpellSlots(prev => ({ ...prev, level1: prev.level1 - 1 }))}
                    className="w-full bg-red-600/20 border-2 border-red-500/50 rounded-lg p-4 hover:bg-red-600/30 hover:border-red-500 transition-all text-left"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-red-300">Hellish Rebuke</span>
                        <span className="text-xs bg-red-500/30 px-2 py-1 rounded">1st Level</span>
                      </div>
                      <span className="text-xs bg-cyan-500/30 px-2 py-1 rounded">Uses Spell Slot</span>
                    </div>
                    <p className="text-sm text-gray-400 mb-2">Point and unleash hellfire as reaction</p>
                    <div className="flex gap-4 text-xs">
                      <span className="text-purple-400">Reaction</span>
                      <span className="text-red-400">2d10 fire</span>
                      <span className="text-amber-400">DC 13 DEX save</span>
                    </div>
                  </button>
                )}
              </div>
            </div>

            {/* Bonus Actions */}
            <div className="bg-gray-800/30 border border-green-500/30 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-green-500 rounded flex items-center justify-center">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v3.586L7.707 9.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 10.586V7z" clipRule="evenodd"/>
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-green-300">Bonus Action</h3>
              </div>

              <div className="text-center py-8 text-gray-500">
                <p className="text-sm">No bonus actions available</p>
                <p className="text-xs mt-1">(Will unlock at higher levels)</p>
              </div>
            </div>

            {/* Reactions */}
            <div className="bg-gray-800/30 border border-yellow-500/30 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-yellow-500 rounded flex items-center justify-center">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd"/>
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-yellow-300">Reaction</h3>
              </div>

              {spellSlots.level1 > 0 ? (
                <button
                  onClick={() => setSpellSlots(prev => ({ ...prev, level1: prev.level1 - 1 }))}
                  className="w-full bg-red-600/20 border-2 border-red-500/50 rounded-lg p-4 hover:bg-red-600/30 hover:border-red-500 transition-all text-left"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-red-300">Hellish Rebuke</span>
                      <span className="text-xs bg-red-500/30 px-2 py-1 rounded">1st Level</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-400 mb-2">When damaged, unleash hellfire</p>
                  <div className="flex gap-4 text-xs">
                    <span className="text-red-400">2d10 fire</span>
                    <span className="text-amber-400">DC 13 DEX save</span>
                    <span className="text-cyan-400">60 ft range</span>
                  </div>
                </button>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <p className="text-sm">No spell slots remaining</p>
                  <p className="text-xs mt-1">Take a short rest to restore</p>
                </div>
              )}
            </div>

            {/* Movement */}
            <div className="bg-gray-800/30 border border-blue-500/30 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd"/>
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-blue-300">Movement</h3>
              </div>

              <div className="text-center py-4">
                <div className="text-4xl font-bold text-blue-400 mb-2">30 ft</div>
                <p className="text-sm text-gray-400">Base walking speed</p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN - Combat Log & Dice */}
          <div className="col-span-3 space-y-4">

            {/* Dice Roller */}
            <div className="bg-gray-800/50 border border-purple-500/30 rounded-lg p-4">
              <h3 className="text-sm font-semibold mb-3 text-purple-300">Quick Roll</h3>

              {/* Dice Display */}
              <div className="bg-gray-900/50 rounded-lg p-6 mb-3 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-5xl font-bold text-purple-400 mb-2">18</div>
                  <div className="text-xs text-gray-500">d20 + 5</div>
                </div>
              </div>

              {/* Quick Dice Buttons */}
              <div className="grid grid-cols-3 gap-2 mb-3">
                {['d20', 'd12', 'd10', 'd8', 'd6', 'd4'].map(die => (
                  <button
                    key={die}
                    className="px-3 py-2 bg-purple-600/20 border border-purple-500/50 rounded text-sm font-semibold hover:bg-purple-600/30 transition-colors"
                  >
                    {die}
                  </button>
                ))}
              </div>

              {/* Chat Input */}
              <input
                type="text"
                placeholder="e.g., 2d6+5, stealth advantage"
                className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700 rounded text-sm focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>

            {/* Combat Log */}
            <div className="bg-gray-800/50 border border-cyan-500/30 rounded-lg p-4">
              <h3 className="text-sm font-semibold mb-3 text-cyan-300">Combat Log</h3>

              <div className="space-y-3 max-h-96 overflow-y-auto">
                {/* Sample Log Entries */}
                <div className="bg-gray-900/50 rounded p-3 border-l-4 border-purple-500">
                  <div className="text-xs text-gray-400 mb-1">Round 1 - Your Turn</div>
                  <div className="text-sm font-semibold text-purple-300 mb-1">Eldritch Blast (×2)</div>
                  <div className="text-xs space-y-1">
                    <div>Beam 1: <span className="text-green-400">Hit (18)</span> → <span className="text-red-400">11 force</span></div>
                    <div>Beam 2: <span className="text-green-400">Hit (22)</span> → <span className="text-red-400">8 force</span></div>
                    <div className="text-purple-400 font-semibold">Total: 19 force damage</div>
                  </div>
                </div>

                <div className="bg-gray-900/50 rounded p-3 border-l-4 border-red-500">
                  <div className="text-xs text-gray-400 mb-1">Enemy Turn</div>
                  <div className="text-sm">
                    Goblin attacks you for <span className="text-red-400">5 damage</span>
                  </div>
                </div>

                <div className="bg-gray-900/50 rounded p-3 border-l-4 border-yellow-500">
                  <div className="text-xs text-gray-400 mb-1">Reaction</div>
                  <div className="text-sm font-semibold text-red-300 mb-1">Hellish Rebuke</div>
                  <div className="text-xs">
                    Goblin takes <span className="text-red-400">12 fire damage</span> (failed save)
                  </div>
                </div>

                <div className="bg-gray-900/50 rounded p-3 border-l-4 border-blue-500">
                  <div className="text-xs text-gray-400 mb-1">Round 2 - Your Turn</div>
                  <div className="text-sm">
                    Moved <span className="text-blue-400">20 ft</span> behind cover
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
