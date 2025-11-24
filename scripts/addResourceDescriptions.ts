import { supabase } from '../lib/supabase';

async function addResourceDescriptions() {
  console.log('📝 Adding resource descriptions...');

  const descriptions = {
    'Luck Points': `<p><strong>Luck Points</strong> - You have a number of Luck Points equal to your Proficiency Bonus and can spend the points on the benefits below. You regain your expended Luck Points when you finish a Long Rest.</p>
<p><strong>Advantage:</strong> When you roll a d20 for a D20 Test, you can spend 1 Luck Point to give yourself Advantage on the roll.</p>
<p><strong>Disadvantage:</strong> When a creature rolls a d20 for an attack roll against you, you can spend 1 Luck Point to impose Disadvantage on that roll.</p>`,

    'Magical Cunning': `<p><strong>Magical Cunning (Trickery Patron)</strong> - When you expend a Pact Magic spell slot and none of your Pact Magic spell slots remain, you can use your Cunning Action to regain one expended Pact Magic spell slot. Once you use this benefit, you can't do so again until you finish a Long Rest.</p>`,
  };

  for (const [name, description] of Object.entries(descriptions)) {
    const { error } = await supabase
      .from('resources')
      .update({ description })
      .eq('name', name);

    if (error) {
      console.error(`Error updating ${name}:`, error);
    } else {
      console.log(`✅ Updated description for: ${name}`);
    }
  }

  console.log('🎉 Done!');
}

addResourceDescriptions();
