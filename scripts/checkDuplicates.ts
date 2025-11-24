import { supabase } from '../lib/supabase';

async function checkDuplicates() {
  const { data: attacks } = await supabase
    .from('attacks')
    .select('*')
    .eq('character_id', 'b7b8a850-27a6-49a7-bbea-f7f4d93bd853')
    .ilike('name', '%eldritch%');

  console.log('Eldritch Blast attacks found:', attacks?.length);
  attacks?.forEach((a, i) => {
    console.log(`\n${i + 1}. ${a.name}`);
    console.log(`   ID: ${a.id}`);
    console.log(`   Type: ${a.attack_type}`);
    console.log(`   Action: ${a.action_type}`);
    console.log(`   To Hit: +${a.to_hit}`);
    console.log(`   Damage: ${a.damage_dice}+${a.damage_bonus} ${a.damage_type}`);
    console.log(`   Beams: ${a.beams}`);
  });

  const { data: spells } = await supabase
    .from('spells')
    .select('*')
    .eq('character_id', 'b7b8a850-27a6-49a7-bbea-f7f4d93bd853')
    .ilike('name', '%eldritch%');

  console.log('\n\nEldritch Blast spells found:', spells?.length);
  spells?.forEach((s, i) => {
    console.log(`\n${i + 1}. ${s.name}`);
    console.log(`   ID: ${s.id}`);
    console.log(`   Level: ${s.level}`);
    console.log(`   Action: ${s.action_type}`);
    console.log(`   Attack Type: ${s.attack_type}`);
    console.log(`   Damage: ${s.damage_dice} ${s.damage_type}`);
  });

  process.exit(0);
}

checkDuplicates();
