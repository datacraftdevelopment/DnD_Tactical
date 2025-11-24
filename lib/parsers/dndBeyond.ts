import type { DndBeyondCharacter, Character, AbilityScores, Skill, SavingThrow, Resource, Attack, Spell } from '../types';

// Skill definitions (from D&D 5e SRD)
const SKILLS = [
  { name: 'Acrobatics', ability: 'DEX' },
  { name: 'Animal Handling', ability: 'WIS' },
  { name: 'Arcana', ability: 'INT' },
  { name: 'Athletics', ability: 'STR' },
  { name: 'Deception', ability: 'CHA' },
  { name: 'History', ability: 'INT' },
  { name: 'Insight', ability: 'WIS' },
  { name: 'Intimidation', ability: 'CHA' },
  { name: 'Investigation', ability: 'INT' },
  { name: 'Medicine', ability: 'WIS' },
  { name: 'Nature', ability: 'INT' },
  { name: 'Perception', ability: 'WIS' },
  { name: 'Performance', ability: 'CHA' },
  { name: 'Persuasion', ability: 'CHA' },
  { name: 'Religion', ability: 'INT' },
  { name: 'Sleight of Hand', ability: 'DEX' },
  { name: 'Stealth', ability: 'DEX' },
  { name: 'Survival', ability: 'WIS' },
] as const;

// Calculate ability modifier from score
function calculateModifier(score: number): number {
  return Math.floor((score - 10) / 2);
}

// Calculate proficiency bonus by level
function calculateProficiencyBonus(level: number): number {
  return Math.floor((level - 1) / 4) + 2;
}

// Parse character basics
export function parseCharacterBasics(json: DndBeyondCharacter): Omit<Character, 'id' | 'created_at' | 'updated_at'> {
  const mainClass = json.data.classes.find(c => c.isStartingClass) || json.data.classes[0];
  const totalLevel = json.data.classes.reduce((sum, c) => sum + c.level, 0);

  return {
    name: json.data.name,
    level: totalLevel,
    class: mainClass.definition.name,
    subclass: mainClass.subclassDefinition?.name,
    race: json.data.race.fullName,
    hp_current: json.data.baseHitPoints,
    hp_max: json.data.baseHitPoints,
    proficiency_bonus: calculateProficiencyBonus(totalLevel),
  };
}

// Parse ability scores
export function parseAbilityScores(
  json: DndBeyondCharacter,
  backgroundBonuses?: { str?: number; dex?: number; con?: number; int?: number; wis?: number; cha?: number }
): Omit<AbilityScores, 'id' | 'character_id' | 'str_modifier' | 'dex_modifier' | 'con_modifier' | 'int_modifier' | 'wis_modifier' | 'cha_modifier'> {
  const stats = json.data.stats;

  // D&D Beyond JSON should include all racial/background bonuses in stats,
  // but if the JSON is from before 2024 rules, you can manually add background bonuses here
  const bonuses = backgroundBonuses || {};

  return {
    strength: (stats.find(s => s.id === 1)?.value || 10) + (bonuses.str || 0),
    dexterity: (stats.find(s => s.id === 2)?.value || 10) + (bonuses.dex || 0),
    constitution: (stats.find(s => s.id === 3)?.value || 10) + (bonuses.con || 0),
    intelligence: (stats.find(s => s.id === 4)?.value || 10) + (bonuses.int || 0),
    wisdom: (stats.find(s => s.id === 5)?.value || 10) + (bonuses.wis || 0),
    charisma: (stats.find(s => s.id === 6)?.value || 10) + (bonuses.cha || 0),
  };
}

