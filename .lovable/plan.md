

# Dynamic Pillar-Specific Current Constraints

## Overview
Make the "Current Constraints" section in the Bottleneck & Improvement Zone dynamic based on the current pillar page. Each pillar will have its own relevant constraint prompts instead of the generic ones shown everywhere.

## Current vs New Behavior

| Page | Current Constraints | New Constraints |
|------|---------------------|-----------------|
| **Flow Page** | Generic constraints | Flow-specific: Delivery blockers, Wait time issues, WIP overload |
| **Maturity Page** | Generic constraints | Maturity-specific: Skill gaps, Training bottlenecks, Knowledge silos |
| **Value Page** | Generic constraints | Value-specific: Stakeholder friction, Budget constraints, Value leakage |
| **Main Dashboard** | Generic constraints | Shows all constraint categories (cross-pillar view) |

## Pillar-Specific Constraints

### Flow Pillar
| Constraint | Placeholder |
|------------|-------------|
| Biggest delivery blocker this week | What's causing delays in order-to-delivery flow? |
| Wait time or handoff issue | Where is work sitting idle between steps? |
| WIP overload concern | Which area has too much work in progress? |

### Maturity Pillar
| Constraint | Placeholder |
|------------|-------------|
| Critical skill gap | What skills are we missing that hurt delivery? |
| Training or learning bottleneck | What's preventing team capability growth? |
| Knowledge silo or dependency | Where is knowledge stuck with one person? |

### Value Pillar
| Constraint | Placeholder |
|------------|-------------|
| Stakeholder friction point | Where is communication or alignment breaking down? |
| Budget or cost constraint | What financial pressure is affecting delivery? |
| Value leakage or missed opportunity | Where are we failing to deliver expected value? |

## Technical Changes

### 1. Update BottleneckImprovement Component
**File: `src/components/BottleneckImprovement.tsx`**

- Add optional `pillar` prop: `pillar?: 'flow' | 'maturity' | 'value'`
- Create constraint definitions for each pillar
- Dynamically render constraint fields based on pillar prop
- When no pillar is provided (main dashboard), show a combined view with all categories

### 2. Update PillarPageLayout
**File: `src/components/PillarPageLayout.tsx`**

- Pass `currentPillar` to `BottleneckImprovement`:
  ```
  <BottleneckImprovement pillar={currentPillar} />
  ```

### 3. Keep Index.tsx Unchanged
The main dashboard will continue showing the cross-pillar constraint view (no `pillar` prop passed).

## Files to Modify

| File | Changes |
|------|---------|
| `src/components/BottleneckImprovement.tsx` | Add `pillar` prop, create pillar-specific constraint configs, render dynamically |
| `src/components/PillarPageLayout.tsx` | Pass `currentPillar` to `BottleneckImprovement` |

## Implementation Details

```text
BottleneckImprovement Component Changes:

1. Define constraint configurations per pillar:
   const constraintConfigs = {
     flow: [
       { key: 'deliveryBlocker', label: 'Biggest delivery blocker...', placeholder: '...' },
       { key: 'waitTime', label: 'Wait time or handoff issue...', placeholder: '...' },
       { key: 'wipOverload', label: 'WIP overload concern...', placeholder: '...' }
     ],
     maturity: [...],
     value: [...]
   }

2. Add prop: pillar?: 'flow' | 'maturity' | 'value'

3. Rendering logic:
   - If pillar is set → show only that pillar's constraint fields
   - If pillar is undefined → show grouped constraints from all pillars

4. State management:
   - Update state structure to accommodate pillar-specific keys
   - Each constraint field maintains its own state
```

## Example Results

**On Flow Page:**
- "Biggest delivery blocker this week" with flow-relevant placeholder
- "Wait time or handoff issue" 
- "WIP overload concern"

**On Maturity Page:**
- "Critical skill gap"
- "Training or learning bottleneck"
- "Knowledge silo or dependency"

**On Value Page:**
- "Stakeholder friction point"
- "Budget or cost constraint"
- "Value leakage or missed opportunity"

**On Main Dashboard:**
All nine constraints shown, grouped by pillar with visual separators

