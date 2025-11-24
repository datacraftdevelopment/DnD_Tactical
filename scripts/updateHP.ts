import { supabase } from '../lib/supabase';

async function updateHP() {
  const { data, error } = await supabase
    .from('characters')
    .update({
      hp_max: 20,
      hp_current: 20
    })
    .eq('id', 'b7b8a850-27a6-49a7-bbea-f7f4d93bd853')
    .select();

  if (error) {
    console.error('❌ Error updating HP:', error);
    process.exit(1);
  }

  console.log('✅ HP updated successfully!');
  console.log(data);
  process.exit(0);
}

updateHP();
