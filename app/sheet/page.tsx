import { supabase } from '@/lib/supabase';
import { CombatInterface } from '@/components/CombatInterface';
import type { Character, AbilityScores, Skill, SavingThrow, Attack, Spell, Resource } from '@/lib/types';

async function getCharacterData() {
  // Get the most recent character (Cipher)
  const { data: character } = await supabase
    .from('characters')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(1)
    .single();

  if (!character) {
    return null;
  }

  // Get all related data
  const [
    { data: abilityScores },
    { data: skills },
    { data: savingThrows },
    { data: attacks },
    { data: spells },
    { data: resources },
  ] = await Promise.all([
    supabase.from('ability_scores').select('*').eq('character_id', character.id).single(),
    supabase.from('skills').select('*').eq('character_id', character.id),
    supabase.from('saving_throws').select('*').eq('character_id', character.id),
    supabase.from('attacks').select('*').eq('character_id', character.id),
    supabase.from('spells').select('*').eq('character_id', character.id),
    supabase.from('resources').select('*').eq('character_id', character.id),
  ]);

  return {
    character: character as Character,
    abilityScores: abilityScores as AbilityScores,
    skills: (skills || []) as Skill[],
    savingThrows: (savingThrows || []) as SavingThrow[],
    attacks: (attacks || []) as Attack[],
    spells: (spells || []) as Spell[],
    resources: (resources || []) as Resource[],
  };
}

export default async function SheetPage() {
  const data = await getCharacterData();

  if (!data) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">No Character Found</h1>
          <p className="text-gray-400">Run the import script to load a character</p>
          <code className="block mt-4 bg-gray-800 p-4 rounded">npm run import</code>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-6 space-y-6">
        <CombatInterface
          character={data.character}
          abilityScores={data.abilityScores}
          skills={data.skills}
          savingThrows={data.savingThrows}
          attacks={data.attacks}
          spells={data.spells}
          resources={data.resources}
        />
      </div>
    </div>
  );
}
