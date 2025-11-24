-- D&D Combat Sheet Database Schema
-- Version 1: Core character data, attacks, spells, resources

-- Characters table
CREATE TABLE characters (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  level INTEGER NOT NULL DEFAULT 1,
  class TEXT NOT NULL,
  subclass TEXT,
  race TEXT NOT NULL,
  hp_current INTEGER NOT NULL,
  hp_max INTEGER NOT NULL,
  proficiency_bonus INTEGER NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Ability scores
CREATE TABLE ability_scores (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  character_id UUID REFERENCES characters(id) ON DELETE CASCADE,
  strength INTEGER NOT NULL,
  dexterity INTEGER NOT NULL,
  constitution INTEGER NOT NULL,
  intelligence INTEGER NOT NULL,
  wisdom INTEGER NOT NULL,
  charisma INTEGER NOT NULL,
  -- Calculated modifiers
  str_modifier INTEGER GENERATED ALWAYS AS (FLOOR((strength - 10) / 2)) STORED,
  dex_modifier INTEGER GENERATED ALWAYS AS (FLOOR((dexterity - 10) / 2)) STORED,
  con_modifier INTEGER GENERATED ALWAYS AS (FLOOR((constitution - 10) / 2)) STORED,
  int_modifier INTEGER GENERATED ALWAYS AS (FLOOR((intelligence - 10) / 2)) STORED,
  wis_modifier INTEGER GENERATED ALWAYS AS (FLOOR((wisdom - 10) / 2)) STORED,
  cha_modifier INTEGER GENERATED ALWAYS AS (FLOOR((charisma - 10) / 2)) STORED,
  UNIQUE(character_id)
);

-- Skills
CREATE TABLE skills (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  character_id UUID REFERENCES characters(id) ON DELETE CASCADE,
  name TEXT NOT NULL, -- e.g. "Arcana", "Stealth"
  ability TEXT NOT NULL, -- "INT", "DEX", etc.
  proficient BOOLEAN DEFAULT FALSE,
  expertise BOOLEAN DEFAULT FALSE,
  modifier INTEGER NOT NULL, -- Final calculated modifier
  UNIQUE(character_id, name)
);

-- Saving throws
CREATE TABLE saving_throws (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  character_id UUID REFERENCES characters(id) ON DELETE CASCADE,
  ability TEXT NOT NULL, -- "STR", "DEX", "CON", "INT", "WIS", "CHA"
  proficient BOOLEAN DEFAULT FALSE,
  modifier INTEGER NOT NULL,
  UNIQUE(character_id, ability)
);

-- Resources (spell slots, limited uses)
CREATE TABLE resources (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  character_id UUID REFERENCES characters(id) ON DELETE CASCADE,
  name TEXT NOT NULL, -- e.g. "Level 1 Spell Slots", "Lucky"
  resource_type TEXT NOT NULL, -- "spell_slot", "limited_use"
  current INTEGER NOT NULL,
  max INTEGER NOT NULL,
  reset_type TEXT NOT NULL, -- "short_rest", "long_rest", "dawn"
  level INTEGER, -- For spell slots
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(character_id, name)
);

-- Attacks (weapons + cantrips that require attack rolls)
CREATE TABLE attacks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  character_id UUID REFERENCES characters(id) ON DELETE CASCADE,
  name TEXT NOT NULL, -- e.g. "Eldritch Blast", "Dagger"
  attack_type TEXT NOT NULL, -- "melee_weapon", "ranged_weapon", "melee_spell", "ranged_spell"
  action_type TEXT NOT NULL, -- "action", "bonus_action", "reaction"
  to_hit INTEGER NOT NULL, -- +5, +4, etc.
  damage_dice TEXT NOT NULL, -- "1d10", "1d4", "2d6"
  damage_bonus INTEGER DEFAULT 0, -- +3, +2, etc.
  damage_type TEXT NOT NULL, -- "force", "piercing", "fire"
  range_normal INTEGER, -- 120, 20, etc.
  range_long INTEGER, -- null or extended range
  beams INTEGER DEFAULT 1, -- For multi-attack (Eldritch Blast)
  properties JSONB, -- Additional properties like versatile, finesse, etc.
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Spells
CREATE TABLE spells (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  character_id UUID REFERENCES characters(id) ON DELETE CASCADE,
  srd_id TEXT, -- Reference to 5e API spell ID
  name TEXT NOT NULL,
  level INTEGER NOT NULL, -- 0 for cantrips
  school TEXT NOT NULL, -- "Evocation", "Enchantment", etc.
  casting_time TEXT NOT NULL,
  range_value INTEGER,
  range_type TEXT, -- "feet", "self", "touch"
  duration TEXT,
  concentration BOOLEAN DEFAULT FALSE,
  ritual BOOLEAN DEFAULT FALSE,
  components JSONB, -- ["V", "S", "M"]
  description TEXT,
  attack_type TEXT, -- "ranged_spell_attack", "melee_spell_attack", null
  save_type TEXT, -- "DEX", "WIS", etc., or null
  save_dc INTEGER, -- Calculated save DC
  damage_dice TEXT, -- "2d10", "1d6", etc.
  damage_type TEXT, -- "fire", "necrotic", etc.
  scaling JSONB, -- How spell scales at higher levels
  action_type TEXT, -- "action", "bonus_action", "reaction"
  uses_spell_slot BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Combat log (session history)
CREATE TABLE combat_log (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  character_id UUID REFERENCES characters(id) ON DELETE CASCADE,
  session_id UUID, -- Group attacks by combat session
  round_number INTEGER,
  action_name TEXT NOT NULL,
  action_type TEXT, -- "attack", "spell", "other"
  hit_rolls JSONB, -- Array of hit roll results [{roll: 17, modifier: 5, total: 22}]
  damage_rolls JSONB, -- Array of damage results [{dice: "1d10", roll: 8, bonus: 3, total: 11, type: "force"}]
  total_damage INTEGER,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for common queries
CREATE INDEX idx_attacks_character ON attacks(character_id);
CREATE INDEX idx_spells_character ON spells(character_id);
CREATE INDEX idx_resources_character ON resources(character_id);
CREATE INDEX idx_combat_log_character ON combat_log(character_id);
CREATE INDEX idx_combat_log_session ON combat_log(session_id);

-- Enable Row Level Security
ALTER TABLE characters ENABLE ROW LEVEL SECURITY;
ALTER TABLE ability_scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE saving_throws ENABLE ROW LEVEL SECURITY;
ALTER TABLE resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE attacks ENABLE ROW LEVEL SECURITY;
ALTER TABLE spells ENABLE ROW LEVEL SECURITY;
ALTER TABLE combat_log ENABLE ROW LEVEL SECURITY;

-- RLS Policies (for now, allow all operations - we'll refine this later)
CREATE POLICY "Allow all operations" ON characters FOR ALL USING (true);
CREATE POLICY "Allow all operations" ON ability_scores FOR ALL USING (true);
CREATE POLICY "Allow all operations" ON skills FOR ALL USING (true);
CREATE POLICY "Allow all operations" ON saving_throws FOR ALL USING (true);
CREATE POLICY "Allow all operations" ON resources FOR ALL USING (true);
CREATE POLICY "Allow all operations" ON attacks FOR ALL USING (true);
CREATE POLICY "Allow all operations" ON spells FOR ALL USING (true);
CREATE POLICY "Allow all operations" ON combat_log FOR ALL USING (true);
