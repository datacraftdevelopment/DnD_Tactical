import { readFile } from 'fs/promises';
import { createClient } from '@supabase/supabase-js';
import { parseCharacter } from '../lib/parsers/dndBeyond';
import { enrichSpellsWithSRD, createAttacksFromCharacter } from '../lib/parsers/enrichWithSRD';
import type { DndBeyondCharacter } from '../lib/types';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'http://127.0.0.1:54321';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0';

// Helper to upsert collection records (skills, saves, resources, etc.)
async function upsertCollection(
  supabase: any,
  table: string,
  characterId: string,
  records: any[],
  matchKey: string, // e.g., 'name' or 'ability'
  isUpdate: boolean
) {
  if (isUpdate) {
    // Delete unlocked records that are no longer in the new data
    const { data: existing } = await supabase
      .from(table)
      .select('*')
      .eq('character_id', characterId);

    const newKeys = new Set(records.map(r => r[matchKey]));
    const toDelete = (existing || []).filter((e: any) => !e.locked && !newKeys.has(e[matchKey]));

    if (toDelete.length > 0) {
      await supabase
        .from(table)
        .delete()
        .in('id', toDelete.map((d: any) => d.id));
    }

    // Upsert each record individually, skipping locked ones
    let updated = 0;
    let skipped = 0;
    for (const record of records) {
      const existingRecord = (existing || []).find((e: any) => e[matchKey] === record[matchKey]);

      if (existingRecord?.locked) {
        skipped++;
        continue;
      }

      if (existingRecord) {
        await supabase
          .from(table)
          .update(record)
          .eq('id', existingRecord.id);
        updated++;
      } else {
        await supabase
          .from(table)
          .insert({ ...record, character_id: characterId });
        updated++;
      }
    }

    console.log(`✓ ${updated} ${table} updated${skipped > 0 ? `, ${skipped} locked (skipped)` : ''}`);
  } else {
    // New character - just insert all
    const { error } = await supabase
      .from(table)
      .insert(records.map(r => ({ ...r, character_id: characterId })));

    if (error) {
      console.error(`❌ Error inserting ${table}:`, error);
      throw error;
    }

    console.log(`✓ ${records.length} ${table} inserted`);
  }
}

