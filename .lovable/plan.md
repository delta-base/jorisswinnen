

# Add Whitespace Between KPI Section Titles

## Overview
Add additional vertical spacing between the two KPI sections in each pillar card (e.g., between "Speed & Predictability" and "Stability & Load" on the Flow page) to improve visual separation and readability.

## Current Layout
Each pillar has two sections:
- **Flow**: "Speed & Predictability" → "Stability & Load"
- **Maturity**: "Skills & Coverage" → "Team Health & Learning"  
- **Value**: "Customer & Stakeholder" → "Financial & Strategic"

Currently, the sections use `space-y-4` (16px) for spacing, which creates tight visual grouping.

## Proposed Change
Add extra top margin to all sections except the first one, creating more visual breathing room between section groups.

## Technical Changes

### File: `src/components/DashboardColumnCard.tsx`

**Current code (line 109-110):**
```tsx
{column.sections.map((section) => (
  <div key={section.title}>
```

**Updated code:**
```tsx
{column.sections.map((section, index) => (
  <div key={section.title} className={cn(index > 0 && (fullWidth ? "mt-8" : "mt-6"))}>
```

This adds:
- `mt-6` (24px) extra margin above the second section in normal card view
- `mt-8` (32px) extra margin above the second section in fullWidth pillar pages

Combined with the existing `space-y-4` or `space-y-6`, this creates clear visual separation between KPI groups.

## Visual Result

```text
Before:                          After:
┌─────────────────────┐         ┌─────────────────────┐
│ Speed & Predictability │      │ Speed & Predictability │
│ ├─ Lead Time        │         │ ├─ Lead Time        │
│ ├─ On-time delivery │         │ ├─ On-time delivery │
│ └─ Forecast accuracy│         │ └─ Forecast accuracy│
│                     │         │                     │
│ Stability & Load    │    →    │                     │  ← Extra space
│ ├─ WIP per coord    │         │ Stability & Load    │
│ ├─ Carryover rate   │         │ ├─ WIP per coord    │
│ └─ Blocked work time│         │ ├─ Carryover rate   │
└─────────────────────┘         │ └─ Blocked work time│
                                └─────────────────────┘
```

## Files to Modify

| File | Change |
|------|--------|
| `src/components/DashboardColumnCard.tsx` | Add conditional margin-top to non-first sections |

