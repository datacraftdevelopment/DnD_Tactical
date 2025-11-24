# D&D Combat Interface - Design Brief

## Project Mission

Create a **lightning-fast, visually satisfying combat interface** for D&D 5e that reduces turn execution from 15+ clicks to 1-2 clicks. This is a personal tool for a single player (Cipher, a Changeling Warlock) that will evolve as the character levels up.

**Core Problem**: D&D Beyond and Roll20 bury actions in tabs, require excessive clicking for multi-attack turns, hide resources until you search for them, and force manual math for damage totals.

**Core Solution**: Surface all available actions organized by D&D's action economy, execute complex attacks in one click, and automatically hide depleted resources.

---

## Design Philosophy

### Feel: Fast, Gamey, Tactical
- This should feel like a **CRPG interface** (Baldur's Gate 3, Divinity: Original Sin), not a character sheet
- Satisfying tactile feedback (dice animations, button clicks, damage numbers)
- Information density balanced with visual clarity
- Combat should feel **exciting and immediate**, not administrative

### Visual Direction
- **Dark theme preferred** (easier on eyes during long sessions)
- **High contrast** for readability and action buttons
- **Gaming aesthetic** - think tactical overlays, ability cooldowns, resource bars
- **Polished and modern** - not retro/pixel art, but slick contemporary UI
- **Colorful accents** - spell schools, damage types, action categories should have visual identity

### UX Principles
1. **Only show what's usable right now** - depleted resources disappear
2. **One click = full execution** - no multi-step workflows
3. **Immediate feedback** - animations, combat log updates, resource changes
4. **Scannable at a glance** - action economy should be visually organized
5. **Natural language supported** - chat interface for freeform commands

---

## UI Components Required

### 1. Character Header
**Data to Display:**
- Character name: "Cipher"
- Portrait/avatar (circular or framed)
- Class & Level: "Warlock 2" (will level up over time)
- Race: "Changeling"
- Inspiration status (boolean toggle/indicator)

**Design Notes:**
- Should be prominent but not dominate the screen
- Portrait from D&D Beyond (decorations.defaultBackdrop URLs available)
- Inspiration should be clearly visible (it's a powerful resource)

---

### 2. Core Stats Panel

**Ability Scores (all 6):**
```
STR  8  (-1)
DEX 15  (+2)
CON 15  (+2)
INT 10  (+0)
WIS 13  (+1)
CHA 16  (+3)  ← Primary stat
```

**Display Format:**
- Show both score and modifier
- Highlight primary stat (CHA for Warlock)
- Quick reference, not the focus of combat

**Skills:**
- Proficient skills with modifiers
- Example: "Stealth +4", "Deception +5", "Persuasion +5"
- Should be accessible but secondary to combat actions

**Proficiency Bonus:**
- +2 at level 2 (scales with level)
- Used for attack rolls and save DCs

---

### 3. Hit Points & Resources

**HP Display:**
```
Current HP: 20 / 20
Temp HP: 5
```

**Visual Treatment:**
- Large, always visible
- Color-coded health bar (green → yellow → red)
- Temp HP shown as overlay/shield icon
- Support for damage taken (removedHitPoints)

**Spell Slots by Level:**
```
Cantrips: ∞
Level 1: ●●○ (2/3 used)
Level 2: ●○  (1/2 used)
```

**Design Considerations:**
- Clearly show available vs. used slots
- Empty levels can be dimmed/hidden
- Cantrips always available (∞ symbol or "Unlimited")

**Limited Use Abilities:**
```
Magical Cunning: ● (1/1) [Resets on Long Rest]
Lucky (feat): ●●● (3/3) [Resets on Long Rest]
```

**Rest Buttons:**
- **Short Rest** - restores some resources (Hit Dice, certain abilities)
- **Long Rest** - full restore (HP, spell slots, all abilities)
- Should be prominent but not accidentally clickable

---

### 4. Action Economy Sections (THE CORE INTERFACE)

This is the **heart of the combat interface**. Actions are organized by D&D 5e action types:

#### Movement Action
- Movement speed display: "30 ft."
- Special movement options (Dash, Disengage, Hide)
- Future: tactical movement abilities

#### Standard Action
**Example Abilities (Cipher @ Level 2):**

```
┌─────────────────────────────────┐
│ ELDRITCH BLAST (x2)             │
│ Cantrip • Force • 120 ft        │
│ +5 to hit • 1d10+3 force each   │
└─────────────────────────────────┘

┌─────────────────────────────────┐
│ HELLISH REBUKE                  │
│ Level 1 • Reaction • 60 ft      │
│ DC 13 DEX save • 2d10 fire      │
│ Slots: ●●○                      │
└─────────────────────────────────┘
```

**Button Behavior:**
- Click "Eldritch Blast (x2)" → Automatically rolls 2 attacks, 2 damage rolls, shows totals
- Click "Hellish Rebuke" → Consumes spell slot, hides button if no slots remain
- Hover shows details (attack bonus, damage formula, save DC)

**Visual Design:**
- Large, clickable cards or buttons
- Color-coded by ability type (cantrip, spell level, class feature)
- Show resource cost if applicable
- Attack rolls vs. Saving throws clearly distinguished

#### Bonus Action
- Bonus action spells (Hex, Misty Step when available)
- Class features that use bonus actions
- Empty if no bonus actions available

#### Reaction
- Hellish Rebuke
- Opportunity Attacks
- Counterspell (when learned)
- **Note**: Still shown even when not immediately usable (for awareness)

#### Free Actions
- Object interactions
- Verbal components
- Quick actions with no mechanical cost

**Critical Design Pattern:**
Each action card/button should display:
1. **Name** - clear and readable
2. **Type/School** - (Cantrip, 1st level spell, Class Feature)
3. **Range** - how far it reaches
4. **Mechanics** - attack bonus OR save DC
5. **Damage/Effect** - dice formula and damage type
6. **Resource Cost** - spell slot indicator if applicable

---

### 5. Chat / Combat Log

**Dual Purpose Interface:**
1. **Input Field** - Type natural language commands
2. **Scrolling Log** - Combat history and results

**Example Log Entries:**
```
> Eldritch Blast (x2)
[Attack 1] 1d20+5 = 18 (Hit!) → 1d10+3 = 11 force damage
[Attack 2] 1d20+5 = 24 (Critical!) → 2d10+6 = 18 force damage
Total Damage: 29 force

> roll stealth with advantage
Stealth Check (Advantage): 1d20+4 = 19, 1d20+4 = 12 → Using 19
```

**Natural Language Examples:**
- "roll stealth with advantage"
- "2d6+5"
- "roll attack with advantage"
- "roll dex save"

**Visual Design:**
- Should feel like a game chat/console
- Monospace or gaming font for dice notation
- Color-code damage types (fire = red, force = purple, etc.)
- Timestamp or turn counter optional
- Ability to scroll back through history

---

### 6. Dice Roller Component

**2D Animated Dice** - Visual feedback for rolls

**Standard Roll:**
```
[🎲 17] + 5 = 22
```

**Advantage Display:**
```
[🎲 19]  [🎲 12]
  ↑ Using higher roll
19 + 5 = 24
```

**Disadvantage Display:**
```
[🎲 8]  [🎲 15]
  ↑ Using lower roll
8 + 5 = 13
```

**Damage Breakdown:**
```
Eldritch Blast (x2)
Attack 1: [🎲 18] Hit! → [🎲 7] + 3 = 10 force
Attack 2: [🎲 14] Hit! → [🎲 4] + 3 = 7 force
─────────────────────────
Total: 17 force damage
```

**Design Requirements:**
- Dice should animate/tumble (2D is fine, doesn't need to be 3D)
- Results should feel satisfying (particle effects, number pop-ins)
- Critical hits should be visually celebrated (border flash, confetti, etc.)
- Critical failures could have subtle visual indicator

---

## Technical Constraints

### Data Structure
- Character data imported from D&D Beyond JSON (see `context/sampleCharacter.json`)
- Supabase database with `dnd_` table prefix
- AI chat parsing uses Anthropic Claude Haiku

### Responsive Considerations
- **Primary Target**: Desktop/laptop (1920x1080 or larger)
- V1 does NOT need to be mobile-optimized
- Wide screens should be utilized fully

### Technology Stack
- Frontend: Next.js / React
- Styling: Your choice (Tailwind, styled-components, etc.)
- Animations: CSS animations, Framer Motion, or similar

---

## Example Combat Flow

**Scenario**: Cipher's turn in combat against two goblins

1. **Player scans action economy** - sees "Eldritch Blast (x2)" available under Standard Action
2. **One click** on "Eldritch Blast (x2)" button
3. **System executes**:
   - Rolls 2 attack rolls (1d20+5 each)
   - Rolls 2 damage rolls (1d10+3 each) for hits
   - Displays in combat log: "Hit: 11 force, Hit: 9 force → Total: 20 force"
   - Dice animate on screen
4. **Player decides to use reaction**
5. **Goblin attacks** - Player clicks "Hellish Rebuke"
6. **System executes**:
   - Consumes Level 1 spell slot
   - Rolls 2d10 fire damage
   - Updates spell slot UI (●●○ → ●○○)
   - If last slot used, button disappears from UI
7. **End of turn** - Player sees updated resources at a glance

**Total clicks for full turn**: 2 (down from 15+)

---

## Mock Data for Designs

Use **Cipher (Level 2 Changeling Warlock)** as the reference character:

**Stats:**
```
Name: Cipher
Class: Warlock 2 (The Fiend patron)
Race: Changeling
HP: 20/20
Spell Slots: Level 1 (2 slots)

Ability Scores:
STR 8 (-1), DEX 15 (+2), CON 15 (+2)
INT 10 (+0), WIS 13 (+1), CHA 16 (+3)

Proficiency: +2
```

**Standard Actions:**
- Eldritch Blast (Cantrip) - 2 beams at level 2, +5 to hit, 1d10+3 force each, 120 ft
- Dagger - Melee or ranged, +4 to hit, 1d4+2 piercing

**Bonus Actions:**
- None at level 2 (gets Hex later)

**Reactions:**
- Hellish Rebuke - Level 1, 60 ft, DC 13 DEX save, 2d10 fire (uses spell slot)

**Resources:**
- Spell Slots (Level 1): 2 total
- Lucky (feat): 3 uses per long rest

**Skills (Proficient):**
- Deception +5
- Intimidation +5
- Persuasion +5
- Stealth +4

---

## Design Goals Summary

Your design should accomplish:

1. ✅ **Reduce clicks** - One click should execute full multi-attack sequences
2. ✅ **Surface actions** - All available abilities visible, organized by action type
3. ✅ **Auto-hide depleted resources** - Used spell slots/abilities disappear
4. ✅ **Visual feedback** - Dice animations, damage numbers, satisfying interactions
5. ✅ **Combat log narrative** - Clear history of what happened
6. ✅ **Scannable layout** - Player can see all options at a glance
7. ✅ **Gaming aesthetic** - Feels tactical and exciting, not like a spreadsheet

---

## Creative Freedom

You have full creative license for:
- Layout and spatial organization
- Color palette and theme
- Typography and iconography
- Animation style and intensity
- Interaction patterns and micro-interactions

The only hard requirements:
- Action economy organization (Movement/Standard/Bonus/Reaction/Free)
- One-click ability execution
- Resource visibility (show what's usable, hide what's not)
- Dice roller with advantage/disadvantage support
- Chat/combat log integration

**Make it sexy, make it fast, make combat feel like a game.**
