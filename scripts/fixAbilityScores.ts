import { supabase } from '../lib/supabase';

async function fixAbilityScores() {
  const characterId = 'b7b8a850-27a6-49a7-bbea-f7f4d93bd853';

  console.log('Updating ability scores to correct values:');
  console.log('  Charisma: 18 (modifier +4)');
  console.log('  Dexterity: 16 (modifier +3)');

  // Update ability_scores table (modifiers are auto-calculated)
  const { error: abilityError } = await supabase
    .from('ability_scores')
    .update({
      charisma: 18,
      dexterity: 16
    })
    .eq('character_id', characterId);

  if (abilityError) {
    console.error('Error updating ability scores:', abilityError);
    process.exit(1);
  }

  console.log('✓ Updated ability_scores table');

  // Update saving throws for Charisma
  const { error: saveError } = await supabase
    .from('saving_throws')
    .update({ modifier: 4 })
    .eq('character_id', characterId)
    .eq('ability', 'cha');

  if (saveError) {
    console.error('Error updating Charisma save:', saveError);
    process.exit(1);
  }

  console.log('✓ Updated Charisma saving throw to +4');

  // Update saving throws for Dexterity
  const { error: dexSaveError } = await supabase
    .from('saving_throws')
    .update({ modifier: 3 })
    .eq('character_id', characterId)
    .eq('ability', 'dex');

  if (dexSaveError) {
    console.error('Error updating Dexterity save:', dexSaveError);
    process.exit(1);
  }

  console.log('✓ Updated Dexterity saving throw to +3');

  // Update skills that use Charisma
  const charismaSkills = ['Deception', 'Intimidation', 'Performance', 'Persuasion'];
  for (const skillName of charismaSkills) {
    const { data: skill } = await supabase
      .from('skills')
      .select('proficient')
      .eq('character_id', characterId)
      .eq('name', skillName)
      .single();

    const newModifier = skill?.proficient ? 6 : 4; // +4 Cha, +2 prof if proficient

    const { error } = await supabase
      .from('skills')
      .update({ modifier: newModifier })
      .eq('character_id', characterId)
      .eq('name', skillName);

    if (error) {
      console.error(`Error updating ${skillName}:`, error);
    } else {
      console.log(`✓ Updated ${skillName} to ${newModifier >= 0 ? '+' : ''}${newModifier}`);
    }
  }

  // Update skills that use Dexterity
  const dexteritySkills = ['Acrobatics', 'Sleight of Hand', 'Stealth'];
  for (const skillName of dexteritySkills) {
    const { data: skill } = await supabase
      .from('skills')
      .select('proficient')
      .eq('character_id', characterId)
      .eq('name', skillName)
      .single();

    const newModifier = skill?.proficient ? 5 : 3; // +3 Dex, +2 prof if proficient

    const { error } = await supabase
      .from('skills')
      .update({ modifier: newModifier })
      .eq('character_id', characterId)
      .eq('name', skillName);

    if (error) {
      console.error(`Error updating ${skillName}:`, error);
    } else {
      console.log(`✓ Updated ${skillName} to ${newModifier >= 0 ? '+' : ''}${newModifier}`);
    }
  }

  // Update Eldritch Blast attack (uses Charisma)
  // To hit: Proficiency (+2) + Charisma (+4) = +6
  // Damage bonus: Charisma (+4)
  const { error: attackError } = await supabase
    .from('attacks')
    .update({
      to_hit: 6,
      damage_bonus: 4
    })
    .eq('character_id', characterId)
    .ilike('name', '%eldritch%');

  if (attackError) {
    console.error('Error updating Eldritch Blast:', attackError);
  } else {
    console.log('✓ Updated Eldritch Blast: to_hit +6, damage_bonus +4');
  }

  // Update Initiative (uses Dexterity)
  const { error: initError } = await supabase
    .from('characters')
    .update({ initiative_modifier: 3 })
    .eq('id', characterId);

  if (initError) {
    console.error('Error updating initiative:', initError);
  } else {
    console.log('✓ Updated initiative modifier to +3');
  }

  console.log('\n✅ All ability scores and dependent stats updated!');
  process.exit(0);
}

fixAbilityScores();
