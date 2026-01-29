

# Move System Health Banner to Header

## Overview
Move the System Health summary (circular gauge + pillar scores) from its current position below the header into the sticky top navigation bar, aligned to the right side. This creates a more compact layout where executives can always see the health status while navigating.

## Current Layout

```text
┌─────────────────────────────────────────────────────────────┐
│ [Logo] LivePulse                    Last updated: Jan 29   │  <- Header
└─────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────┐
│ [Gauge 67%]  System Health    ⚡Flow 72%  🧠Maturity 58%   │  <- Separate HealthSummary
└─────────────────────────────────────────────────────────────┘
```

## New Layout

```text
┌─────────────────────────────────────────────────────────────────────────────┐
│ [Logo] LivePulse                      [Gauge] 67%  ⚡72%  🧠58%  💎70%    │
│ Delivery Health Cockpit                System Health  Flow  Maturity Value │
└─────────────────────────────────────────────────────────────────────────────┘
```

## Technical Changes

### 1. Update Header Component
**File: `src/components/Header.tsx`**

- Accept `columns` prop (DashboardColumn[]) to calculate health scores
- Add the health gauge and pillar scores to the right side of the header
- Use a compact layout with smaller gauge (60px instead of 80px)
- Move the "Last updated" timestamp to a less prominent position or remove it
- Make the health display responsive (hide pillar breakdown on mobile, show on lg+)

### 2. Update Index Page
**File: `src/pages/Index.tsx`**

- Pass `columns` prop to Header component
- Remove the standalone `<HealthSummary columns={columns} />` from the main content

### 3. Update PillarPageLayout
**File: `src/components/PillarPageLayout.tsx`**

- Pass `dashboardData` to Header component
- Remove the standalone `<HealthSummary columns={dashboardData} />` from main content

## Detailed Implementation

### Header Props Change
```text
Before: { lastUpdated: string }
After:  { lastUpdated: string; columns: DashboardColumn[] }
```

### Header Layout Structure
```text
<header>
  <container>
    <flex justify-between>
      <!-- Left: Logo -->
      <div>
        [Activity Icon] LivePulse
        Delivery System Health Cockpit
      </div>
      
      <!-- Right: Health Summary (compact) -->
      <div flex items-center gap-6>
        <!-- Overall Gauge (smaller) -->
        <div flex items-center gap-2>
          <svg 60x60 gauge />
          <div>
            <span>System Health</span>
            <span>Last updated: ...</span>
          </div>
        </div>
        
        <!-- Pillar Scores (hidden on mobile) -->
        <div hidden lg:flex gap-4>
          <div>⚡ Flow 72%</div>
          <div>🧠 Maturity 58%</div>
          <div>💎 Value 70%</div>
        </div>
      </div>
    </flex>
  </container>
</header>
```

### Compact Gauge Sizing
- Reduce gauge from 80px to 60px diameter
- Reduce stroke width from 6 to 5
- Smaller font for percentage (text-lg instead of text-xl)

## Responsive Behavior

| Viewport | Display |
|----------|---------|
| Mobile (< lg) | Logo + Overall gauge only |
| Desktop (lg+) | Logo + Gauge + All 3 pillar scores |

## Files to Modify

| File | Changes |
|------|---------|
| `src/components/Header.tsx` | Add columns prop, integrate compact health display |
| `src/pages/Index.tsx` | Pass columns to Header, remove HealthSummary |
| `src/components/PillarPageLayout.tsx` | Pass columns to Header, remove HealthSummary |

