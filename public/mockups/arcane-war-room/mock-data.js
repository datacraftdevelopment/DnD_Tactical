window.arcaneWarRoomData = {
  character: {
    name: 'Cipher',
    classLevel: 'Changeling Warlock - The Fiend (L2)',
    portrait: 'https://dummyimage.com/100x100/23151f/ffffff&text=Cipher',
    inspiration: true,
    conditions: [
      { label: 'Mage Armor', tone: 'buff' },
      { label: 'Darkvision', tone: 'neutral' },
      { label: 'Hex Prep', tone: 'debuff' }
    ]
  },
  momentum: {
    bias: 'Advantage bias: Player',
    percentage: 64
  },
  dais: {
    glyph: 'Invoke Action',
    rings: [
      {
        key: 'movement',
        label: 'Movement',
        sigils: [
          { id: 'dash', label: 'Dash' },
          { id: 'disengage', label: 'Disengage' },
          { id: 'hide', label: 'Hide' }
        ]
      },
      {
        key: 'standard',
        label: 'Standard',
        sigils: [
          { id: 'eldritch', label: 'Eldritch Blast', state: 'active' },
          { id: 'dagger', label: 'Dagger' }
        ]
      },
      {
        key: 'reaction',
        label: 'Reaction',
        sigils: [
          { id: 'rebuke', label: 'Hellish Rebuke', state: 'hot' }
        ]
      }
    ],
    roll: {
      dice: ['🎲 18', '🎲 21'],
      total: 'Force 24'
    }
  },
  ledger: {
    filters: ['All', 'Criticals', 'Fire', 'Reactions'],
    entries: [
      {
        type: 'player',
        round: 'Round 3',
        title: 'Cipher · Eldritch Blast',
        lines: [
          { badge: 'Crit', tone: 'crit', text: 'Beam 1 → 15 force (Goblin A)' },
          { badge: 'Hit', tone: 'hit', text: 'Beam 2 → 9 force (Goblin B)' },
          { summary: 'Total: 24 force · Slot use: none' }
        ]
      },
      {
        type: 'reaction',
        round: 'Enemy Phase',
        title: 'Hellish Rebuke',
        lines: [
          { badge: 'Fire', tone: 'fire', text: '2d10 → 14 fire (Goblin A)' },
          { summary: 'Consumed Spell Slot L1 · Target saved? No' }
        ]
      },
      {
        type: 'enemy',
        round: 'Goblin A',
        title: 'Scimitar',
        lines: [
          { badge: 'Miss', tone: 'miss', text: 'Attack roll 11 vs AC 15' }
        ]
      }
    ]
  },
  resources: {
    spellSlots: [
      { label: 'Spell Slot · L1', current: 1, total: 2 },
      { label: 'Spell Slot · L2', current: 0, total: 0 }
    ],
    stones: [
      { label: 'Lucky', state: 'active' },
      { label: 'Lucky', state: 'active' },
      { label: 'Lucky', state: 'dim' },
      { label: 'Magical Cunning', state: 'neutral' }
    ],
    rests: [
      { label: 'Short Rest', id: 'short' },
      { label: 'Long Rest', id: 'long' }
    ],
    advantageModes: [
      { label: 'Adv', active: true },
      { label: 'Norm', active: false },
      { label: 'Dis', active: false }
    ],
    queue: 'Queue: d20 +5'
  }
};
