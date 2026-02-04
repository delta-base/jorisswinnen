
# Navigation Redesign: MATURITY Blue + Header Integration

## Overview
Two changes to update the navigation system:
1. **MATURITY Color**: Change from teal to blue
2. **Header Navigation**: Move pillar menu to header right side with hover-activated colored background boxes

---

## Part 1: MATURITY Color Change (Teal → Blue)

### Current State
- MATURITY uses `teal` color (`--status-teal: 174 60% 40%`)
- Used in: Header, PillarNavigation, data config

### Proposed Changes
Add a new `--status-blue` CSS variable and use it for MATURITY:

**File: `src/index.css`** (add new color variable)
```css
/* Line ~46-48: Add blue status color */
--status-teal: 174 60% 40%;
--status-purple: 270 50% 45%;
--status-blue: 217 91% 50%; /* New - for MATURITY */
--status-gold: 45 93% 47%;
```

**File: `tailwind.config.ts`** (add to status colors)
```typescript
status: {
  // ... existing
  blue: "hsl(var(--status-blue))", // New
}
```

**File: `src/components/Header.tsx`**
```typescript
// Line 15: Change maturity color
const pillarColors: Record<string, string> = {
  project: 'text-status-amber',
  flow: 'text-status-green',
  maturity: 'text-status-blue',  // Changed from teal
  value: 'text-status-gold',
};
```

---

## Part 2: Move Navigation to Header Right

### Current Architecture
- `PillarNavigation` is a separate `<nav>` below the `<Header>`
- Renders colored text links with active state border/background

### New Design
- Remove separate `<PillarNavigation>` component from layout
- Integrate pillar links INTO the Header component on the right side
- Each pillar shows as text-only with the scoring underneath by default
- the scoring of PROJECT as an amber dot, not a numerical %
- On hover: colored background box appears as "menu button"
- Active state: solid colored background

### Visual Concept

```text
┌─────────────────────────────────────────────────────────────────────────┐
│ [Logo] LivePulse              [65%] Health │ PROJECT │ FLOW │ MATURITY │ VALUE │
│        System Cockpit         Updated...   │ (purple)│(green)│ (blue)  │(gold) │
└─────────────────────────────────────────────────────────────────────────┘
                                              ↑ Hover shows colored bg box
```

### File Changes

**File: `src/components/Header.tsx`**

1. Import `NavLink` and `useLocation`
2. Add pillar navigation links to the right side
3. Apply hover and active styles with colored backgrounds

```typescript
import { useLocation } from 'react-router-dom';
import { NavLink } from './NavLink';

// Color config for nav buttons
const pillarNavConfig: Record<string, { text: string; hover: string; active: string }> = {
  project: {
    text: 'text-status-purple',
    hover: 'hover:bg-status-purple/15 hover:text-status-purple',
    active: 'bg-status-purple text-white',
  },
  flow: {
    text: 'text-status-green',
    hover: 'hover:bg-status-green/15 hover:text-status-green',
    active: 'bg-status-green text-white',
  },
  maturity: {
    text: 'text-status-blue',
    hover: 'hover:bg-status-blue/15 hover:text-status-blue',
    active: 'bg-status-blue text-white',
  },
  value: {
    text: 'text-status-gold',
    hover: 'hover:bg-status-gold/15 hover:text-status-gold',
    active: 'bg-status-gold text-black',
  },
};

// In the header right section, replace pillar scores with nav links:
<div className="flex items-center gap-1">
  {['project', 'flow', 'maturity', 'value'].map((pillar) => {
    const isActive = /* check route */;
    const config = pillarNavConfig[pillar];
    
    return (
      <NavLink
        key={pillar}
        to={`/${pillar}`}
        className={cn(
          'px-4 py-2 rounded-lg text-sm font-bold uppercase transition-all duration-200',
          isActive 
            ? config.active 
            : cn(config.text, config.hover)
        )}
      >
        {pillar}
      </NavLink>
    );
  })}
</div>
```

**File: `src/components/PillarPageLayout.tsx`**

Remove the `<PillarNavigation />` component from the layout since it's now in the header.

```typescript
// Remove this line:
import { PillarNavigation } from './PillarNavigation';

// Remove from render:
// <PillarNavigation />
```

---

## Technical Summary

| File | Change |
|------|--------|
| `src/index.css` | Add `--status-blue` CSS variable |
| `tailwind.config.ts` | Add `status.blue` color |
| `src/components/Header.tsx` | Add navigation links, update MATURITY to blue |
| `src/components/PillarPageLayout.tsx` | Remove `<PillarNavigation />` |
| `src/data/dashboardData.ts` | Change MATURITY color from `'teal'` to `'blue'` |

---

## Implementation Order

1. Add `--status-blue` CSS variable to `src/index.css`
2. Add `blue` to Tailwind status colors in `tailwind.config.ts`
3. Update `dashboardData.ts` to use `'blue'` for MATURITY
4. Refactor `Header.tsx` to include pillar navigation with hover effects
5. Remove `PillarNavigation` from `PillarPageLayout.tsx`
6. Test hover states and active route highlighting
