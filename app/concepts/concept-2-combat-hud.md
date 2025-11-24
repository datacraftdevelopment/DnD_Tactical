# Design Concept 2: Combat HUD

## Overview
An **immersive, game-inspired overlay interface** that feels like playing a modern CRPG or action RPG. Information is presented in floating widgets and contextual overlays with the battlefield/combat taking conceptual center stage. Think "you ARE in combat" rather than "managing combat."

---

## Visual Theme

**Style**: Immersive gaming HUD with magical/arcane aesthetic
**Inspiration**: Baldur's Gate 3, Dragon Age, Final Fantasy XIV combat UI, Diablo action bars
**Color Palette**:
- Background: Transparent dark overlay (#000000 at 60% opacity) over subtle battlefield texture
- Primary elements: Semi-transparent panels with glowing borders
- Magic accent: Arcane purple/magenta (#c026d3) with glow
- Energy accent: Electric cyan (#06b6d4)
- Health: Crimson red (#dc2626) to vibrant green (#22c55e) gradient
- Spell effects: Ethereal particle effects, light blooms

**Typography**:
- Headers: Fantasy-gaming hybrid (Cinzel, Philosopher, or similar)
- Body: Clean sans-serif (Quicksand, Nunito)
- Combat numbers: Bold display font with outlines
- Combat log: Semi-condensed sans-serif

---

## Layout Structure

```
┌─────────────────────────────────────────────────────────────────┐
│  ╔══════════════════════════════════════════════════════════╗   │
│  ║ [CIPHER] Warlock 2              ⚡20/20 HP  ✨Inspired  ║   │ ← Top HUD bar
│  ╚══════════════════════════════════════════════════════════╝   │
│                                                                 │
│  ┌───────┐                                      ┌────────────┐ │
│  │ STR 8 │                                      │  SPELL     │ │ ← Floating stat
│  │ DEX15 │                                      │  SLOTS     │ │   & resource
│  │ CON15 │         [COMBAT SPACE]               │            │ │   widgets
│  │ INT10 │                                      │  Lv1: ●●   │ │
│  │ WIS13 │                                      │            │ │
│  │ CHA16 │                                      │  LIMITED   │ │
│  └───────┘                                      │  Lucky:●●● │ │
│                                                 └────────────┘ │
│                                                                 │
│           ┌─────────────────────────────────┐                  │
│           │  ACTION WHEEL / RADIAL MENU     │                  │ ← Circular action
│           │                                 │                  │   selector (center)
│           │         [E.BLAST]               │                  │
│           │    [DAGGER]  ⚔️  [H.REBUKE]    │                  │
│           │                                 │                  │
│           └─────────────────────────────────┘                  │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ [COMBAT LOG & DICE AREA]                                │   │ ← Bottom drawer
│  │ > Eldritch Blast (x2)                                   │   │
│  │ [🎲 18] Hit! → 11 force  [🎲 24] Crit! → 18 force      │   │
│  │ Total: 29 force damage                                  │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

**Layout Philosophy**: Information floats around the edges, center is reserved for action selection and visual feedback

---

## Component Specifications

### Top HUD Bar

```
╔═══════════════════════════════════════════════════════════════════╗
║  👤 CIPHER                    Warlock 2 • Changeling              ║
║  ████████████████████ 20/20 HP        [+5 TEMP]   ✨ Inspiration ║
╚═══════════════════════════════════════════════════════════════════╝
```

**Elements**:
- Character name with subtle glow effect
- Class/level badge
- HP bar (horizontal, full-width) with gradient fill
- Temp HP shown as shield overlay on HP bar
- Inspiration star (animated pulse when active)

**Styling**:
- Semi-transparent dark background (#000000 at 70%)
- Border glows with character class color (purple for Warlock)
- HP bar has inner glow effect
- All text has subtle shadow for readability

---

### Floating Stat Widget (Left Side)

```
┌─────────────┐
│ ATTRIBUTES  │
├─────────────┤
│   STR   8   │
│   DEX  15   │
│   CON  15   │
│   INT  10   │
│   WIS  13   │
│ ★ CHA  16   │ ← Primary stat starred
├─────────────┤
│  PROF  +2   │
└─────────────┘
```

**Design**:
- Compact vertical card
- Semi-transparent background
- Glowing border (subtle pulse)
- Primary stat has star indicator + accent glow
- Hoverable to show modifiers (+3, +2, etc.)

**Interaction**:
- Can minimize to just show primary stat
- Click to expand full stats + skills
- Stays pinned to left edge

---

### Floating Resource Widget (Right Side)

```
┌──────────────────┐
│   SPELL SLOTS    │
├──────────────────┤
│   Cantrips  ∞    │
│                  │
│   Level 1        │
│     ●●           │ ← Orbs with glow
│                  │
├──────────────────┤
│ LIMITED USES     │
├──────────────────┤
│  Lucky           │
│   ●●●            │
│                  │
├──────────────────┤
│  [SHORT REST]    │
│  [LONG REST]     │
└──────────────────┘
```

**Design**:
- Semi-transparent panel
- Spell slot orbs are circular with magical glow
- Filled orbs pulse gently
- Empty orbs are dim outlines
- Rest buttons have magical particle effect on hover

**Visual Treatment**:
- Each spell level has different colored orbs (Level 1 = blue-purple)
- Used slots show cracked/depleted orb graphic
- Limited uses show as smaller orbs grouped together

---

### Central Action Wheel (THE CORE)

This is a **radial/circular menu** that organizes abilities by action type in a visually striking way.

```
                    [MOVEMENT]
                        ⬆️

        [BONUS]                    [STANDARD]
           ⬅️              ⚔️              ➡️


        [REACTION]                [FREE]
           ⬇️                         ⬇️
```

**Visual Design**:
- Center icon: Sword/shield icon representing "Combat Actions"
- Action types arranged in circle/pentagon around center
- Each section is a clickable wedge/segment
- Click section → Expands to show abilities in that category

**Expanded State** (Example: Standard Action selected):
```
┌─────────────────────────────────────────────┐
│          STANDARD ACTION                    │
├─────────────────────────────────────────────┤
│                                             │
│  ┌─────────────────────────────────────┐   │
│  │  ⚡ ELDRITCH BLAST (x2)             │   │
│  │  Cantrip • +5 hit • 1d10+3 force    │   │
│  │  [CAST]                             │   │
│  └─────────────────────────────────────┘   │
│                                             │
│  ┌─────────────────────────────────────┐   │
│  │  🗡️ DAGGER                          │   │
│  │  Weapon • +4 hit • 1d4+2 piercing   │   │
│  │  [ATTACK]                           │   │
│  └─────────────────────────────────────┘   │
│                                             │
│               [BACK TO WHEEL]               │
└─────────────────────────────────────────────┘
```

**Ability Cards in Expanded View**:
- Large, prominent cards with icon on left
- Name in bold with type/school below
- Attack/damage stats in condensed format
- Action button on right ([CAST], [ATTACK], [USE])
- Glow effect on hover
- Disabled abilities are grayed out with lock icon

**Alternative Expanded Design** (Horizontal action bar):
```
┌──────────────────────────────────────────────────────────────┐
│  STANDARD ACTION                                             │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐        │
│  │ ⚡       │  │ 🗡️      │  │ (empty) │  │ (empty) │        │
│  │ ELDRITCH│  │ DAGGER  │  │         │  │         │        │
│  │ BLAST   │  │         │  │         │  │         │        │
│  │ (x2)    │  │         │  │         │  │         │        │
│  └─────────┘  └─────────┘  └─────────┘  └─────────┘        │
└──────────────────────────────────────────────────────────────┘
```
- Abilities shown as large square/rectangular tiles
- Icon dominant
- Click to execute immediately
- Tooltip on hover shows full stats

**Action Type Indicators**:
- Movement: Green/blue sprint icon
- Standard: Red/orange sword icon
- Bonus: Yellow lightning icon
- Reaction: Blue shield icon
- Free: Gray/white hand icon

---

### Bottom Combat Log Drawer

```
┌─────────────────────────────────────────────────────────────────┐
│  > roll stealth with advantage_                          [▼]    │ ← Input + minimize
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  🎲 [DICE AREA]                                                │
│     [19]  [12]  ← Advantage                                    │
│      ↑                                                          │
│   19 + 4 = 23                                                  │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│  COMBAT LOG                                                     │
│  ────────────────────────────────────────────────────────────  │
│  > Eldritch Blast (x2)                                         │
│  [Attack 1] 🎲18 HIT → 1d10+3 = 11 force damage               │
│  [Attack 2] 🎲24 CRIT! → 2d10+6 = 18 force damage             │
│  ═══════════════════════════════════════════════════════════   │
│  💥 TOTAL: 29 force damage                                     │
│                                                                 │
│  > roll stealth with advantage                                 │
│  Stealth: [19] [12] → 23                                       │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Design**:
- Drawer slides up from bottom (can minimize to just input bar)
- Dice area shows animated dice when rolling
- Combat log scrolls upward (newest at bottom)
- Semi-transparent background
- Glowing borders

**Dice Animation Zone**:
- Large dice appear and tumble
- Results pop in with particle effects
- Advantage/disadvantage shows both dice side-by-side
- Arrow indicates which is used
- Totals displayed prominently with +/- breakdown

**Combat Log Formatting**:
- User commands in white with ">" prefix
- Attack rolls in cyan
- Damage in colored text (fire=red, force=purple, etc.)
- Crits have extra emphasis (CRIT! in gold, sparkle effect)
- Totals in large, bold text with damage type icon

**Minimized State**:
```
┌─────────────────────────────────────────────────────────────────┐
│  > _                                                      [▲]   │
└─────────────────────────────────────────────────────────────────┘
```
- Just input field visible
- Click arrow to expand full log + dice area

---

## Interaction Patterns

### Action Wheel Navigation
1. **Default state**: Wheel shows 5 action type segments
2. **Hover segment**: Segment glows, shows action type name
3. **Click segment**: Wheel transitions to expanded ability list for that type
4. **Select ability**: Click ability card → Execute immediately
5. **Results**: Dice area animates, combat log updates
6. **Return**: Click "Back" or press ESC to return to wheel view

### Alternative: Quick-Action Mode
- Hold SHIFT to see all abilities in compact overlay (no wheel interaction needed)
- Click ability directly from overlay
- Release SHIFT to return to wheel

### Ability Execution Flow
1. Click "Eldritch Blast (x2)" ability card
2. Card flashes/pulses
3. Action wheel minimizes to corner
4. Dice area expands and shows 2 attack dice rolling
5. First attack resolves → damage dice roll
6. Second attack resolves → damage dice roll
7. Total appears with emphasis animation
8. Combat log updates with full breakdown
9. Action wheel returns to default state

### Resource Depletion Animation
1. Cast Hellish Rebuke (uses Level 1 spell slot)
2. Spell slot orb in right widget cracks and dims
3. Particle effect disperses from orb
4. Counter updates: ●● → ●○
5. If last slot, Hellish Rebuke card grays out with lock icon
6. Card fades to 50% opacity (still visible for awareness)

### Advantage/Disadvantage Visual
1. Command parsed: "roll attack with advantage"
2. Dice area shows TWO d20s appear simultaneously
3. Both dice tumble and land
4. Dice show: [19] and [12]
5. Higher die (19) glows brightly
6. Lower die (12) fades to 30% opacity
7. Arrow points to 19: "Using higher roll"
8. Result calculation: 19 + 5 = 24

### Rest Interaction
1. Click "Long Rest" button in resource widget
2. Overlay modal appears with confirmation
3. Background blurs, modal glows
4. "Rest for 8 hours? All resources will be restored."
5. Confirm → All orbs in resource widget refill with cascading animation
6. HP bar fills with healing particle effect
7. Grayed-out abilities regain color and unlock
8. Combat log: "✨ Long rest completed"

---

## Animation & Visual Effects

### Particle Effects
- **Spell casting**: Arcane particles swirl from ability card to dice area
- **Damage dealt**: Impact particles burst from damage numbers
- **Critical hit**: Screen flash + radial particle burst + screen shake
- **Healing/rest**: Green sparkles flow into HP bar
- **Resource consumption**: Energy disperses from depleted orb

### Glow Effects
- Ability cards have soft inner glow
- Hovered elements brighten
- Active spell slots pulse gently
- Character class color (purple) glows on borders
- Critical hits add gold bloom effect

### Transitions
- Action wheel to expanded view: 200ms rotation + fade
- Dice roll: 600ms tumble animation
- Resource change: 300ms fill/drain with particle trail
- Ability appearing: 250ms fade-in from below
- Ability disappearing: 200ms fade-out with particle disperse

### Ambient Effects
- Very subtle animated background (optional: smoke/mist effect)
- Floating particles in empty space
- HP bar has slight shimmer overlay
- Spell slot orbs have rotating highlight

---

## Responsive Behavior

**Wide Screens (2560px+)**:
- Action wheel can be larger (more breathing room)
- Combat log shows more history
- Resource widgets can show expanded info by default

**Standard Desktop (1920x1080)**:
- Default layout as described
- Action wheel centered
- All widgets comfortably visible

**Laptop (1440px)**:
- Stat widget can minimize to icon
- Resource widget shows condensed info
- Action wheel slightly smaller
- Combat log drawer minimizes more aggressively

**Not Optimized Below 1280px** (V1 scope)

---

## Unique Features of Combat HUD

### Contextual Tooltips
- Hover over ability card → Detailed tooltip appears
- Shows: Full description, range, damage breakdown, save DC
- Tooltip positioned near mouse, semi-transparent

### Combat State Indicators
- Top HUD bar can show combat status: "🗡️ In Combat" badge
- Initiative order (future): Small portrait icons across top
- Concentration indicator (future): "🧠 Concentrating on [Spell]"

### Quickcast Bar (Optional Enhancement)
- Favorites bar below action wheel
- Drag abilities to pin them for instant access
- Example: Eldritch Blast pinned → one-click cast without opening wheel

### Damage Type Color Coding
Consistent visual language:
- 🔥 Fire: Red/orange
- ⚡ Force: Purple/magenta
- 🗡️ Piercing: Silver/gray
- 💀 Necrotic: Black/green
- ✨ Radiant: Gold/white
- 🧊 Cold: Blue/cyan

---

## Accessibility Considerations

- High contrast mode option (removes transparency, increases contrast)
- Reduce motion option (disables particle effects and complex animations)
- All interactive elements have focus indicators
- Screen reader labels for all icons and visual-only elements
- Colorblind mode options (adjusts damage type colors)

---

## Example States

### Combat Start (Full Resources)
- All spell slot orbs glowing and filled
- Action wheel shows all 5 segments active
- HP bar full with vibrant green
- Combat log shows: "⚔️ Roll Initiative: 15"
- All abilities unlocked and glowing

### Mid-Combat (Partial Resources)
- Level 1 slots: ●○ (one used, one remaining)
- HP bar at 60% (yellow-orange gradient)
- Temp HP shown as +5 shield overlay
- Hellish Rebuke still visible (1 slot remaining)
- Combat log shows 3-4 actions
- Dice area shows last roll results fading out

### Resource Depleted
- Level 1 slots: ○○ (both cracked/empty)
- Hellish Rebuke card grayed with lock icon (still visible but disabled)
- HP bar at 30% (red gradient)
- Action wheel: Reaction segment dimmed (no available reactions)
- Combat log shows: "⚠️ Out of spell slots"

### Post-Long Rest
- All orbs refill with cascading glow animation
- HP bar fills from current to max with particle trail
- Grayed abilities regain full color and unlock
- Combat log: "✨ Long rest completed. All resources restored."
- Background subtle sparkle effect for 2 seconds

---

## Design Summary

**Strengths of Combat HUD**:
- Immersive, game-like experience
- Visually striking and modern
- Radial menu is novel and space-efficient
- Excellent visual feedback and polish
- Feels exciting and immediate
- Strong sense of "being in combat"

**Best For**:
- Players who want an immersive experience
- Those who love modern game UIs
- Players who value aesthetics and visual effects
- Users comfortable with non-traditional layouts
- Desktop users who want something that feels premium

**Visual Keywords**: Immersive, magical, radial, HUD, overlay, gaming, effects, modern, tactical, CRPG

---

## Technical Implementation Notes

### Recommended Tech Stack
- **Radial Menu**: CSS clip-path or SVG-based wheel
- **Particles**: tsParticles or custom canvas implementation
- **Dice Animation**: CSS 3D transforms or canvas
- **Glow Effects**: CSS box-shadow with filter: blur()
- **Animations**: Framer Motion or CSS keyframes

### Performance Considerations
- Particle effects should be GPU-accelerated
- Limit particles on lower-end devices
- Use will-change CSS for animating elements
- Lazy-load combat log history (virtual scrolling)
