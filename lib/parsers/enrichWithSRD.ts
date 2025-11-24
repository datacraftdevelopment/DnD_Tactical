import type { Spell, Attack, SRDSpell } from '../types';

const SRD_API_BASE = 'https://www.dnd5eapi.co/api';

// Fetch spell data from 5e SRD API
export async function fetchSpellFromSRD(spellName: string): Promise<SRDSpell | null> {
  try {
    const spellIndex = spellName.toLowerCase().replace(/\s+/g, '-').replace(/'/g, '');
    const response = await fetch(`${SRD_API_BASE}/spells/${spellIndex}`);

    if (!response.ok) {
      console.warn(`Failed to fetch spell "${spellName}" from SRD API`);
      return null;
    }

    return await response.json();
  } catch (error) {
    console.error(`Error fetching spell "${spellName}":`, error);
    return null;
  }
}

// Enrich a spell with SRD data
export async function enrichSpellWithSRD(
  spell: Omit<Spell, 'id' | 'character_id' | 'created_at'>,
  srdData?: SRDSpell
): Promise<Omit<Spell, 'id' | 'character_id' | 'created_at'>> {
  if (!srdData) {
    srdData = await fetchSpellFromSRD(spell.name);
  }

  if (!srdData) {
    return spell; // Return original if no SRD data
  }

  // Merge SRD data into spell
  return {
    ...spell,
    srd_id: srdData.index,
    description: srdData.desc.join('\n\n'),
    // Prefer D&D Beyond data, fall back to SRD
    damage_dice: spell.damage_dice || srdData.damage?.damage_at_character_level?.['1'],
    damage_type: spell.damage_type || srdData.damage?.damage_type.name.toLowerCase(),
    save_type: spell.save_type || srdData.dc?.dc_type.name.substring(0, 3).toUpperCase(),
  };
}

// Create attack record from cantrip
export async function createAttackFromCantrip(
  spell: Omit<Spell, 'id' | 'character_id' | 'created_at'>,
  characterLevel: number,
  abilityModifier: number,
  proficiencyBonus: number,
  srdData?: SRDSpell
): Promise<Omit<Attack, 'id' | 'character_id' | 'created_at'> | null> {
  // Only process attack cantrips
  if (spell.level !== 0 || !spell.attack_type) {
    return null;
  }

  if (!srdData) {
    srdData = await fetchSpellFromSRD(spell.name);
  }

  // Calculate number of beams/attacks for Eldritch Blast
  let beams = 1;
  if (spell.name === 'Eldritch Blast') {
    if (characterLevel >= 17) beams = 4;
    else if (characterLevel >= 11) beams = 3;
    else if (characterLevel >= 5) beams = 2;
  }

  // Calculate to-hit bonus
  const toHit = proficiencyBonus + abilityModifier;

  // Get damage dice
  const damageDice = spell.damage_dice || srdData?.damage?.damage_at_character_level?.[String(characterLevel)] || '1d10';

  return {
    name: spell.name,
    attack_type: spell.attack_type as any,
    action_type: spell.action_type as any || 'action',
    to_hit: toHit,
    damage_dice: damageDice,
    damage_bonus: abilityModifier,
    damage_type: spell.damage_type || 'force',
    range_normal: spell.range_value || 120,
    range_long: undefined,
    beams,
    properties: {},
    description: spell.description,
  };
}

// Create attack record from weapon
export function createWeaponAttack(
  weaponName: string,
  characterLevel: number,
  strModifier: number,
  dexModifier: number,
  proficiencyBonus: number
): Omit<Attack, 'id' | 'character_id' | 'created_at'> {
  // Simple weapon definitions (expand as needed)
  const weapons: Record<string, {
    dice: string;
    type: string;
    range?: number;
    rangeType: 'melee_weapon' | 'ranged_weapon';
    finesse?: boolean;
  }> = {
    Dagger: {
      dice: '1d4',
      type: 'piercing',
      range: 20,
      rangeType: 'ranged_weapon',
      finesse: true,
    },
    Shortsword: {
      dice: '1d6',
      type: 'piercing',
      rangeType: 'melee_weapon',
      finesse: true,
    },
    Longsword: {
      dice: '1d8',
      type: 'slashing',
      rangeType: 'melee_weapon',
    },
  };

  const weapon = weapons[weaponName];
  if (!weapon) {
    throw new Error(`Unknown weapon: ${weaponName}`);
  }

  // Use DEX for finesse/ranged, STR for others
  const usesDex = weapon.finesse || weapon.rangeType === 'ranged_weapon';
  const abilityMod = usesDex ? dexModifier : strModifier;

  return {
    name: weaponName,
    attack_type: weapon.rangeType,
    action_type: 'action',
    to_hit: proficiencyBonus + abilityMod,
    damage_dice: weapon.dice,
    damage_bonus: abilityMod,
    damage_type: weapon.type,
    range_normal: weapon.range,
    range_long: weapon.range ? weapon.range * 3 : undefined,
    beams: 1,
    properties: weapon.finesse ? { finesse: true } : {},
  };
}

// Batch enrich all spells with SRD data
export async function enrichSpellsWithSRD(
  spells: Omit<Spell, 'id' | 'character_id' | 'created_at'>[]
): Promise<Omit<Spell, 'id' | 'character_id' | 'created_at'>[]> {
  const enrichedSpells = await Promise.all(
    spells.map(spell => enrichSpellWithSRD(spell))
  );

  return enrichedSpells;
}

// Create attacks from character's spells and weapons
export async function createAttacksFromCharacter(
  spells: Omit<Spell, 'id' | 'character_id' | 'created_at'>[],
  characterLevel: number,
  abilityModifier: number,
  strModifier: number,
  dexModifier: number,
  proficiencyBonus: number,
  weapons: string[] = ['Dagger'] // Default weapons
): Promise<Omit<Attack, 'id' | 'character_id' | 'created_at'>[]> {
  const attacks: Omit<Attack, 'id' | 'character_id' | 'created_at'>[] = [];

  // Create attacks from cantrips
  for (const spell of spells) {
    if (spell.level === 0 && spell.attack_type) {
      const attack = await createAttackFromCantrip(
        spell,
        characterLevel,
        abilityModifier,
        proficiencyBonus
      );
      if (attack) {
        attacks.push(attack);
      }
    }
  }

  // Create weapon attacks
  for (const weaponName of weapons) {
    try {
      const attack = createWeaponAttack(
        weaponName,
        characterLevel,
        strModifier,
        dexModifier,
        proficiencyBonus
      );
      attacks.push(attack);
    } catch (error) {
      console.warn(`Failed to create weapon attack for ${weaponName}:`, error);
    }
  }

  return attacks;
}
