import { supabase } from '../lib/supabase';

async function cleanup() {
  console.log('🧹 Cleaning up duplicate characters...\n');

  // Get all Cipher characters
  const { data: characters } = await supabase
    .from('characters')
    .select('id, name, created_at')
    .eq('name', 'Cipher')
    .order('created_at', { ascending: false });

  if (!characters || characters.length <= 1) {
    console.log('✓ No duplicates to clean up');
    return;
  }

  console.log(`Found ${characters.length} Cipher characters`);

  // Keep the most recent one
  const toKeep = characters[0];
  const toDelete = characters.slice(1);

  console.log(`\nKeeping: ${toKeep.id} (${toKeep.created_at})`);
  console.log(`Deleting ${toDelete.length} old characters...`);

  for (const char of toDelete) {
    console.log(`  Deleting: ${char.id} (${char.created_at})`);
    await supabase.from('characters').delete().eq('id', char.id);
  }

  console.log('\n✅ Cleanup complete!');
}

cleanup();
