// Database types matching our Supabase schema

export interface Character {
  id: string;
  name: string;
  level: number;
  class: string;
  subclass?: string;
  race: string;
  hp_current: number;
  hp_max: number;
  hp_temp: number;
  proficiency_bonus: number;
  created_at: string;
  updated_at: string;
}

export interface AbilityScores {
  id: string;
  character_id: string;
  strength: number;
  dexterity: number;
  constitution: number;
  intelligence: number;
  wisdom: number;
  charisma: number;
  str_modifier: number;
  dex_modifier: number;
  con_modifier: number;
  int_modifier: number;
  wis_modifier: number;
  cha_modifier: number;
}

export interface Skill {
  id: string;
  character_id: string;
  name: string;
  ability: string; // "INT", "DEX", etc.
  proficient: boolean;
  expertise: boolean;
  modifier: number;
}

export interface SavingThrow {
  id: string;
  character_id: string;
  ability: string;
  proficient: boolean;
  modifier: number;
}

export interface Resource {
  id: string;
  character_id: string;
  name: string;
  resource_type: 'spell_slot' | 'limited_use';
  current: number;
  max: number;
  reset_type: 'short_rest' | 'long_rest' | 'dawn';
  level?: number;
  description?: string;
  created_at: string;
}

export interface Attack {
  id: string;
  character_id: string;
  name: string;
  attack_type: 'melee_weapon' | 'ranged_weapon' | 'melee_spell' | 'ranged_spell';
  action_type: 'action' | 'bonus_action' | 'reaction';
  to_hit: number;
  damage_dice: string;
  damage_bonus: number;
  damage_type: string;
  range_normal?: number;
  range_long?: number;
  beams: number;
  properties?: Record<string, any>;
  description?: string;
  created_at: string;
}

export interface Spell {
  id: string;
  character_id: string;
  srd_id?: string;
  name: string;
  level: number;
  school: string;
  casting_time: string;
  range_value?: number;
  range_type?: string;
  duration?: string;
  concentration: boolean;
  ritual: boolean;
  components?: string[];
  description?: string;
  attack_type?: string;
  save_type?: string;
  save_dc?: number;
  damage_dice?: string;
  damage_type?: string;
  scaling?: Record<string, any>;
  action_type?: string;
  uses_spell_slot: boolean;
  created_at: string;
}

export interface CombatLogEntry {
  id: string;
  character_id: string;
  session_id?: string;
  round_number?: number;
  action_name: string;
  action_type?: string;
  hit_rolls?: HitRoll[];
  damage_rolls?: DamageRoll[];
  total_damage?: number;
  notes?: string;
  created_at: string;
}

export interface HitRoll {
  roll: number;
  modifier: number;
  total: number;
  advantage?: boolean;
  disadvantage?: boolean;
}

export interface DamageRoll {
  dice: string;
  roll: number;
  bonus: number;
  total: number;
  type: string;
}

// D&D Beyond JSON types (subset we care about)
export interface DndBeyondCharacter {
  data: {
    id: number;
    name: string;
    baseHitPoints: number;
    stats: Array<{
      id: number; // 1=STR, 2=DEX, 3=CON, 4=INT, 5=WIS, 6=CHA
      value: number;
    }>;
    classes: Array<{
      id: number;
      level: number;
      isStartingClass: boolean;
      definition: {
        name: string;
      };
      subclassDefinition?: {
        name: string;
      };
    }>;
    race: {
      fullName: string;
    };
    modifiers: {
      class: Array<{
        type: string;
        subType: string;
        value: number | null;
        statId: number | null;
        friendlyTypeName: string;
        componentId: number;
      }>;
      race: any[];
      background: any[];
      item: any[];
      feat: any[];
    };
    actions: {
      race: any[];
      class: any[];
      feat: any[];
    };
    classSpells: Array<{
      entityTypeId: number;
      characterClassId: number;
      spells: Array<{
          id: number;
          definition: {
            id: number;
            name: string;
            level: number;
            school: string;
            duration: {
              durationType: string;
            };
            activation: {
              activationTime: number;
              activationType: number;
            };
            range: {
              origin: string;
              rangeValue: number;
            };
            description: string;
            concentration: boolean;
            ritual: boolean;
            components: number[];
            attackType: number | null;
            saveDcAbilityId: number | null;
            requiresAttackRoll: boolean;
            requiresSavingThrow: boolean;
            modifiers: Array<{
              type: string;
              subType: string;
              die?: {
                diceString: string;
                diceCount: number;
                diceValue: number;
              };
            }>;
            atHigherLevels: {
              higherLevelDefinitions: Array<{
                level: number;
                typeId: number;
                value: number;
                details: string;
              }>;
            };
          };
        }>;
      }>;
    }>;
    spells: {
      class: any[];
      race: any[];
      background: any;
      item: any[];
      feat: any[];
    };
  };
}

// 5e SRD API types
export interface SRDSpell {
  index: string;
  name: string;
  desc: string[];
  higher_level?: string[];
  range: string;
  components: string[];
  material?: string;
  ritual: boolean;
  duration: string;
  concentration: boolean;
  casting_time: string;
  level: number;
  attack_type?: string;
  damage?: {
    damage_type: {
      index: string;
      name: string;
    };
    damage_at_slot_level?: Record<string, string>;
    damage_at_character_level?: Record<string, string>;
  };
  dc?: {
    dc_type: {
      index: string;
      name: string;
    };
    success_type: string;
  };
  school: {
    index: string;
    name: string;
  };
  classes: Array<{
    index: string;
    name: string;
  }>;
}

// Active buff/modifier interface
export interface ActiveBuff {
  id: string;
  name: string;
  type: 'hex' | 'bless' | 'other';
  damage_bonus?: string;  // e.g., "1d6"
  damage_type?: string;   // e.g., "necrotic"
  to_hit_bonus?: number;
  duration?: string;
  concentration: boolean;
  appliesTo: string[];    // Attack/spell IDs this buff applies to
}

// Full character data (joined from database)
export interface FullCharacterData {
  character: Character;
  abilityScores: AbilityScores;
  skills: Skill[];
  savingThrows: SavingThrow[];
  attacks: Attack[];
  spells: Spell[];
  resources: Resource[];
}
