# Design Concept C — Cipher's Command Deck

## 1. Narrative Hook
Cipher's Command Deck is a high-clarity tactical HUD that feels ripped from a cutting-edge CRPG. The interface embraces neon circuitry and game-topology cues to make every turn feel like orchestrating a rapid-fire combat sequence. Every action snaps into place, fires, and clears without the player hunting through menus.

## 2. Experience Pillars
- **Rapid Tactics**: All combat decisions are scannable in a single pass; one click always fires the full sequence.
- **Alive & Reactive**: Buttons breathe, dice tumble, exhausted resources slide away instantly.
- **Readable Density**: Information-rich but visually compartmentalized so the eye always lands on what is usable now.

## 3. Screen Layout Blueprint
```
┌──────────────────────────────────────────────────────────┐
│ TOP HEADER (Status Rail)                                │
│ • Cipher portrait + insp toggle • Class/Race • Conditions│
└───────────────┬─────────────────────┬────────────────────┘
                │                     │
                │                     │
┌───────────────▼─────────────┐ ┌─────▼────────────────────┐
│ LEFT COLUMN: Vitals Spine   │ │ CENTER: Action Stack     │
│ - HP/Temp bar               │ │ - Movement ridge         │
│ - Spell/ability trackers    │ │ - Standard command pads  │
│ - Rest controls             │ │ - Bonus/Reaction decks   │
│ - Hex stance toggles        │ │ - Free actions           │
└───────────────┬─────────────┘ └────────┬─────────────────┘
                │                        │
        ┌───────▼───────┐        ┌───────▼───────────────┐
        │ FOOTER: Dice  │        │ RIGHT COLUMN: Combat  │
        │ Roller + Mode │        │ Log + Chat (tabbed)   │
        └───────────────┘        └───────────────────────┘
```
- **Left Column (Vitals Spine)**: Sticky vertical rail with layered cards for HP, spell slots, limited-use abilities, and rest buttons.
- **Center Column (Action Stack)**: Segmented "command pads" grouped by action economy, each pad is full-width with embedded roll & effect preview.
- **Right Column (Narrative Feed)**: Tabbed pane toggles between Combat Log, Chat, and Resource History.
- **Footer**: Dice roller with advantage/disadvantage toggles and last-result recall.

## 4. Component Detail
### 4.1 Character Header (Top Rail)
- Circular portrait with neon ring indicating inspiration. Click toggles inspiration; glow intensifies when active.
- Name, class/level, race stacked inline; hover reveals expandable bio card.
- Status effects rendered as luminous chips, color-coded by effect type (buff, debuff, condition).

### 4.2 Vitals Spine
- **HP Meter**: Dual-layer bar (core HP + sliding temp overlay). Critical thresholds trigger color shifts (green>amber>crimson) and subtle shake animation when dropping below 25%.
- **Spell Slots**: Horizontal pip rows with luminous fill. Hover displays remaining casts and linked spells.
- **Limited Abilities**: Stackable badges (e.g., Lucky, Magical Cunning) with countdown circles that animate clockwise on use.
- **Rest Controls**: Two buttons with safety arm: click, hold for 0.5s to confirm to avoid accidental rests.
- **Stance Toggles**: Hex-ready context toggles (e.g., Cover, Advantage triggers) pinned beneath resources.

### 4.3 Action Stack
- Each action group header floats with a holographic label (e.g., "Standard Action") and displays available count.
- Individual action pads are rectangular with three regions: icon (left), primary action text with roll summary (center), and quick-effect chips (right). Clicking anywhere triggers full execution.
- After execution, pad collapses upward revealing roll breakdown; depleted actions animates off into "stasis vault" panel in column base.

### 4.4 Dice Roller & Modes
- Footer houses 3-mode roller: Normal, Advantage, Disadvantage. Mode selection uses toggle chips that glow when active.
- Manual dice entry supported for ad-hoc rolls.
- Previous roll history collapses into chip row for rapid re-rolls.

### 4.5 Combat Log & Chat
- Log entries grouped by turn; each expand/collapse; critical hits get animated border flare.
- Chat tab provides natural language command input with quick templates ("cast hellish rebuke on goblin").

## 5. Interaction Patterns
- **Hover States**: Pads lift gently, intensifying glow. Disabled actions darken and lose animation.
- **Click Feedback**: Instant compression animation and energy ripple outward, accompanied by dice roll spawn in footer.
- **Resource Exhaustion**: Items slide down with motion blur into stasis vault. Vault shows counters and reappears on rest.
- **Errors (e.g., no spell slot)**: Pad shakes horizontally and displays inline tip to short rest or toggle different action.

## 6. Visual Language
- **Palette**: Charcoal background (#14151c), neon magenta (#ff3fa4), hyper teal (#2ff0e0), electric amber for warnings (#f5a623).
- **Typography**: Primary headline — Space Grotesk; Body — Inter. Numeric displays use Variable tabular numerals.
- **Iconography**: Line icons with neon outer glows; action economy icons (movement shoe, sword, flame) unify theme.
- **FX**: Circuit-like animated borders trace around active panels; dice appear as luminous polyhedral outlines.

## 7. Motion & Microinteractions
- **Dice Roll**: 2D tumbling polyhedra drop from header into footer tray, with particle scattering on land.
- **Critical Hit**: Camera vignette pulses; log entry receives lens flare overlay for 1.5s.
- **Resource Regen**: Resting repopulates stasis vault; icons ascend with reverse blur.
- **Advantage Toggle**: Switching advantage/disadvantage rotates dice tray cards 180° with color swap (teal ↔ magenta).

## 8. Responsive Notes
- Desktop-first; minimum width 1440px. Below 1280px, right column collapses into hoverable drawer; header condenses to icon row.
- Supports ultrawide by centering action stack and extending background patterns.

## 9. Implementation Thoughts
- Use CSS grid for 3-column baseline; fixed-width left/right columns with flexible center.
- Framer Motion for pad lift/compress interactions and resource slide animations.
- Centralized action state machine ensures pad hides immediately when resource spent.