// Parse skills with proficiencies
export function parseSkills(
  json: DndBeyondCharacter,
  abilityScores: Omit<AbilityScores, 'id' | 'character_id'>,
  proficiencyBonus: number
): Omit<Skill, 'id' | 'character_id'>[] {
  const abilityMap: Record<string, number> = {
    STR: abilityScores.strength,
    DEX: abilityScores.dexterity,
    CON: abilityScores.constitution,
    INT: abilityScores.intelligence,
    WIS: abilityScores.wisdom,
    CHA: abilityScores.charisma,
  };

  // Find proficiency modifiers from class/race/background
  const proficientSkills = new Set<string>();
  const expertiseSkills = new Set<string>();

  // Check class modifiers for skill proficiencies
  json.data.modifiers.class.forEach(mod => {
    if (mod.type === 'proficiency') {
      const skillName = SKILLS.find(s =>
        s.name.toLowerCase().replace(/\s+/g, '-') === mod.subType
      )?.name;
      if (skillName) {
        proficientSkills.add(skillName);
      }
    }
    if (mod.type === 'expertise') {
      const skillName = SKILLS.find(s =>
        s.name.toLowerCase().replace(/\s+/g, '-') === mod.subType
      )?.name;
      if (skillName) {
        expertiseSkills.add(skillName);
      }
    }
  });

  // Background proficiencies
  json.data.modifiers.background?.forEach((mod: any) => {
    if (mod.type === 'proficiency') {
      const skillName = SKILLS.find(s =>
        s.name.toLowerCase().replace(/\s+/g, '-') === mod.subType
      )?.name;
      if (skillName) {
        proficientSkills.add(skillName);
      }
    }
  });

  // Race proficiencies
  json.data.modifiers.race?.forEach((mod: any) => {
    if (mod.type === 'proficiency') {
      const skillName = SKILLS.find(s =>
        s.name.toLowerCase().replace(/\s+/g, '-') === mod.subType
      )?.name;
      if (skillName) {
        proficientSkills.add(skillName);
      }
    }
  });

  return SKILLS.map(skill => {
    const abilityMod = calculateModifier(abilityMap[skill.ability]);
    const proficient = proficientSkills.has(skill.name);
    const expertise = expertiseSkills.has(skill.name);

    let modifier = abilityMod;
    if (expertise) {
      modifier += proficiencyBonus * 2;
    } else if (proficient) {
      modifier += proficiencyBonus;
    }

    return {
      name: skill.name,
      ability: skill.ability,
      proficient,
      expertise,
      modifier,
    };
  });
}

// Parse saving throws
export function parseSavingThrows(
  json: DndBeyondCharacter,
  abilityScores: Omit<AbilityScores, 'id' | 'character_id'>,
  proficiencyBonus: number
): Omit<SavingThrow, 'id' | 'character_id'>[] {
  const abilityMap: Record<string, number> = {
    STR: abilityScores.strength,
    DEX: abilityScores.dexterity,
    CON: abilityScores.constitution,
    INT: abilityScores.intelligence,
    WIS: abilityScores.wisdom,
    CHA: abilityScores.charisma,
  };

  // Find saving throw proficiencies from class
  const proficientSaves = new Set<string>();
  const abilityNameMap: Record<string, string> = {
    STRENGTH: 'STR',
    DEXTERITY: 'DEX',
    CONSTITUTION: 'CON',
    INTELLIGENCE: 'INT',
    WISDOM: 'WIS',
    CHARISMA: 'CHA',
  };

  json.data.modifiers.class.forEach(mod => {
    if (mod.type === 'proficiency' && mod.subType.includes('-saving-throw')) {
      // Handle both singular and plural forms
      const fullName = mod.subType
        .replace('-saving-throws', '')
        .replace('-saving-throw', '')
        .toUpperCase();

      // Map full name to abbreviation
      const abbreviation = abilityNameMap[fullName];
      if (abbreviation) {
        proficientSaves.add(abbreviation);
      }
    }
  });

  return Object.entries(abilityMap).map(([ability, score]) => {
    const abilityMod = calculateModifier(score);
    const proficient = proficientSaves.has(ability);

    return {
      ability,
      proficient,
      modifier: proficient ? abilityMod + proficiencyBonus : abilityMod,
    };
  });
}

