# Design System: Nada Portfolio — Codex Gate & Arcane Realm (MASTER)

## Experience Flow
1. **Stage 1 — Interactive 3D Codex Gate (`BookGate.tsx`)**:
   - Fullscreen dark chamber centered on the exact ThreeUI `<BestsellerBooks />` component (`src/components/BestsellerScene.tsx`).
   - Clicking the 3D cover (or "Open book") opens the physical cover with fanning pages and fires a non-invasive `postMessage` hook that unlocks and transitions into Stage 2.
2. **Stage 2 — Arcane Fantasy Portfolio Realm (Faëria-inspired)**:
   - **Hero (`HeroRealm.tsx`)**: Misty teal-turquoise sky blending into warm ember horizon, metallic gilded `NADA` mythic wordmark, beveled gold CTA, interactive 3D fanned card stack with clickable Showreel card, organic terrain edge, and carved wood/gold mid-page navigation bar.
   - **Discipline Deck (`CardDeckSection.tsx`)**: Interactive 3D cascading collectible skill cards over an engraved hex-map ground (`Who is Nada?`).
   - **Craft Simulator (`CraftArenaSection.tsx`)**: Interlocking spinning brass gears beside `How I Craft?` paired with a live animated hexagonal workflow monitor.
   - **Project Arena (`ProjectBoardSection.tsx`)**: `< PREV | (01) | NEXT >` turquoise jewel medallion ribbon, clickable multi-terrain hex module map, floating project lore card, bottom card-hand HUD, and accessible case-study modal.
   - **Quest Band & Footer (`QuestContactFooter.tsx`)**: Bioluminescent teal `Start a Quest` email band + dark footer with interactive floating 3D hex-tile island cluster and return-to-codex control.

## Token & Quality Contracts
- Single source of truth: `assets/design-tokens.css` (3-layer: Primitive → Semantic → Component)
- Vector icons: Phosphor Icons (`@phosphor-icons/react`), zero emojis
- Typography: `Cinzel Decorative` + `Cinzel` (mythic headers), `Source Serif 4` (editorial copy), `Inter` (UI controls), `JetBrains Mono` (HUD metadata)
- Accessibility: WCAG AA/AAA dark contrast, keyboard focus rings, `Escape` modal dismissal, `prefers-reduced-motion` honored.
