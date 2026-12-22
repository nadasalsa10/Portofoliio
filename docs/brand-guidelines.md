# Brand Guidelines — Nada Portfolio

## 1. Brand Essence

- **Name:** Nada
- **Tagline:** Systems · Tools · Taste
- **Archetype:** The Archival Craftsperson & Design Engineer
- **Visual Metaphor:** Tactile field manuals, gilded brass compass geometry, warm archival parchment set against matte obsidian charcoal.

## 2. Brand Voice & Tone

- **Calm Authority:** Direct, measured prose. Every sentence carries weight; avoid startup hype or inflated superlatives.
- **Tactile & Editorial:** Borrow language from bookbinding, cartography, and architectural monographs (*Volume, Field Manual, Ledger, Colophon, Edition*).
- **Precision with Warmth:** Technical depth expressed with human clarity.

## 3. Color Palette

Harmonized with the three interactive Field Manual volumes (`#363126` Codex, `#945A3E` Claude Code, `#566044` Cursor) and the matte `#1D1B1B` display stage.

| Role | Name | Hex | Usage | Contrast vs Canvas (`#141211`) |
|------|------|-----|-------|--------------------------------|
| Canvas | Warm Obsidian | `#141211` | Page ground | — |
| Stage | Book Charcoal | `#1D1B1B` | 3D book showcase stage & elevated cards | — |
| Surface | Deep Umber | `#211E1C` | Cards, panels, modals | — |
| Foreground | Archival Parchment | `#F3EBDC` | Primary headings & body text | 15.6:1 (AAA) |
| Muted Ink | Aged Linen | `#B5A892` | Secondary descriptions & labels | 7.6:1 (AAA) |
| Primary Accent | Antique Brass | `#D4B475` | Highlights, active indices, focus accents | 9.5:1 (AAA) |
| Volume I | Codex Bronze | `#786245` | Systems & architecture pillar | — |
| Volume II | Terracotta Sienna | `#945A3E` | Craft & interfaces pillar | — |
| Volume III | Archival Olive | `#566044` | Creative tech pillar | — |
| Hairline Border | Gilded Rule | `rgba(234, 217, 179, 0.14)` | Section rules, frames, dividers | — |

## 4. Typography

- **Display / Headings:** `Playfair Display` (400, 600, 700, italic 400/600) — classical high-contrast editorial serif echoing the Field Manual cover.
- **Body / Reading:** `Source Serif 4` (400, 500, 600) for long-form editorial copy and `Inter` (400, 500, 600) for compact UI controls.
- **Metadata / Catalogs:** `JetBrains Mono` (400, 500) — uppercase tracked labels (`0.16em`), edition numbers, timestamps, coordinates.

## 5. Iconography & Imagery

- **Icon Family:** Phosphor Icons (`@phosphor-icons/react`), `regular` / `light` weight consistently across UI controls.
- **Zero Emojis:** Never use Unicode emojis as structural or navigation icons.
- **Hero Centerpiece:** Unmodified ThreeUI `<BestsellerBooks />` 3D Field Manual showcase with animated cover artwork, layered paper edges, and interactive opening cover.
