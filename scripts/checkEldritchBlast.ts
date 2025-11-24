import { supabase } from '../lib/supabase';

async function checkEldritchBlast() {
  const { data: attacks } = await supabase
    .from('attacks')
    .select('*')
    .eq('character_id', 'b7b8a850-27a6-49a7-bbea-f7f4d93bd853')
    .ilike('name', '%eldritch%');

  console.log('Eldritch Blast attack:');
  attacks?.forEach(a => {
    console.log(`  Name: ${a.name}`);
    console.log(`  To Hit: +${a.to_hit}`);
    console.log(`  Damage: ${a.damage_dice}+${a.damage_bonus} ${a.damage_type}`);
  });

  // Also check charisma
  const { data: abilities } = await supabase
    .from('ability_scores')
    .select('charisma, cha_modifier')
    .eq('character_id', 'b7b8a850-27a6-49a7-bbea-f7f4d93bd853')
    .single();

  console.log('\nCharisma:');
  console.log(`  Score: ${abilities?.charisma}`);
  console.log(`  Modifier: ${abilities?.cha_modifier}`);

  // Calculate what it should be
  const proficiency = 2; // Level 2
  const chaModifier = abilities?.cha_modifier || 0;
  console.log(`\nShould be:`);
  console.log(`  To Hit: +${proficiency + chaModifier} (prof ${proficiency} + cha ${chaModifier})`);
  console.log(`  Damage: 1d10+${chaModifier} (cha ${chaModifier})`);

  process.exit(0);
}

checkEldritchBlast();
