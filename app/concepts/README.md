# D&D Combat Interface - Design Concepts

This folder contains design concepts for the D&D Combat Interface project. The goal is to create a lightning-fast, visually satisfying combat interface that reduces turn execution from 15+ clicks to 1-2 clicks.

---

## 📋 Start Here: Design Brief

**[DESIGN_BRIEF.md](./DESIGN_BRIEF.md)** - Complete designer instructions

This comprehensive document contains:
- Project mission and goals
- Complete UI component specifications
- Visual design direction and principles
- UX patterns and interaction flows
- Mock data for Cipher (Level 2 Warlock)
- Technical constraints and requirements

**Read this first** before reviewing the design concepts or creating your own design.

---

## 🎨 Design Concepts

Two distinct design approaches have been created as starting points. Each takes a different philosophy toward the combat interface.

### Concept 1: Tactical Dashboard
**[concept-1-tactical-dashboard.md](./concept-1-tactical-dashboard.md)**

```
┌──────────┬───────────────────┬─────────────┐
│  Stats & │   Action Economy  │ Combat Log  │
│ Resources│   (Center Focus)  │  & Dice     │
└──────────┴───────────────────┴─────────────┘
```

**Philosophy**: Clean, organized dashboard with clear compartmentalization

**Visual Style**:
- Dark tactical UI with blue/purple accents
- Three-column layout (sidebar-main-sidebar)
- Familiar desktop application structure
- Information-dense but scannable

**Best For**:
- Players who prefer organized, structured layouts
- Those who value quick visual scanning
- Desktop users with wide monitors
- Players who like traditional RPG character sheets modernized

**Key Features**:
- Left panel: Character stats, resources, rest controls
- Center stage: Large action economy sections with ability cards
- Right panel: Chat/combat log with integrated dice roller
- Abilities organized in vertical stacks by action type
- Clean card-based ability design

**Inspiration**: XCOM, Divinity: Original Sin 2, tactical RPG dashboards

---

### Concept 2: Combat HUD
**[concept-2-combat-hud.md](./concept-2-combat-hud.md)**

```
┌─────────────────────────────────────┐
│         [Character HUD Bar]         │
│  [Stats]  [Action Wheel]  [Slots]  │
│      [Combat Log Drawer]            │
└─────────────────────────────────────┘
```

**Philosophy**: Immersive game overlay that puts you IN combat

**Visual Style**:
- Semi-transparent floating widgets
- Radial/circular action menu (wheel-based navigation)
- Magical particle effects and glows
- Gaming HUD aesthetic

**Best For**:
- Players who want an immersive, game-like experience
- Those who value aesthetics and visual polish
- Users comfortable with non-traditional layouts
- Players who love modern CRPG interfaces

**Key Features**:
- Top HUD bar: Character info and HP
- Floating widgets: Stats (left), Resources (right)
- Central action wheel: Radial menu for ability selection
- Bottom drawer: Expandable combat log with large dice area
- Rich animations and particle effects

**Inspiration**: Baldur's Gate 3, Dragon Age, Final Fantasy XIV combat UI

---

## 🔄 Comparison

| Aspect | Tactical Dashboard | Combat HUD |
|--------|-------------------|------------|
| **Layout** | Three-column structure | Floating overlay widgets |
| **Navigation** | Vertical scrolling sections | Radial wheel menu |
| **Aesthetic** | Professional, organized | Immersive, magical |
| **Information Density** | High (everything visible) | Medium (contextual) |
| **Visual Effects** | Subtle animations | Rich particles & glows |
| **Learning Curve** | Low (familiar pattern) | Medium (novel interface) |
| **Space Efficiency** | Good for many abilities | Excellent for few abilities |
| **Scalability** | Scales well as character levels | May need UI updates at high level |

---

## 💡 Design Principles (Both Concepts)

Both designs must accomplish:

1. ✅ **Reduce clicks** - One click executes full multi-attack sequences
2. ✅ **Surface actions** - Available abilities visible, organized by action type
3. ✅ **Auto-hide depleted** - Used resources disappear from UI
4. ✅ **Visual feedback** - Dice animations, damage numbers, satisfying effects
5. ✅ **Combat narrative** - Clear log of actions and results
6. ✅ **Scannable layout** - See all options at a glance
7. ✅ **Gaming aesthetic** - Feels exciting, not administrative

---

## 🎯 Next Steps

### For Review
1. Read the Design Brief for complete context
2. Review both concept documents
3. Consider which approach better fits your play style
4. Provide feedback or request modifications

### For Designers
1. Read the Design Brief thoroughly
2. Review both concepts for inspiration
3. Create your own interpretation (or hybrid)
4. Feel free to deviate from these concepts entirely
5. Focus on the **principles** more than the specific layouts

---

## 📝 Character Reference

All designs use **Cipher** as the reference character:

- **Name**: Cipher
- **Class**: Warlock 2 (The Fiend patron)
- **Race**: Changeling
- **Level**: 2 (will level up over time)
- **HP**: 20/20

**Key Abilities** (Level 2):
- Eldritch Blast (Cantrip) - 2 beams, +5 to hit, 1d10+3 force each
- Hellish Rebuke (1st level spell) - Reaction, 2d10 fire, DC 13 DEX save
- Dagger - Weapon attack, +4 to hit, 1d4+2 piercing

**Resources**:
- Spell Slots: Level 1 (2 slots)
- Lucky feat: 3 uses per long rest

See full character data in `/context/sampleCharacter.json`

---

## 🚀 Project Context

This is a **personal tool** for a single player, not a commercial product. The focus is on:

- **Speed** - Combat should be fast and fluid
- **Clarity** - Know what you can do at a glance
- **Satisfaction** - Make combat feel exciting
- **Evolution** - Will grow as character levels up

V1 Scope: Single character, action economy UI, multi-attack rolling, chat-based dice roller, resource tracking, short/long rest functionality.

---

## 📁 Folder Contents

```
design-concepts/
├── README.md (this file)
├── DESIGN_BRIEF.md
├── concept-1-tactical-dashboard.md
└── concept-2-combat-hud.md
```

---

**Questions or feedback?** Review the design brief or propose your own concept!
