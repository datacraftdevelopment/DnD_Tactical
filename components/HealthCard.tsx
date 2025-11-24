'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { Character } from '@/lib/types'

interface HealthCardProps {
  character: Character
  onUpdate: (updates: Partial<Character>) => void
  onHealthChange: (changeType: 'damage' | 'heal' | 'temp_hp' | 'reset', amount: number, newCurrent: number, newTemp?: number) => void
}

export default function HealthCard({ character, onUpdate, onHealthChange }: HealthCardProps) {
  const [showModal, setShowModal] = useState(false)
  const [damageInput, setDamageInput] = useState('')
  const [healInput, setHealInput] = useState('')
  const [tempInput, setTempInput] = useState('')
  const [isUpdating, setIsUpdating] = useState(false)

  const takeDamage = async () => {
    const damage = parseInt(damageInput)
    if (isNaN(damage) || damage <= 0) return

    setIsUpdating(true)
    let remainingDamage = damage
    let newTempHp = character.hp_temp
    let newCurrentHp = character.hp_current

    // Damage temp HP first
    if (newTempHp > 0) {
      if (remainingDamage >= newTempHp) {
        remainingDamage -= newTempHp
        newTempHp = 0
      } else {
        newTempHp -= remainingDamage
        remainingDamage = 0
      }
    }

    // Then damage regular HP
    if (remainingDamage > 0) {
      newCurrentHp = Math.max(0, newCurrentHp - remainingDamage)
    }

    const { error } = await supabase
      .from('characters')
      .update({ hp_current: newCurrentHp, hp_temp: newTempHp })
      .eq('id', character.id)

    if (!error) {
      onUpdate({ hp_current: newCurrentHp, hp_temp: newTempHp })
      onHealthChange('damage', damage, newCurrentHp, newTempHp)
      setDamageInput('')
    }
    setIsUpdating(false)
  }

  const heal = async () => {
    const healing = parseInt(healInput)
    if (isNaN(healing) || healing <= 0) return

    setIsUpdating(true)
    const newCurrentHp = Math.min(character.hp_max, character.hp_current + healing)

    const { error } = await supabase
      .from('characters')
      .update({ hp_current: newCurrentHp })
      .eq('id', character.id)

    if (!error) {
      onUpdate({ hp_current: newCurrentHp })
      onHealthChange('heal', healing, newCurrentHp)
      setHealInput('')
    }
    setIsUpdating(false)
  }

  const addTempHp = async () => {
    const tempHp = parseInt(tempInput)
    if (isNaN(tempHp) || tempHp <= 0) return

    setIsUpdating(true)
    // Temp HP doesn't stack - take the higher value
    const newTempHp = Math.max(character.hp_temp, tempHp)

    const { error } = await supabase
      .from('characters')
      .update({ hp_temp: newTempHp })
      .eq('id', character.id)

    if (!error) {
      onUpdate({ hp_temp: newTempHp })
      onHealthChange('temp_hp', tempHp, character.hp_current, newTempHp)
      setTempInput('')
    }
    setIsUpdating(false)
  }

  const resetHealth = async () => {
    setIsUpdating(true)
    const { error } = await supabase
      .from('characters')
      .update({ hp_current: character.hp_max, hp_temp: 0 })
      .eq('id', character.id)

    if (!error) {
      onUpdate({ hp_current: character.hp_max, hp_temp: 0 })
      onHealthChange('reset', 0, character.hp_max, 0)
      setShowModal(false)
    }
    setIsUpdating(false)
  }

  const hpPercentage = (character.hp_current / character.hp_max) * 100

  return (
    <>
      {/* Compact HP Card - Click anywhere to open modal */}
      <div
        onClick={() => setShowModal(true)}
        className="bg-gray-800 border border-red-500/30 rounded-lg p-2 cursor-pointer hover:border-red-500/50 transition-colors"
      >
        <div className="flex items-center justify-between mb-1">
          <div className="text-xs font-semibold text-red-300 uppercase tracking-wider">
            Hit Points
          </div>
        </div>

        <div className="flex items-baseline gap-2 mb-1">
          <span className="text-2xl font-bold text-red-100">
            {character.hp_current}
          </span>
          <span className="text-sm text-red-300/70">/ {character.hp_max}</span>
          {character.hp_temp > 0 && (
            <span className="text-xs text-cyan-300 ml-auto">
              +{character.hp_temp} temp
            </span>
          )}
        </div>

        {/* HP Progress Bar */}
        <div className="w-full bg-red-950/50 rounded-full h-1.5 overflow-hidden">
          <div
            className="bg-gradient-to-r from-red-500 to-red-400 h-full transition-all duration-300"
            style={{ width: `${hpPercentage}%` }}
          />
        </div>
      </div>

      {/* Modal for HP Modification */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50" onClick={() => setShowModal(false)}>
          <div className="bg-gray-800 border-2 border-red-400/50 rounded-lg p-4 w-80 max-w-sm" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-red-300">Modify Hit Points</h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-white text-xl leading-none"
              >
                ×
              </button>
            </div>

            <div className="space-y-3">
              {/* Take Damage */}
              <div>
                <label className="text-xs text-red-300 block mb-1">Take Damage</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={damageInput}
                    onChange={(e) => setDamageInput(e.target.value)}
                    placeholder="Amount"
                    className="flex-1 bg-red-950/50 border border-red-400/30 rounded px-3 py-2 text-sm text-red-100 placeholder-red-400/40"
                    disabled={isUpdating}
                  />
                  <button
                    onClick={() => {
                      takeDamage();
                      setShowModal(false);
                    }}
                    disabled={isUpdating || !damageInput}
                    className="px-4 py-2 bg-red-600/80 hover:bg-red-600 disabled:bg-red-600/30 rounded text-sm font-semibold text-white transition-colors"
                  >
                    Apply
                  </button>
                </div>
              </div>

              {/* Heal */}
              <div>
                <label className="text-xs text-green-300 block mb-1">Heal</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={healInput}
                    onChange={(e) => setHealInput(e.target.value)}
                    placeholder="Amount"
                    className="flex-1 bg-green-950/50 border border-green-400/30 rounded px-3 py-2 text-sm text-green-100 placeholder-green-400/40"
                    disabled={isUpdating}
                  />
                  <button
                    onClick={() => {
                      heal();
                      setShowModal(false);
                    }}
                    disabled={isUpdating || !healInput}
                    className="px-4 py-2 bg-green-600/80 hover:bg-green-600 disabled:bg-green-600/30 rounded text-sm font-semibold text-white transition-colors"
                  >
                    Apply
                  </button>
                </div>
              </div>

              {/* Add Temp HP */}
              <div>
                <label className="text-xs text-cyan-300 block mb-1">Add Temporary HP</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={tempInput}
                    onChange={(e) => setTempInput(e.target.value)}
                    placeholder="Amount"
                    className="flex-1 bg-cyan-950/50 border border-cyan-400/30 rounded px-3 py-2 text-sm text-cyan-100 placeholder-cyan-400/40"
                    disabled={isUpdating}
                  />
                  <button
                    onClick={() => {
                      addTempHp();
                      setShowModal(false);
                    }}
                    disabled={isUpdating || !tempInput}
                    className="px-4 py-2 bg-cyan-600/80 hover:bg-cyan-600 disabled:bg-cyan-600/30 rounded text-sm font-semibold text-white transition-colors"
                  >
                    Apply
                  </button>
                </div>
              </div>

              {/* Reset Button */}
              <div className="pt-2 border-t border-gray-700">
                <button
                  onClick={resetHealth}
                  disabled={isUpdating}
                  className="w-full px-4 py-2 bg-gray-600/80 hover:bg-gray-600 disabled:bg-gray-600/30 rounded text-sm font-semibold text-white transition-colors"
                >
                  Reset to Full Health
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