async function importCharacter(jsonPath: string) {
  console.log('🔄 Starting character import...\n');

  // 1. Read and parse D&D Beyond JSON
  console.log('📖 Reading character JSON from:', jsonPath);
  const jsonContent = await readFile(jsonPath, 'utf-8');
  const dndBeyondData: DndBeyondCharacter = JSON.parse(jsonContent);

  console.log('✓ Loaded character:', dndBeyondData.data.name);
  console.log();

  // 2. Parse character data
  console.log('🔍 Parsing character data...');

  // Apply background bonuses (2024 D&D rules)
  // For Cipher: +2 Charisma, +1 Dexterity from background
  const backgroundBonuses = {
    cha: 2,
    dex: 1,
  };
  console.log('📊 Applying background bonuses:', backgroundBonuses);

  const parsed = parseCharacter(dndBeyondData, backgroundBonuses);
  console.log('✓ Parsed:', {
    character: parsed.character.name,
    level: parsed.character.level,
    class: `${parsed.character.class} ${parsed.character.level}${parsed.character.subclass ? ` (${parsed.character.subclass})` : ''}`,
    race: parsed.character.race,
    hp: `${parsed.character.hp_current}/${parsed.character.hp_max}`,
    skills: parsed.skills.length,
    spells: parsed.spells.length,
    resources: parsed.resources.length,
  });
  console.log('📊 Final Ability Scores:', {
    STR: parsed.abilityScores.strength,
    DEX: parsed.abilityScores.dexterity,
    CON: parsed.abilityScores.constitution,
    INT: parsed.abilityScores.intelligence,
    WIS: parsed.abilityScores.wisdom,
    CHA: parsed.abilityScores.charisma,
  });
  console.log();

  // 3. Enrich spells with SRD data
  console.log('🌐 Enriching spells with 5e SRD API data...');
  const enrichedSpells = await enrichSpellsWithSRD(parsed.spells);
  console.log(`✓ Enriched ${enrichedSpells.length} spells`);
  console.log();

  // 4. Create attack records
  console.log('⚔️  Creating attack records...');
  const abilityScores = parsed.abilityScores;

  // Calculate modifiers
  const calculateModifier = (score: number) => Math.floor((score - 10) / 2);
  const chaModifier = calculateModifier(abilityScores.charisma);
  const strModifier = calculateModifier(abilityScores.strength);
  const dexModifier = calculateModifier(abilityScores.dexterity);

  const attacks = await createAttacksFromCharacter(
    enrichedSpells,
    parsed.character.level,
    chaModifier, // Spellcasting modifier
    strModifier,
    dexModifier,
    parsed.character.proficiency_bonus,
    ['Dagger'] // Cipher's equipped weapons
  );
  console.log(`✓ Created ${attacks.length} attack records`);
  attacks.forEach(attack => {
    console.log(`  - ${attack.name}: +${attack.to_hit} to hit, ${attack.damage_dice}+${attack.damage_bonus} ${attack.damage_type}${attack.beams > 1 ? ` (${attack.beams} beams)` : ''}`);
  });
  console.log();

  // 5. Connect to Supabase
  console.log('🔌 Connecting to Supabase...');
  const supabase = createClient(supabaseUrl, supabaseKey);
  console.log('✓ Connected to:', supabaseUrl);
  console.log();

  // 6. Check if character exists
  console.log('🔍 Checking for existing character...');
  const { data: existingChar } = await supabase
    .from('characters')
    .select('*')
    .eq('name', parsed.character.name)
    .single();

  let characterId: string;
  let isUpdate = false;

  if (existingChar) {
    console.log('✓ Found existing character:', existingChar.id);

    if (existingChar.locked) {
      console.log('🔒 Character is locked, skipping update');
      characterId = existingChar.id;
    } else {
      console.log('💾 Updating character...');
      const { data: updated, error: updateError } = await supabase
        .from('characters')
        .update(parsed.character)
        .eq('id', existingChar.id)
        .select()
        .single();

      if (updateError) {
        console.error('❌ Error updating character:', updateError);
        throw updateError;
      }

      console.log('✓ Character updated');
      characterId = existingChar.id;
    }
    isUpdate = true;
  } else {
    console.log('💾 Inserting new character...');
    const { data: character, error: charError } = await supabase
      .from('characters')
      .insert(parsed.character)
      .select()
      .single();

    if (charError) {
      console.error('❌ Error inserting character:', charError);
      throw charError;
    }

    console.log('✓ Character inserted:', character.id);
    characterId = character.id;
  }
  console.log();

  // 7. Upsert ability scores
  console.log('💪 Upserting ability scores...');
  if (isUpdate) {
    // Check if locked
    const { data: existingAbility } = await supabase
      .from('ability_scores')
      .select('locked')
      .eq('character_id', characterId)
      .single();

    if (existingAbility?.locked) {
      console.log('🔒 Ability scores are locked, skipping');
    } else {
      const { error: abilityError } = await supabase
        .from('ability_scores')
        .upsert({
          character_id: characterId,
          ...abilityScores,
        }, { onConflict: 'character_id' });

      if (abilityError) {
        console.error('❌ Error upserting ability scores:', abilityError);
        throw abilityError;
      }
      console.log('✓ Ability scores updated');
    }
  } else {
    const { error: abilityError } = await supabase
      .from('ability_scores')
      .insert({
        character_id: characterId,
        ...abilityScores,
      });

    if (abilityError) {
      console.error('❌ Error inserting ability scores:', abilityError);
      throw abilityError;
    }
    console.log('✓ Ability scores inserted');
  }
  console.log();

  // 8. Upsert skills
  console.log('🎯 Upserting skills...');
  await upsertCollection(supabase, 'skills', characterId, parsed.skills, 'name', isUpdate);
  console.log();

  // 9. Upsert saving throws
  console.log('🛡️  Upserting saving throws...');
  await upsertCollection(supabase, 'saving_throws', characterId, parsed.savingThrows, 'ability', isUpdate);
  console.log();

  // 10. Upsert resources
  console.log('⚡ Upserting resources...');
  await upsertCollection(supabase, 'resources', characterId, parsed.resources, 'name', isUpdate);
  if (!isUpdate) {
    parsed.resources.forEach(r => {
      console.log(`  - ${r.name}: ${r.current}/${r.max} (${r.reset_type})`);
    });
  }
  console.log();

  // 11. Upsert spells
  console.log('📜 Upserting spells...');
  await upsertCollection(supabase, 'spells', characterId, enrichedSpells, 'name', isUpdate);
  if (!isUpdate) {
    enrichedSpells.forEach(s => {
      console.log(`  - ${s.name} (Level ${s.level})`);
    });
  }
  console.log();

  // 12. Upsert attacks
  console.log('⚔️  Upserting attacks...');
  await upsertCollection(supabase, 'attacks', characterId, attacks, 'name', isUpdate);
  console.log();

  // Summary
  console.log(`✅ Character ${isUpdate ? 'update' : 'import'} complete!`);
  console.log('\n📊 Summary:');
  console.log(`  Character ID: ${characterId}`);
  console.log(`  Name: ${parsed.character.name}`);
  console.log(`  Level: ${parsed.character.level} ${parsed.character.class}`);
  console.log(`  Mode: ${isUpdate ? 'Updated existing character' : 'Created new character'}`);
  console.log();

  return characterId;
}

// Run import
const jsonPath = process.argv[2] || '../context/sampleCharacter.json';

importCharacter(jsonPath)
  .then(characterId => {
    console.log(`🎉 Success! Character ID: ${characterId}`);
    process.exit(0);
  })
  .catch(error => {
    console.error('💥 Import failed:', error);
    process.exit(1);
  });
