import { supabase } from '../lib/supabase';

async function fixLuckPoints() {
  console.log('🔍 Checking Luck Points resource...');

  const { data: resource, error: fetchError } = await supabase
    .from('resources')
    .select('*')
    .eq('name', 'Luck Points')
    .single();

  if (fetchError) {
    console.error('Error fetching:', fetchError);
    return;
  }

  console.log('Current Luck Points:', resource);

  if (resource.max !== 2) {
    console.log('📝 Updating Luck Points to max: 2, current: 2...');

    const { error: updateError } = await supabase
      .from('resources')
      .update({ max: 2, current: 2 })
      .eq('id', resource.id);

    if (updateError) {
      console.error('Error updating:', updateError);
    } else {
      console.log('✅ Luck Points updated successfully!');
    }
  } else {
    console.log('✅ Luck Points already set to 2!');
  }
}

fixLuckPoints();