// Parse resources (spell slots, limited uses)
export function parseResources(
  json: DndBeyondCharacter,
  level: number
): Omit<Resource, 'id' | 'character_id' | 'created_at'>[] {
  const resources: Omit<Resource, 'id' | 'character_id' | 'created_at'>[] = [];

  // Warlock Pact Magic spell slots (short rest recovery)
  const warlockClass = json.data.classes.find(c => c.definition.name === 'Warlock');
  if (warlockClass) {
    const warlockLevel = warlockClass.level;
    // Warlock spell slot level and count
    const slotLevel = Math.min(Math.ceil(warlockLevel / 2), 5);
    const slotCount = warlockLevel < 2 ? 1 : warlockLevel < 11 ? 2 : warlockLevel < 17 ? 3 : 4;

    resources.push({
      name: `Level ${slotLevel} Spell Slots`,
      resource_type: 'spell_slot',
      current: slotCount,
      max: slotCount,
      reset_type: 'short_rest',
      level: slotLevel,
    });
  }

  // Find limited use abilities from class actions
  json.data.actions.class.forEach(action => {
    if (action.limitedUse) {
      const lu = action.limitedUse;
      resources.push({
        name: action.name,
        resource_type: 'limited_use',
        current: lu.maxUses - (lu.numberUsed || 0),
        max: lu.maxUses,
        reset_type: lu.resetType === 1 ? 'short_rest' : 'long_rest',
      });
    }
  });

  // Find limited use abilities from feats
  json.data.actions.feat?.forEach((action: any) => {
    if (action.limitedUse) {
      const lu = action.limitedUse;
      resources.push({
        name: action.name,
        resource_type: 'limited_use',
        current: lu.maxUses - (lu.numberUsed || 0),
        max: lu.maxUses,
        reset_type: lu.resetType === 1 ? 'short_rest' : 'long_rest',
      });
    }
  });

  return resources;
}

// Parse known spells (will be enriched with 5e API data later)
export function parseSpells(
  json: DndBeyondCharacter,
  characterLevel: number,
  chaModifier: number
): Omit<Spell, 'id' | 'character_id' | 'created_at'>[] {
  const spells: Omit<Spell, 'id' | 'character_id' | 'created_at'>[] = [];
  const saveDC = 8 + calculateProficiencyBonus(characterLevel) + chaModifier;

  // Parse spells from classSpells array
  json.data.classSpells?.forEach(spellList => {
    spellList.spells.forEach(spell => {
      const def = spell.definition;

      // Extract damage info
      const damageModifier = def.modifiers.find(m => m.type === 'damage');

      // Determine action type
      let actionType: string | undefined = 'action';
      if (def.activation.activationType === 2) actionType = 'bonus_action';
      if (def.activation.activationType === 4) actionType = 'reaction';

      spells.push({
        srd_id: def.name.toLowerCase().replace(/\s+/g, '-'),
        name: def.name,
        level: def.level,
        school: def.school,
        casting_time: `${def.activation.activationTime} ${def.activation.activationType === 1 ? 'action' : 'bonus action'}`,
        range_value: def.range.rangeValue,
        range_type: def.range.origin.toLowerCase(),
        duration: def.duration.durationType,
        concentration: def.concentration,
        ritual: def.ritual,
        components: def.components.map(c => {
          if (c === 1) return 'V';
          if (c === 2) return 'S';
          if (c === 3) return 'M';
          return '';
        }).filter(Boolean),
        description: def.description,
        attack_type: def.requiresAttackRoll ? (def.range.origin === 'Ranged' ? 'ranged_spell_attack' : 'melee_spell_attack') : undefined,
        save_type: def.saveDcAbilityId ? ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA'][def.saveDcAbilityId - 1] : undefined,
        save_dc: def.requiresSavingThrow ? saveDC : undefined,
        damage_dice: damageModifier?.die?.diceString,
        damage_type: damageModifier?.subType,
        scaling: def.atHigherLevels.higherLevelDefinitions.length > 0 ? def.atHigherLevels : undefined,
        action_type: actionType,
        uses_spell_slot: def.level > 0,
      });
    });
  });

  return spells;
}

// Full parser that combines all data
export function parseCharacter(
  json: DndBeyondCharacter,
  backgroundBonuses?: { str?: number; dex?: number; con?: number; int?: number; wis?: number; cha?: number }
) {
  const character = parseCharacterBasics(json);
  const abilityScores = parseAbilityScores(json, backgroundBonuses);
  const skills = parseSkills(json, abilityScores, character.proficiency_bonus);
  const savingThrows = parseSavingThrows(json, abilityScores, character.proficiency_bonus);
  const resources = parseResources(json, character.level);
  const spells = parseSpells(
    json,
    character.level,
    calculateModifier(abilityScores.charisma)
  );

  return {
    character,
    abilityScores,
    skills,
    savingThrows,
    resources,
    spells,
  };
}
