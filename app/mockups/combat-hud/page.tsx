'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function CombatHUD() {
  const [hp, setHp] = useState(20);
  const [maxHp] = useState(20);
  const [spellSlots, setSpellSlots] = useState({ level1: 2, level1Max: 2 });
  const [luckyUses, setLuckyUses] = useState(3);
  const [actionWheelOpen, setActionWheelOpen] = useState(false);
  const [logExpanded, setLogExpanded] = useState(false);

  const actions = [
    {
      name: 'Eldritch Blast',
      type: 'cantrip',
      color: 'purple',
      beams: 2,
      toHit: '+5',
      damage: '1d10+3 force each'
    },
    {
      name: 'Dagger',
      type: 'weapon',
      color: 'gray',
      toHit: '+4',
      damage: '1d4+2 piercing'
    },
    {
      name: 'Hellish Rebuke',
      type: 'spell',
      color: 'red',
      available: spellSlots.level1 > 0,
      damage: '2d10 fire',
      save: 'DC 13 DEX'
    },
  ];

  return (
    <div className="min-h-screen bg-[url('/grid-pattern.svg')] bg-gray-900 text-white relative overflow-hidden">
      {/* Magical Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-transparent to-pink-900/20 pointer-events-none" />
      <div className="absolute top-20 left-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDelay: '1s' }} />

      {/* Header Navigation */}
      <div className="absolute top-4 left-4 z-50">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900/80 backdrop-blur-sm border border-pink-500/30 rounded-lg text-sm hover:border-pink-500 transition-colors"
        >
          <span>←</span>
          <span>Back to Concepts</span>
        </Link>
      </div>

      <div className="absolute top-4 right-4 z-50">
        <div className="px-4 py-2 bg-gray-900/80 backdrop-blur-sm border border-pink-500/30 rounded-lg text-sm">
          Concept B - Combat HUD
        </div>
      </div>

      {/* TOP HUD BAR - Character Info */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 z-40">
        <div className="bg-gray-900/90 backdrop-blur-md border-2 border-pink-500/50 rounded-2xl px-8 py-4 shadow-2xl shadow-pink-500/20">
          <div className="flex items-center gap-6">
            {/* Character Portrait Circle */}
            <div className="relative">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 p-1">
                <div className="w-full h-full rounded-full bg-gray-800 flex items-center justify-center text-2xl font-bold">
                  C
                </div>
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-gray-900" />
            </div>

            {/* Name & Level */}
            <div>
              <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-purple-400">
                Cipher
              </h1>
              <p className="text-sm text-gray-400">Level 2 Warlock • Changeling</p>
            </div>

            {/* HP Bar */}
            <div className="ml-8 min-w-[200px]">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-400">Hit Points</span>
                <span className="text-lg font-bold text-red-400">{hp}/{maxHp}</span>
              </div>
              <div className="w-full bg-gray-700/50 rounded-full h-4 border border-red-500/30">
                <div
                  className="bg-gradient-to-r from-red-500 to-pink-500 h-full rounded-full transition-all shadow-lg shadow-red-500/50"
                  style={{ width: `${(hp / maxHp) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* LEFT WIDGET - Stats */}
      <div className="absolute top-60 left-8 z-30">
        <div className="bg-gray-900/90 backdrop-blur-md border-2 border-purple-500/50 rounded-2xl p-6 shadow-2xl shadow-purple-500/20 w-64">
          <h3 className="text-sm font-semibold mb-4 text-purple-300 flex items-center gap-2">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/>
              <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd"/>
            </svg>
            Ability Scores
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { name: 'STR', mod: -1, color: 'red' },
              { name: 'DEX', mod: +2, color: 'green' },
              { name: 'CON', mod: +3, color: 'orange' },
              { name: 'INT', mod: +1, color: 'blue' },
              { name: 'WIS', mod: 0, color: 'cyan' },
              { name: 'CHA', mod: +3, color: 'pink' },
            ].map(stat => (
              <div
                key={stat.name}
                className={`bg-gradient-to-br from-${stat.color}-500/10 to-${stat.color}-500/5 border border-${stat.color}-500/30 rounded-lg p-3 text-center hover:border-${stat.color}-500/60 transition-colors`}
              >
                <div className="text-xs text-gray-400 mb-1">{stat.name}</div>
                <div className="text-2xl font-bold">{stat.mod >= 0 ? '+' : ''}{stat.mod}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT WIDGET - Resources */}
      <div className="absolute top-60 right-8 z-30">
        <div className="bg-gray-900/90 backdrop-blur-md border-2 border-cyan-500/50 rounded-2xl p-6 shadow-2xl shadow-cyan-500/20 w-72">
          <h3 className="text-sm font-semibold mb-4 text-cyan-300 flex items-center gap-2">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z" clipRule="evenodd"/>
            </svg>
            Resources
          </h3>

          {/* Spell Slots */}
          <div className="mb-4 p-4 bg-cyan-500/10 rounded-lg border border-cyan-500/30">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-cyan-200">Spell Slots</span>
              <span className="text-lg font-bold">{spellSlots.level1}/{spellSlots.level1Max}</span>
            </div>
            <div className="flex gap-2">
              {[...Array(spellSlots.level1Max)].map((_, i) => (
                <div
                  key={i}
                  className={`h-12 flex-1 rounded-lg transition-all ${
                    i < spellSlots.level1
                      ? 'bg-gradient-to-b from-cyan-400 to-cyan-600 shadow-lg shadow-cyan-500/50'
                      : 'bg-gray-700/50 border border-gray-600'
                  }`}
                />
              ))}
            </div>
            <div className="text-xs text-center mt-2 text-cyan-300">Level 1</div>
          </div>

          {/* Lucky */}
          <div className="p-4 bg-amber-500/10 rounded-lg border border-amber-500/30">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-amber-200">Lucky</span>
              <span className="text-lg font-bold">{luckyUses}/3</span>
            </div>
            <div className="flex gap-2">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className={`h-10 flex-1 rounded-lg transition-all ${
                    i < luckyUses
                      ? 'bg-gradient-to-b from-amber-400 to-amber-600 shadow-lg shadow-amber-500/50'
                      : 'bg-gray-700/50 border border-gray-600'
                  }`}
                />
              ))}
            </div>
            <div className="text-xs text-center mt-2 text-amber-300">Per Long Rest</div>
          </div>

          {/* Rest Buttons */}
          <div className="grid grid-cols-2 gap-2 mt-4">
            <button className="px-4 py-2 bg-blue-600/20 border border-blue-500/50 rounded-lg text-sm font-semibold hover:bg-blue-600/30 hover:border-blue-500 transition-all">
              Short Rest
            </button>
            <button className="px-4 py-2 bg-purple-600/20 border border-purple-500/50 rounded-lg text-sm font-semibold hover:bg-purple-600/30 hover:border-purple-500 transition-all">
              Long Rest
            </button>
          </div>
        </div>
      </div>

      {/* CENTER - RADIAL ACTION WHEEL */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40">
        <div className="relative">
          {/* Center Activation Button */}
          <button
            onClick={() => setActionWheelOpen(!actionWheelOpen)}
            className="relative w-32 h-32 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 shadow-2xl shadow-pink-500/50 hover:shadow-pink-500/70 transition-all hover:scale-110 border-4 border-pink-300/50"
          >
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/20 to-transparent" />
            <div className="relative z-10 flex flex-col items-center justify-center h-full">
              <svg className="w-12 h-12 mb-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd"/>
              </svg>
              <span className="text-xs font-bold">ACTIONS</span>
            </div>
            <div className="absolute inset-0 rounded-full animate-ping bg-pink-400/30" style={{ animationDuration: '2s' }} />
          </button>

          {/* Radial Action Menu */}
          {actionWheelOpen && (
            <>
              {/* Eldritch Blast - Top */}
              <button className="absolute -top-32 left-1/2 -translate-x-1/2 w-28 h-28 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 shadow-xl shadow-purple-500/50 hover:shadow-purple-500/70 transition-all hover:scale-110 border-4 border-purple-300/50 animate-[fadeIn_0.3s_ease-out]">
                <div className="flex flex-col items-center justify-center h-full">
                  <div className="text-2xl mb-1">⚡</div>
                  <div className="text-xs font-bold text-center">Eldritch<br/>Blast ×2</div>
                </div>
              </button>

              {/* Dagger - Right */}
              <button className="absolute top-1/2 -translate-y-1/2 -right-32 w-24 h-24 rounded-full bg-gradient-to-br from-gray-500 to-gray-700 shadow-xl shadow-gray-500/50 hover:shadow-gray-500/70 transition-all hover:scale-110 border-4 border-gray-300/50 animate-[fadeIn_0.3s_ease-out_0.1s] opacity-0" style={{ animationFillMode: 'forwards' }}>
                <div className="flex flex-col items-center justify-center h-full">
                  <div className="text-2xl mb-1">🗡️</div>
                  <div className="text-xs font-bold">Dagger</div>
                </div>
              </button>

              {/* Hellish Rebuke - Left */}
              {spellSlots.level1 > 0 && (
                <button
                  onClick={() => setSpellSlots(prev => ({ ...prev, level1: prev.level1 - 1 }))}
                  className="absolute top-1/2 -translate-y-1/2 -left-32 w-24 h-24 rounded-full bg-gradient-to-br from-red-500 to-red-700 shadow-xl shadow-red-500/50 hover:shadow-red-500/70 transition-all hover:scale-110 border-4 border-red-300/50 animate-[fadeIn_0.3s_ease-out_0.2s] opacity-0" style={{ animationFillMode: 'forwards' }}
                >
                  <div className="flex flex-col items-center justify-center h-full">
                    <div className="text-2xl mb-1">🔥</div>
                    <div className="text-xs font-bold text-center">Hellish<br/>Rebuke</div>
                  </div>
                </button>
              )}

              {/* Movement - Bottom */}
              <button className="absolute -bottom-28 left-1/2 -translate-x-1/2 w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 shadow-xl shadow-blue-500/50 hover:shadow-blue-500/70 transition-all hover:scale-110 border-4 border-blue-300/50 animate-[fadeIn_0.3s_ease-out_0.3s] opacity-0" style={{ animationFillMode: 'forwards' }}>
                <div className="flex flex-col items-center justify-center h-full">
                  <div className="text-xl mb-1">🏃</div>
                  <div className="text-xs font-bold">Move<br/>30ft</div>
                </div>
              </button>
            </>
          )}
        </div>
      </div>

      {/* BOTTOM - Combat Log Drawer */}
      <div className="absolute bottom-0 left-0 right-0 z-30">
        <div className={`bg-gray-900/95 backdrop-blur-md border-t-2 border-cyan-500/50 transition-all duration-300 ${logExpanded ? 'h-80' : 'h-20'}`}>
          {/* Drawer Header */}
          <button
            onClick={() => setLogExpanded(!logExpanded)}
            className="w-full px-6 py-4 flex items-center justify-between hover:bg-cyan-500/5 transition-colors"
          >
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6 text-cyan-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/>
                <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd"/>
              </svg>
              <span className="text-lg font-bold text-cyan-300">Combat Log</span>
              <span className="text-sm text-gray-500">(4 entries)</span>
            </div>
            <svg
              className={`w-6 h-6 text-gray-400 transition-transform ${logExpanded ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
            </svg>
          </button>

          {/* Log Content */}
          {logExpanded && (
            <div className="px-6 pb-6 overflow-y-auto max-h-64">
              <div className="space-y-3">
                {/* Sample Log Entries */}
                <div className="flex gap-3 items-start">
                  <div className="w-1 h-full bg-purple-500 rounded-full mt-1" />
                  <div className="flex-1 bg-purple-500/10 border border-purple-500/30 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs bg-purple-500/30 px-2 py-1 rounded">Round 1</span>
                      <span className="text-sm font-bold text-purple-300">Eldritch Blast</span>
                    </div>
                    <div className="text-sm space-y-1">
                      <div>Beam 1: <span className="text-green-400">⚔️ Hit (18)</span> → <span className="text-red-400">💥 11 force</span></div>
                      <div>Beam 2: <span className="text-green-400">⚔️ Hit (22)</span> → <span className="text-red-400">💥 8 force</span></div>
                      <div className="text-purple-400 font-bold pt-1">✨ Total: 19 force damage</div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 items-start">
                  <div className="w-1 h-full bg-red-500 rounded-full mt-1" />
                  <div className="flex-1 bg-red-500/10 border border-red-500/30 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs bg-gray-700 px-2 py-1 rounded">Enemy</span>
                      <span className="text-sm">Goblin attacks</span>
                    </div>
                    <div className="text-sm">
                      You take <span className="text-red-400">💔 5 damage</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 items-start">
                  <div className="w-1 h-full bg-yellow-500 rounded-full mt-1" />
                  <div className="flex-1 bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs bg-yellow-500/30 px-2 py-1 rounded">⚡ Reaction</span>
                      <span className="text-sm font-bold text-red-300">Hellish Rebuke</span>
                    </div>
                    <div className="text-sm">
                      Goblin takes <span className="text-red-400">🔥 12 fire damage</span> (failed save)
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 items-start">
                  <div className="w-1 h-full bg-blue-500 rounded-full mt-1" />
                  <div className="flex-1 bg-blue-500/10 border border-blue-500/30 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs bg-blue-500/30 px-2 py-1 rounded">Round 2</span>
                      <span className="text-sm font-bold">Movement</span>
                    </div>
                    <div className="text-sm">
                      Moved <span className="text-blue-400">20 ft</span> behind cover
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Floating Dice Roller Widget */}
      <div className="absolute bottom-24 right-8 z-40">
        <div className="bg-gray-900/90 backdrop-blur-md border-2 border-purple-500/50 rounded-2xl p-4 shadow-2xl shadow-purple-500/20 w-64">
          <h3 className="text-sm font-semibold mb-3 text-purple-300">Quick Roll</h3>

          {/* Dice Display */}
          <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl p-6 mb-3 border border-purple-500/30">
            <div className="text-center">
              <div className="text-6xl mb-2">🎲</div>
              <div className="text-4xl font-bold text-purple-400 mb-1">18</div>
              <div className="text-xs text-gray-400">d20 + 5</div>
            </div>
          </div>

          {/* Quick Dice */}
          <div className="grid grid-cols-3 gap-2 mb-3">
            {['d20', 'd12', 'd10', 'd8', 'd6', 'd4'].map(die => (
              <button
                key={die}
                className="px-2 py-2 bg-purple-600/20 border border-purple-500/50 rounded-lg text-xs font-bold hover:bg-purple-600/40 hover:border-purple-500 transition-all hover:scale-105"
              >
                {die}
              </button>
            ))}
          </div>

          {/* Chat Input */}
          <input
            type="text"
            placeholder="2d6+5, stealth adv..."
            className="w-full px-3 py-2 bg-gray-900/80 border border-purple-500/30 rounded-lg text-sm focus:outline-none focus:border-purple-500 transition-colors placeholder:text-gray-600"
          />
        </div>
      </div>

      {/* Add CSS for animations */}
      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
}
