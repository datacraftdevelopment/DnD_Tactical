'use client'

import { useState } from 'react'
import { CharacterHeader } from './CharacterHeader'
import { CharacterSheet } from './CharacterSheet'
import type { Character, AbilityScores, Skill, SavingThrow, Attack, Spell, Resource } from '@/lib/types'

interface DiceRoll {
  // Core d20 fields (for ability checks and attacks)
  d20_1: number
  d20_2?: number
  mode: 'normal' | 'advantage' | 'disadvantage'
  modifier: number
  total: number

  // Roll type identification
  rollType: 'ability_check' | 'attack' | 'damage'

  // Attack-specific fields
  attackTotal?: number        // Attack roll total (hit value)
  criticalHit?: boolean
  criticalMiss?: boolean

  // Damage-specific fields
  damageDice?: string         // e.g., "1d10", "2d6"
  damageRolls?: number[]      // Individual die results [5, 3, 7]
  damageBonus?: number
  totalDamage?: number
  damageType?: string         // e.g., "force", "necrotic"

  // Multi-attack info
  beamNumber?: number         // e.g., 1 (for "Beam 1/3")
  totalBeams?: number         // e.g., 3
}

interface CombatInterfaceProps {
  character: Character
  abilityScores: AbilityScores
  skills: Skill[]
  savingThrows: SavingThrow[]
  attacks: Attack[]
  spells: Spell[]
  resources: Resource[]
}

export function CombatInterface(props: CombatInterfaceProps) {
  const [currentRoll, setCurrentRoll] = useState<DiceRoll | null>(null)
  const [rollName, setRollName] = useState<string | null>(null)

  return (
    <>
      {/* Character Header with Dice Roller */}
      <CharacterHeader
        character={props.character}
        abilityScores={props.abilityScores}
        currentRoll={currentRoll}
        rollName={rollName}
      />

      {/* Character Sheet */}
      <CharacterSheet
        {...props}
        onRollUpdate={(roll, name) => {
          setCurrentRoll(roll)
          setRollName(name)
        }}
      />
    </>
  )
}
