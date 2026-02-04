
# Learning Stop Layout Adjustments

## Overview
Two simple styling changes to the Learning Stop component:
1. **Equal Space Division**: Split the container 50/50 between triangle visualization and sliders
2. **Purple Triangle Lines**: Ensure the triangle outline uses consistent purple color

---

## Current State Analysis

The current layout uses:
- Triangle: `w-72 h-64 flex-shrink-0` (fixed width)
- Sliders: `flex-1` (takes remaining space)

The triangle already uses `hsl(var(--status-purple))` for stroke colors, which is correct.

---

## Proposed Changes

### File: `src/components/LearningStop.tsx`

**1. Equal 50/50 Split**
Change the flex container from variable sizing to equal halves:

```typescript
// Line 68: Update container
<div className="flex flex-col lg:flex-row gap-8 items-center">

// Line 70: Triangle container - change from fixed width to flex-1
<div className="relative flex-1 min-h-[256px] flex items-center justify-center">

// Line 151: Sliders container - keep flex-1 for equal sizing
<div className="flex-1 space-y-6 w-full">
```

**2. Confirm Purple Lines**
The triangle already uses purple (`hsl(var(--status-purple))`). Ensure the main polygon stroke is visible (increase strokeWidth if needed) and remove the redundant semi-transparent edge lines.

---

## Technical Details

| Element | Current | Proposed |
|---------|---------|----------|
| Triangle Container | `w-72 h-64 flex-shrink-0` | `flex-1 min-h-[256px]` |
| Sliders Container | `flex-1 min-w-[220px]` | `flex-1` |
| Triangle Stroke | `strokeWidth="2"` | `strokeWidth="2.5"` (slightly bolder) |
| Edge Lines | 3 separate lines at 0.3 opacity | Remove (redundant with polygon) |

---

## Files to Modify

- `src/components/LearningStop.tsx` - Update flex layout classes and clean up SVG
