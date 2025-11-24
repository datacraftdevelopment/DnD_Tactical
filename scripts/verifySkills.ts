import fs from 'fs';
import type { DndBeyondCharacter } from '../lib/types';

const json: DndBeyondCharacter = JSON.parse(
  fs.readFileSync('../context/sampleCharacter.json', 'utf-8')
);

console.log('\n🔍 Checking skill proficiencies from JSON...\n');

console.log('Class Modifiers:');
json.data.modifiers.class.forEach((mod, i) => {
  if (mod.type === 'proficiency' && mod.subType && !mod.subType.includes('saving-throw')) {
    console.log(`  ${mod.friendlySubtypeName || mod.subType}: ${mod.type}`);
  }
  if (mod.type === 'expertise') {
    console.log(`  ${mod.friendlySubtypeName || mod.subType}: EXPERTISE`);
  }
});

console.log('\nBackground Modifiers:');
if (json.data.modifiers.background) {
  json.data.modifiers.background.forEach((mod: any) => {
    if (mod.type === 'proficiency' && mod.subType && !mod.subType.includes('saving-throw')) {
      console.log(`  ${mod.friendlySubtypeName || mod.subType}: ${mod.type}`);
    }
  });
}

console.log('\nRace Modifiers:');
json.data.modifiers.race?.forEach((mod: any) => {
  if (mod.type === 'proficiency' && mod.subType && !mod.subType.includes('saving-throw')) {
    console.log(`  ${mod.friendlySubtypeName || mod.subType}: ${mod.type}`);
  }
});

// Calculate expected skill bonuses
const stats = json.data.stats;
const abilityScores = {
  STR: stats.find(s => s.id === 1)?.value || 10,
  DEX: stats.find(s => s.id === 2)?.value || 10,
  CON: stats.find(s => s.id === 3)?.value || 10,
  INT: stats.find(s => s.id === 4)?.value || 10,
  WIS: stats.find(s => s.id === 5)?.value || 10,
  CHA: stats.find(s => s.id === 6)?.value || 10,
};

const proficiencyBonus = 2;

console.log('\n📊 Ability Scores:');
Object.entries(abilityScores).forEach(([ability, score]) => {
  const modifier = Math.floor((score - 10) / 2);
  console.log(`  ${ability}: ${score} (${modifier >= 0 ? '+' : ''}${modifier})`);
});
