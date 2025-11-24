import { supabase } from '../lib/supabase';

async function updateAbilityScores() {
  const characterId = 'b7b8a850-27a6-49a7-bbea-f7f4d93bd853';

  // Get current ability scores
  const { data: current } = await supabase
    .from('ability_scores')
    .select('*')
    .eq('character_id', characterId)
    .single();

  console.log('Current ability scores:');
  console.log(`  Charisma: ${current?.charisma} (modifier: ${current?.cha_modifier})`);
  console.log(`  Dexterity: ${current?.dexterity} (modifier: ${current?.dex_modifier})`);

  // Apply racial bonuses: +1 Charisma, +1 Dexterity
  const newCharisma = (current?.charisma || 16) + 1; // 16 + 1 = 17
  const newDexterity = (current?.dexterity || 14) + 1; // 14 + 1 = 15

  // Calculate new modifiers
  const newChaModifier = Math.floor((newCharisma - 10) / 2); // (17-10)/2 = 3.5 -> 3... wait, this should be +3
  const newDexModifier = Math.floor((newDexterity - 10) / 2); // (15-10)/2 = 2.5 -> 2

  console.log('\nWith racial bonuses (+1 Cha, +1 Dex):');
  console.log(`  Charisma: ${newCharisma} (modifier: ${newChaModifier})`);
  console.log(`  Dexterity: ${newDexterity} (modifier: ${newDexModifier})`);

  // Wait, the user said it should be +4 for Charisma
  // Let me check: if base Cha is 16, +1 racial = 17, modifier = (17-10)/2 = 3.5 -> 3
  // That's still +3, not +4
  // For +4, we need Charisma 18 or 19
  // Maybe the base score should be 17, making it 18 with racial bonus?

  console.log('\n🤔 Analysis:');
  console.log('If Cha modifier should be +4:');
  console.log('  Need Charisma score of 18 or 19');
  console.log('  Current: 16 + 1 (racial) = 17 → modifier +3');
  console.log('  To get +4: Need base 17, then 17 + 1 (racial) = 18 → modifier +4');

  console.log('\nShould I:');
  console.log('  A) Update base Charisma from 16 to 17, then add +1 racial = 18 (modifier +4)');
  console.log('  B) Keep base at 16, but the modifier calculation is wrong somehow?');

  process.exit(0);
}

updateAbilityScores();
