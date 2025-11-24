import fs from 'fs';
import type { DndBeyondCharacter } from '../lib/types';

const json: DndBeyondCharacter = JSON.parse(
  fs.readFileSync('../context/sampleCharacter.json', 'utf-8')
);

console.log('\n🔍 Checking class modifiers for saving throws...\n');

json.data.modifiers.class.forEach((mod, i) => {
  if (mod.subType && mod.subType.includes('saving')) {
    console.log(`Modifier ${i}:`, {
      type: mod.type,
      subType: mod.subType,
      friendlyTypeName: mod.friendlyTypeName,
      friendlySubtypeName: mod.friendlySubtypeName,
    });
  }
});

console.log('\n🧪 Testing parser logic...\n');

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
    console.log('✓ Found proficiency modifier:', mod.subType);

    // Handle both singular and plural forms
    const fullName = mod.subType
      .replace('-saving-throws', '')
      .replace('-saving-throw', '')
      .toUpperCase();

    // Map full name to abbreviation
    const abbreviation = abilityNameMap[fullName];

    console.log('  → Full name:', fullName);
    console.log('  → Abbreviation:', abbreviation);

    if (abbreviation) {
      proficientSaves.add(abbreviation);
    }
  }
});

console.log('\n📊 Proficient saves:', Array.from(proficientSaves));
