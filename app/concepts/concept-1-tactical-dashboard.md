# Design Concept 1: Tactical Dashboard

## Overview
A **clean, organized dashboard layout** inspired by strategy games and tactical RPGs. Information is compartmentalized into clear panels with the action economy taking center stage. Think "mission control for combat" - everything you need is visible and accessible.

---

## Visual Theme

**Style**: Modern dark UI with tactical blue/purple accents
**Inspiration**: XCOM, Divinity: Original Sin 2, Tactical RPG interfaces
**Color Palette**:
- Background: Deep charcoal (#1a1a1a) with subtle texture
- Panels: Dark slate (#252525) with soft borders
- Primary accent: Electric blue (#00d4ff) for actions/buttons
- Secondary accent: Purple (#a855f7) for spells/magic
- Success: Green (#10b981)
- Warning: Amber (#f59e0b)
- Danger: Red (#ef4444)

**Typography**:
- Headers: Bold sans-serif (Inter, Outfit, or similar)
- Body: Clean sans-serif
- Dice/Combat Log: Monospace (JetBrains Mono, Fira Code)

---

## Layout Structure

```
┌─────────────────────────────────────────────────────────────────────┐
│  [Header Bar - Character Info]                                     │
├──────────┬──────────────────────────────────────────┬───────────────┤
│          │                                          │               │
│  LEFT    │         CENTER STAGE                     │    RIGHT      │
│  PANEL   │         ACTION ECONOMY                   │    PANEL      │
│          │                                          │               │
│ Character│  ┌────────────────────────────┐          │  Combat Log   │
│ Stats &  │  │  MOVEMENT ACTION           │          │  & Dice       │
│ Resources│  └────────────────────────────┘          │  Roller       │
│          │                                          │               │
│          │  ┌────────────────────────────┐          │               │
│          │  │  STANDARD ACTION           │          │               │
│          │  │  [Eldritch Blast x2]       │          │               │
│          │  │  [Dagger Attack]           │          │               │
│          │  └────────────────────────────┘          │               │
│          │                                          │               │
│          │  ┌────────────────────────────┐          │               │
│          │  │  BONUS ACTION              │          │               │
│          │  │  (None available)          │          │               │
│          │  └────────────────────────────┘          │               │
│          │                                          │               │
│          │  ┌────────────────────────────┐          │               │
│          │  │  REACTION                  │          │               │
│          │  │  [Hellish Rebuke]          │          │               │
│          │  └────────────────────────────┘          │               │
│          │                                          │               │
└──────────┴──────────────────────────────────────────┴───────────────┘
```

**Dimensions** (desktop reference):
- Left Panel: ~20% width (300-350px)
- Center Stage: ~50% width (flexible, main focus)
- Right Panel: ~30% width (400-450px)

---

## Component Specifications

### Header Bar (Top)

```
┌──────────────────────────────────────────────────────────────┐
│  [Avatar]  CIPHER                    Warlock 2 • Changeling  │
│  (image)   HP: ████████████ 20/20    ✨ Inspiration          │
└──────────────────────────────────────────────────────────────┘
```

**Elements**:
- Character avatar (60px circular image with glowing border)
- Name in large bold text
- Class/Level and Race in smaller text
- HP bar with current/max display (gradient fill: green → red based on percentage)
- Inspiration indicator (star icon, glows when active)

**Color Treatment**:
- Avatar border glows with class color (purple/magenta for Warlock)
- HP bar has smooth gradient
- Inspiration star pulses with gold shimmer when active

---

### Left Panel: Stats & Resources

**Section 1: Ability Scores**
```
┌─────────────────────┐
│  ABILITY SCORES     │
├─────────────────────┤
│  STR   8    -1      │
│  DEX  15    +2      │
│  CON  15    +2      │
│  INT  10     0      │
│  WIS  13    +1      │
│  CHA  16    +3  ⭐  │ ← Primary stat highlighted
└─────────────────────┘
```
- Two columns: Score | Modifier
- Primary stat (CHA) has accent background
- Modifiers use +/- notation

**Section 2: Proficiency & Skills**
```
┌─────────────────────┐
│  PROFICIENCY  +2    │
├─────────────────────┤
│  SKILLS             │
│  Deception     +5   │
│  Intimidation  +5   │
│  Persuasion    +5   │
│  Stealth       +4   │
└─────────────────────┘
```
- Proficiency bonus prominent
- Only show proficient skills
- Modifier calculation visible

**Section 3: Resources**
```
┌─────────────────────┐
│  SPELL SLOTS        │
├─────────────────────┤
│  Cantrips    ∞      │
│  Level 1    ●●      │  ← 2 filled circles
└─────────────────────┘

┌─────────────────────┐
│  LIMITED ABILITIES  │
├─────────────────────┤
│  Lucky      ●●●     │
└─────────────────────┘
```
- Spell slots use filled circles (● = available, ○ = used)
- Cantrips show infinity symbol
- Limited abilities show uses remaining

**Section 4: Rest Controls**
```
┌─────────────────────┐
│  [SHORT REST]       │  ← Blue button
│  [LONG REST]        │  ← Purple button
└─────────────────────┘
```
- Large, prominent buttons
- Confirmation modal on click (safety)

---

### Center Stage: Action Economy

**Design Pattern**: Each action type is a **card/panel** containing ability buttons

**Movement Action Card**
```
┌──────────────────────────────────────┐
│  ⚡ MOVEMENT ACTION                   │
├──────────────────────────────────────┤
│  Speed: 30 ft                        │
│                                      │
│  [Dash]  [Disengage]  [Hide]        │ ← Small action buttons
└──────────────────────────────────────┘
```

**Standard Action Card** (Main Focus)
```
┌──────────────────────────────────────────────────────┐
│  ⚔️ STANDARD ACTION                                   │
├──────────────────────────────────────────────────────┤
│  ┌────────────────────────────────────────────────┐  │
│  │  ELDRITCH BLAST (x2)                           │  │
│  │  Cantrip • Force • 120 ft                      │  │
│  │  +5 to hit • 1d10+3 force per beam             │  │
│  │  ────────────────────────                      │  │
│  │  Fires 2 beams at level 2                      │  │
│  └────────────────────────────────────────────────┘  │
│                                                      │
│  ┌────────────────────────────────────────────────┐  │
│  │  DAGGER                                        │  │
│  │  Weapon • Piercing • 20/60 ft                  │  │
│  │  +4 to hit • 1d4+2 piercing                    │  │
│  └────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────┘
```

**Ability Card Styling**:
- Large clickable cards with hover effect (subtle glow/lift)
- Title in bold, large font
- Metadata in smaller, muted text (range, type)
- Attack/damage info clearly visible
- Cantrips have blue-purple gradient background
- Spells have background matching spell level (warmer colors for higher levels)
- Weapons have neutral gray background

**Bonus Action Card**
```
┌──────────────────────────────────────┐
│  🎯 BONUS ACTION                      │
├──────────────────────────────────────┤
│  (No abilities available)            │ ← Grayed out at level 2
└──────────────────────────────────────┘
```

**Reaction Card**
```
┌──────────────────────────────────────────────────────┐
│  🛡️ REACTION                                          │
├──────────────────────────────────────────────────────┤
│  ┌────────────────────────────────────────────────┐  │
│  │  HELLISH REBUKE                  ●●            │  │ ← Spell slots shown
│  │  1st Level • Fire • 60 ft                      │  │
│  │  DC 13 DEX save • 2d10 fire damage             │  │
│  │  ────────────────────────                      │  │
│  │  When damaged, force attacker to save or burn  │  │
│  └────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────┘
```

**Free Action Card**
```
┌──────────────────────────────────────┐
│  ⚡ FREE ACTIONS                       │
├──────────────────────────────────────┤
│  [Interact] [Speak]                  │
└──────────────────────────────────────┘
```

---

### Right Panel: Combat Log & Dice

**Chat Input (Top)**
```
┌──────────────────────────────────────┐
│  > roll stealth with advantage_      │ ← Input field with prompt
└──────────────────────────────────────┘
```
- Input field with ">" prompt indicator
- Placeholder text shows example commands
- Auto-complete suggestions optional

**Dice Roller Display**
```
┌──────────────────────────────────────┐
│         DICE ROLLER                  │
├──────────────────────────────────────┤
│                                      │
│    [🎲 19]  [🎲 12]                  │ ← Animated dice
│      ↑ Advantage                     │
│                                      │
│    19 + 5 = 24                       │ ← Result
│                                      │
└──────────────────────────────────────┘
```
- Large animated dice appear here when rolling
- Advantage/disadvantage shows both dice
- Arrow/highlight indicates which is used
- Result calculation shown clearly

**Combat Log (Scrolling)**
```
┌──────────────────────────────────────┐
│  COMBAT LOG                          │
├──────────────────────────────────────┤
│  > Eldritch Blast (x2)               │
│  [Attack 1] 1d20+5 = 18 (Hit!)       │
│    Damage: 1d10+3 = 11 force         │
│  [Attack 2] 1d20+5 = 24 (Crit!)      │
│    Damage: 2d10+6 = 18 force         │
│  ─────────────────────               │
│  Total: 29 force damage              │
│                                      │
│  > roll stealth with advantage       │
│  Stealth: 19, 12 → Using 19          │
│  Result: 19 + 4 = 23                 │
│                                      │
│  [Earlier entries...]                │
└──────────────────────────────────────┘
```
- Auto-scrolls to latest entry
- Color-coded by damage type (fire = red text, force = purple)
- Divider lines between actions
- Timestamp optional
- User commands prefixed with ">"

---

## Interaction Patterns

### Ability Button Click
1. Button animates (quick press effect)
2. Command injected into chat: "> Eldritch Blast (x2)"
3. Dice roller shows animation (2 attack rolls, 2 damage rolls)
4. Results stream into combat log in real-time
5. Resources update (if spell slot used, slot circle empties)
6. If ability becomes unavailable, button fades out and disappears

### Advantage/Disadvantage Roll
1. Two dice animate simultaneously
2. Both results show briefly
3. Correct die highlights (glow effect)
4. Unused die fades slightly
5. Result calculation shows selected die

### Resource Depletion
1. Spell cast using last Level 1 slot
2. Slot circles update: ●● → ○○
3. All abilities requiring Level 1 slots begin fade-out animation
4. After 300ms, abilities slide out of view
5. Panel adjusts height smoothly

### Rest Button
1. Click "Long Rest"
2. Confirmation modal appears: "Take a long rest? All resources will be restored."
3. Confirm → Animation of resources filling back up
4. Depleted abilities fade back into view
5. HP bar fills with green animation
6. Success message in combat log

---

## Responsive Behavior

**Wide Screens (2560px+)**:
- Panels expand proportionally
- Center stage can show abilities in 2 columns
- More combat log history visible

**Standard Desktop (1920x1080)**:
- Default layout as described
- Single column abilities

**Laptop (1440px)**:
- Left panel slightly narrower
- Ability cards remain readable
- Combat log scrolls more frequently

**Not Optimized Below 1280px** (V1 scope)

---

## Animation & Polish

### Micro-interactions
- **Button hover**: Subtle lift (2px) + glow
- **Button click**: Press effect + ripple
- **Dice roll**: Tumble animation (2D rotation)
- **Critical hit**: Screen flash + particle burst
- **Critical fail**: Subtle shake
- **Damage numbers**: Pop-in with slight bounce
- **Resource change**: Smooth fill/empty animation

### Transitions
- Panel height changes: 300ms ease-in-out
- Ability fade out: 200ms fade + 100ms slide
- Ability fade in: 300ms fade + slide from top
- Dice result: 100ms delay then snap to result

### Sound (Optional Future Enhancement)
- Dice roll: Clattering sound
- Critical hit: Satisfying "ding"
- Button click: Soft tactile click
- Spell cast: Whoosh/magical effect

---

## Accessibility Considerations

- High contrast ratios (WCAG AA minimum)
- Ability cards have clear focus states for keyboard navigation
- Combat log is screen-reader friendly
- Color is not the only indicator (icons + text for all states)
- Font sizes: Minimum 14px for body text, 16px+ for ability names

---

## Example States

### Full Resources (Start of Combat)
- All spell slots filled (●●)
- All abilities visible and clickable
- HP at maximum (green bar)
- Combat log shows initiative roll

### Mid-Combat (Resources Depleted)
- Level 1 slots used: ○○
- Hellish Rebuke button has faded out (no slots)
- HP at 12/20 (yellow bar)
- Combat log shows 4-5 actions taken
- Temp HP overlay on HP bar (+5 shield)

### Post-Long Rest
- All slots restored: ●●
- All abilities fade back in
- HP fully restored (green bar)
- Combat log: "Long rest completed. All resources restored."
- Lucky feat reset: ●●●

---

## Design Summary

**Strengths of Tactical Dashboard**:
- Clean, organized information architecture
- Everything has a place, easy to scan
- Familiar layout pattern (sidebar + main content)
- Scales well with additional abilities as character levels
- Combat log is prominent and easy to read
- Resource management is clear and visible

**Best For**:
- Players who like organized, structured interfaces
- Those who value information density
- Desktop users with wide monitors
- Players who want quick visual scanning

**Visual Keywords**: Professional, tactical, organized, clean, modern, dashboard, mission control
