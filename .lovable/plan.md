
# Dynamic Weekly Highlights per Pillar

## Overview
Make the "Top Project of the Week" and "Watch Out of the Week" highlights dynamic based on the current page. When viewing a specific pillar page (Flow, Maturity, or Value), the highlights will only show KPIs relevant to that pillar.

## Current vs New Behavior

| Page | Current | New |
|------|---------|-----|
| Flow Page | Shows best/worst from ALL pillars | Shows best/worst from **Flow KPIs only** |
| Maturity Page | Shows best/worst from ALL pillars | Shows best/worst from **Maturity KPIs only** |
| Value Page | Shows best/worst from ALL pillars | Shows best/worst from **Value KPIs only** |
| Main Dashboard | Shows best/worst from ALL pillars | No change (keeps showing all) |

## Technical Changes

### 1. Update WeeklyHighlights Component
**File: `src/components/WeeklyHighlights.tsx`**

Add an optional `pillar` prop to filter highlights:
- When `pillar` is provided → filter columns to only include that pillar's data
- When `pillar` is undefined → show highlights from all columns (current behavior for main dashboard)

### 2. Update PillarPageLayout
**File: `src/components/PillarPageLayout.tsx`**

Pass the current pillar to the `WeeklyHighlights` component:
- Already has `currentPillar` detection from route
- Simply pass it: `<WeeklyHighlights columns={dashboardData} pillar={currentPillar} />`

### 3. Keep Index.tsx Unchanged
The main dashboard will continue showing highlights across all pillars (no `pillar` prop passed).

## Files to Modify

| File | Changes |
|------|---------|
| `src/components/WeeklyHighlights.tsx` | Add optional `pillar` prop, filter columns before computing highlights |
| `src/components/PillarPageLayout.tsx` | Pass `currentPillar` to `WeeklyHighlights` |

## Implementation Details

```text
WeeklyHighlights Component Changes:
1. Add prop: pillar?: 'flow' | 'maturity' | 'value'
2. Filter logic:
   - If pillar is set → filter columns to only include matching pillar
   - If pillar is undefined → use all columns
3. Pass filtered columns to getTopHighlight() and getWatchOutHighlight()
```

## Example Results

**On Flow Page:**
- Top: "Lead Time (order → delivery)" - 12 days achieved (target ↓) — Improving
- Watch Out: "WIP per coordinator" - Currently 11 (target ≤8) — Critical attention needed

**On Maturity Page:**
- Top: "Skill matrix growth rate" - +4% achieved (target ↑) — Improving
- Watch Out: "% team at target proficiency" - Currently 68% (target 75%) — Needs monitoring

**On Value Page:**
- Top: "Cost per project" - $24K achieved (target ↓) — Improving
- Watch Out: "Stakeholder satisfaction" - Currently 3.8 (target ≥4.0) — Needs monitoring
