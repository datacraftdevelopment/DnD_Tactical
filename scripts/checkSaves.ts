import { supabase } from '../lib/supabase';

async function checkSavingThrows() {
  const { data: character } = await supabase
    .from('characters')
    .select('id, name')
    .order('created_at', { ascending: false })
    .limit(1)
    .single();

  if (!character) {
    console.log('❌ No character found');
    return;
  }

  console.log(`\n📊 Checking saving throws for: ${character.name}`);

  const { data: saves } = await supabase
    .from('saving_throws')
    .select('*')
    .eq('character_id', character.id)
    .order('ability');

  console.log('\nSaving Throws:');
  saves?.forEach(save => {
    const prof = save.proficient ? '● PROFICIENT' : '';
    console.log(`  ${save.ability}: ${save.modifier >= 0 ? '+' : ''}${save.modifier} ${prof}`);
  });

  const { data: skills } = await supabase
    .from('skills')
    .select('*')
    .eq('character_id', character.id)
    .order('name');

  console.log('\nSkills:');
  skills?.forEach(skill => {
    const prof = skill.proficient ? '●' : ' ';
    const exp = skill.expertise ? '[EXP]' : '';
    console.log(`  ${prof} ${skill.name} (${skill.ability}): ${skill.modifier >= 0 ? '+' : ''}${skill.modifier} ${exp}`);
  });
}

checkSavingThrows();
