window.commandDeckData = {
  character: {
    name: 'Cipher',
    classLevel: 'Changeling Warlock · Level 2',
    portrait: 'https://dummyimage.com/120x120/1a1b24/ffffff&text=Cipher',
    inspiration: true,
    conditions: [
      { label: 'Mage Armor', type: 'buff' },
      { label: 'Darkvision', type: 'neutral' }
    ],
    stances: [
      { id: 'hex', label: 'Hex Ready', active: true },
      { id: 'cover', label: 'Cover', active: false },
      { id: 'adv', label: 'Advantage', active: false }
    ]
  },
  vitals: {
    hp: { current: 20, max: 20, temp: 5 },
    proficiency: '+2'
  },
  spellSlots: [
    { label: 'Cantrips', infinite: true },
    { label: 'Level 1', total: 2, used: 0 }
  ],
  limitedAbilities: [
    { name: 'Lucky', charges: 3, remaining: 3 },
    { name: 'Magical Cunning', charges: 1, remaining: 1 }
  ],
  actionSections: [
    {
      key: 'movement',
      icon: '⇢',
      title: 'Movement',
      meta: '30 ft',
      layout: 'buttons',
      actions: [
        { id: 'dash', label: 'Dash' },
        { id: 'disengage', label: 'Disengage' },
        { id: 'hide', label: 'Hide' }
      ]
    },
    {
      key: 'standard',
      icon: '✦',
      title: 'Standard Action',
      meta: '2 Ready',
      layout: 'cards',
      actions: [
        {
          id: 'eldritch-blast',
          label: 'Eldritch Blast (x2)',
          summary: '+5 to hit · 1d10 + 3 force · 120 ft',
          icon: '⚡',
          meta: 'One-click volley',
          highlight: true,
          roll: ['🎲 17', '🎲 12'],
          total: 'Total: 21 force'
        },
        {
          id: 'dagger',
          label: 'Dagger',
          summary: '+4 to hit · 1d4 + 2 piercing · Melee/20 ft',
          icon: '🗡️',
          meta: 'Thrown toggle'
        }
      ]
    },
    {
      key: 'bonus',
      icon: '✚',
      title: 'Bonus Action',
      meta: 'None',
      layout: 'placeholder',
      message: 'Bonus actions unlock at level 3 (Hex, etc.)'
    },
    {
      key: 'reactions',
      icon: '↺',
      title: 'Reactions',
      meta: 'Prompt on trigger',
      layout: 'cards',
      actions: [
        {
          id: 'hellish-rebuke',
          label: 'Hellish Rebuke',
          summary: '60 ft · Dex Save 13 · 2d10 fire · Uses L1 slot',
          icon: '🔥',
          meta: 'Auto-spend slot',
          highlight: true
        }
      ]
    },
    {
      key: 'free',
      icon: '∞',
      title: 'Free Actions',
      layout: 'chips',
      actions: [
        { id: 'speak', label: 'Speak' },
        { id: 'interact', label: 'Interact (Object)' },
        { id: 'drop', label: 'Drop Item' }
      ]
    }
  ],
  logTabs: ['Combat Log', 'Chat', 'Resources'],
  logEntries: [
    {
      header: 'Round 3 · Cipher',
      lines: [
        { tag: 'Hit', className: 'hit', text: 'Eldritch Blast Beam 1 → 11 force' },
        { tag: 'Hit', className: 'hit', text: 'Eldritch Blast Beam 2 → 10 force' },
        { tag: 'Total', className: 'total', text: '21 force damage' }
      ]
    },
    {
      header: 'Goblin A',
      lines: [
        { tag: 'Miss', className: 'miss', text: 'Scimitar attack vs Cipher' }
      ]
    }
  ],
  dice: {
    modes: [
      { id: 'normal', label: 'Normal', active: false },
      { id: 'advantage', label: 'Advantage', active: true },
      { id: 'disadvantage', label: 'Disadvantage', active: false }
    ],
    dice: ['d20', 'd10', 'd6'],
    lastRoll: 'Last: 17, 19 (Adv)'
  }
};
