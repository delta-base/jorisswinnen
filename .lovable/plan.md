

# Add Celebration Grid Section to Bottom of Every Page

## Overview

Convert the uploaded HTML Celebration Grid (an interactive SVG-based grid with hover reveals and click-to-reflect modals) into a React component, and place it at the bottom of every page — just above the footer note in `PillarPageLayout` and in `Index.tsx`.

## New Component: `src/components/CelebrationGrid.tsx`

A self-contained React component that ports the uploaded HTML:
- SVG grid with 3 columns (Mistakes, Experiments, Practices) and diagonal success/failure zones
- Hover effects showing labels (CSS-driven, using Tailwind + inline styles)
- Click opens a modal (using existing shadcn Dialog) with Failure/Success textareas
- Local state for notes (per-column, in-memory)
- Learning bar SVG at the bottom
- Styled to match the existing app theme (card border, rounded corners) while preserving the grid's distinctive visual identity (Bebas Neue headings, color scheme)

## Integration Points

| File | Change |
|------|--------|
| `src/components/CelebrationGrid.tsx` | New component — full port of the HTML |
| `src/components/PillarPageLayout.tsx` | Import and render `<CelebrationGrid />` after `<BottleneckImprovement />`, before footer |
| `src/pages/Index.tsx` | Import and render `<CelebrationGrid />` after `<BottleneckImprovement />`, before footer |

## Technical Approach

- SVG markup inlined in JSX
- Hover effects via CSS classes (same `.col-g` pattern, scoped with Tailwind or CSS module)
- Modal uses shadcn `Dialog` with two `Textarea` fields and Save/Close buttons
- Column data array defines labels, titles, colors per column
- Notes stored in `useState<Record<number, {failure: string; success: string}>>`
- Fonts: Bebas Neue already importable via Google Fonts (add to index.css if not present)

