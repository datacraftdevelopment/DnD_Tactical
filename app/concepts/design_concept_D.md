# Design Concept D — Arcane War Room

## 1. Narrative Hook
Arcane War Room transforms Cipher's combat turns into ritual command sequences. The interface is a floating sanctum where actions manifest as arcane sigils, resources flow through arcane vials, and the battlefield narrative wraps around the player like a living grimoire.

## 2. Experience Pillars
- **Ritualized Control**: Every action feels like invoking a spell circle—dramatic without sacrificing speed.
- **Spatial Awareness**: Action economy represented as orbits around a central dais; available options literally move closer.
- **Immersive Feedback**: The UI responds with light cones, embers, and spectral dice that sells every roll.

## 3. Spatial Blueprint
```
┌──────────────────────────────────────────────────────────┐
│ PANORAMIC STATUS BAR                                    │
│ • Portrait, Nameplate, Class • Conditions • Momentum arc │
└───────────────┬───────────────────────────────┬──────────┘
                │                               │
        ┌───────▼─────────┐             ┌───────▼─────────┐
        │ ARCANE DAIS     │             │ WARLOCK'S LEDGER│
        │ (Action Orbital │             │ (Log + Filters) │
        │  Interface)     │             └─────────────────┘
        └───────┬─────────┘
                │
        ┌───────▼─────────┐
        │ RESOURCE DOCK   │
        │ (Vials, Rest,   │
        │  Dice, Chat)    │
        └─────────────────┘
```
- **Panoramic Status Bar**: Curved top band displaying character stats, inspiration, and active effects.
- **Arcane Dais**: Central hex platform with orbiting action sigils segmented by action economy ring.
- **Warlock's Ledger**: Right-hand vertical panel holding combat log, filters, and historical analytics.
- **Resource Dock**: Bottom strip with spell-slot vials, limited-use sigils, rest glyphs, and chat roller.

## 4. Component Detail
### 4.1 Panoramic Status Bar
- Portrait inset within brass frame; inspiration toggles via embedded gem that lights when active.
- Momentum arc charts flow of battle (tracking damage dealt vs taken); optional mechanic but provides dramatic context.
- Conditions rendered as rotating runes with tooltip breakdown.

### 4.2 Arcane Dais & Orbital Interface
- The dais is a luminous hexagon; each face maps to an action economy category (Movement, Standard, Bonus, Reaction, Free, Utility).
- Usable actions spawn as floating sigils on their category face. They orbit gently; when hovered they drift inward, revealing name, range, roll summary.
- Clicking (or drag-dropping) a sigil locks it into the dais center, flashes the circle, and auto-executes the action.
- Follow-up chains (e.g., multi-beam Eldritch Blast) appear as sequential pulses across the hex floor, showing roll results in order.

### 4.3 Warlock's Ledger
- Stacked cards by round; expand to reveal roll math, resource consumption, and target notes.
- Filters down the side: Damage Type, Turn Owner, Criticals, Reactions.
- Search bar supports natural language queries like "show all fire damage." Results highlight relevant cards.

### 4.4 Resource Dock
- Spell slots visualized as glass vials filled with molten energy; draining turns them dark and cracked.
- Limited-use abilities (Lucky, Magical Cunning) appear as carved stones with charge glyphs that fade as spent.
- Rest buttons are ritual circles requiring click + trace (drag along glyph) to confirm.
- Dice roller is a floating orb; switching to advantage/disadvantage spins it to reveal twin or single dice.
- Chat input doubles as incantation console; recognized action names glow and nudge corresponding sigils on the dais.

## 5. Interaction Patterns
- **Sigil Availability**: Active sigils emit steady light cones; inactive sigils drift to the outer orbit, semi-transparent.
- **Execution Feedback**: When an action resolves, spectral dice streak from top to center; numbers explode over targets before flowing into the Ledger.
- **Critical Events**: Critical hits trigger a planar rift animation across the dais; failures cause the sigil to shatter and reconstruct.
- **Resource Resets**: Long rest causes vials to refill with a rising liquid animation, accompanied by soft chime.
- **Combined Actions**: If multiple actions chained (e.g., reaction prompt), prompts slide up from dais edge with confirm/cancel gestures.

## 6. Visual Language
- **Palette**: Obsidian base (#0f0c11), molten brass (#c28b37), infernal crimson (#e04848), eldritch teal (#3ec8b8), arcane violet (#8c68ff).
- **Textures**: Subtle volumetric fog and parchment etching overlays; swirling particles respond to cursor movement.
- **Typography**: Headlines — Neue Haas Grotesk Display with uppercase tracking; Body — Source Sans Pro for readability; Numerics use Fira Code italics for arcane feel.
- **Iconography**: Custom sigils encoding action types; rest icons use circular runic inscriptions.

## 7. Motion & Microinteractions
- **Orbit Mechanics**: Physics-inspired easing keeps sigils calmly rotating; when ability is about to become available (e.g., reaction trigger), its orbit accelerates and glows.
- **Drag Invocation**: Dragging a sigil leaves behind light trails; release snaps with easing into center.
- **Dice Animations**: On roll, translucent dice roll along the dais edges before bursting into particle spray.
- **Chat Recognition**: Typing recognized spells causes gentle hum and small aurora linking input box to sigil.

## 8. Accessibility & Clarity
- Ensure all sigils have alternative textual labels surfaced in tooltip and in a queue list for screen readers.
- Provide "2D list view" toggle to switch orbital layout into Column list for accessibility or streaming overlays.
- Color usage meets contrast ratios; rely on shape and animation (not color alone) to indicate availability.

## 9. Implementation Notes
- Use WebGL/Canvas layer (Three.js or Pixi.js) for the dais and sigil orbit animations; overlay React components for interactions.
- State machine manages sigil states (available, pending, exhausted) to sync with Supabase updates.
- Combat log uses virtualized list for performance, with Framer Motion for turn expansion.
- Provide developer hooks so action execution can be triggered via keyboard (e.g., numbers mapped to nearest sigils).

