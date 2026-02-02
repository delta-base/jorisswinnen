
# Merge Health Score Explanation with Numeric Data Analysis

## Overview
Enhance the AI's response to health score explanation prompts by providing richer context in the system prompt that guides the AI to:
1. Explain the calculation methodology (% of KPIs at "good" status)
2. Cite specific numeric values from the dashboard
3. Apply theoretical frameworks (TOC, Lean, Queuing Theory)
4. Provide systemic analysis of what's driving the score
5. Deliver actionable recommendations

## Current State

The AI receives:
- Dashboard KPI data with values, targets, and statuses
- A generic system prompt about being a "PMO advisor"

But it lacks:
- Specific instructions on HOW to structure health score explanations
- The actual calculation formula
- Guidance to apply theoretical frameworks
- Template for the rich narrative format the user demonstrated

---

## Changes Required

### 1. Update Edge Function System Prompt

**File**: `supabase/functions/ai-chat/index.ts`

Add a dedicated section for health score explanation queries with structured guidance:

```typescript
const HEALTH_SCORE_EXPLANATION_PROMPT = `
## Health Score Calculation Methodology

The health score for each pillar is calculated as:
**Health Score % = (Number of KPIs with "good" status / Total KPIs) × 100**

When explaining a health score, you MUST:

### 1. State the Formula with Numbers
"The [X]% [PILLAR] health score reflects that [N] of [Total] KPIs are meeting targets."

### 2. Analyze the Systemic Imbalances (cite 2-3 primary drivers)
For each driver, include:
- **The specific KPI and its value** (e.g., "WIP per Coordinator is 11 vs. target of 8")
- **The variance** (e.g., "37% above the safety limit")
- **The theoretical framework** explaining WHY this matters (TOC, Lean, Queuing Theory)
- **The downstream impact** on other metrics

### 3. Connect the Dots
Explain how the "warning" and "critical" KPIs interact as a system, not isolated issues.

### 4. Provide Immediate Recommendations (2-3 specific actions)
Each recommendation should:
- Reference a specific metric to improve
- Include a concrete target or action
- Explain the expected impact

### Example Response Structure:

"To arrive at the [X]% [PILLAR] health score, we look beyond the raw number of 'green' indicators and evaluate [the system characteristic]. While [positive aspect], the underlying mechanics show [systemic strain].

The [X]% rating is driven by [N] primary systemic imbalances:

1. **[Category Name] (The [Metaphor])**: The most critical factor is [KPI] ([actual] vs. target of [target]). Under [Theory], this is a [interpretation]. [Downstream impact explanation].

2. **[Category Name]**: Your [KPI] ([actual]) and [KPI] ([actual]) are both [assessment]. This creates a [Theory] trap: [explanation].

3. **[Category Name]**: Despite [positive aspect], [KPI] ([actual]) and [KPI] ([actual]) are failing targets. This suggests [root cause analysis].

**Immediate Recommendations:**
- [Action 1]: [Specific intervention with target numbers]
- [Action 2]: [Quality/focus improvement with expected outcome]
- [Action 3]: [Resource/process change with metric to track]"
`;
```

### 2. Detect Health Score Questions

Add logic to detect when the user is asking about health score calculation:

```typescript
// Check if this is a health score explanation query
const isHealthScoreQuery = messages.some(m => 
  m.role === 'user' && 
  m.content.toLowerCase().includes('health score') &&
  (m.content.toLowerCase().includes('calculate') || 
   m.content.toLowerCase().includes('arrive') ||
   m.content.toLowerCase().includes('how is'))
);
```

### 3. Inject Health Score Context

When a health score query is detected, augment the system prompt with:
- The HEALTH_SCORE_EXPLANATION_PROMPT template
- Pillar-specific calculation showing good/total counts
- Emphasis on citing specific values

### 4. Update formatDashboardContext

**File**: `src/lib/formatDashboardContext.ts`

Add health score calculation summary to the context:

```typescript
// Add health score breakdown per pillar
columns.forEach((column) => {
  const allKpis = column.sections.flatMap((s) => s.kpis);
  const goodCount = allKpis.filter((k) => k.status === 'good').length;
  const warningCount = allKpis.filter((k) => k.status === 'warning').length;
  const criticalCount = allKpis.filter((k) => k.status === 'critical').length;
  const healthScore = Math.round((goodCount / allKpis.length) * 100);
  
  lines.push(`### ${column.title} Health Score: ${healthScore}%`);
  lines.push(`- Good: ${goodCount}/${allKpis.length} KPIs`);
  lines.push(`- Warning: ${warningCount} KPIs`);
  lines.push(`- Critical: ${criticalCount} KPIs\n`);
});
```

---

## Technical Implementation

### Files to Modify

1. **`supabase/functions/ai-chat/index.ts`**
   - Add `HEALTH_SCORE_EXPLANATION_PROMPT` constant
   - Add health score query detection logic
   - Conditionally include the template in system prompt

2. **`src/lib/formatDashboardContext.ts`**
   - Add health score calculation breakdown per pillar
   - Include good/warning/critical counts
   - Highlight critical KPIs with full details

---

## Expected Behavior

When user clicks "Explain my health score" or asks "How is my FLOW health score calculated?":

**Before (generic response)**:
"The FLOW health score is based on how many KPIs are meeting their targets..."

**After (rich narrative response)**:
"To arrive at the **38% FLOW health score**, we look beyond the raw number of 'green' indicators and evaluate the stability and burden of the delivery system. While your speed metrics (Lead Time: 12 days, Cycle Time: 5.2 days) are healthy, the underlying mechanics show significant strain.

The **38% rating** (5 of 13 KPIs at 'good' status) is driven by three primary systemic imbalances:

1. **Individual Congestion (The Bottleneck)**: The most critical factor is **WIP per Coordinator at 11** (target ≤8). Under Theory of Constraints, this is a 'red line' indicator—cognitive load is **37% above the safety limit**, explaining the warning-level Escalation Frequency (5/wk vs. target ≤3) and Rework (14%).

2. **Systemic Overload**: Your **Demand vs. Capacity ratio (1.15)** and **total WIP (28)** are both exceeding limits. This creates a Queuing Theory trap—you're pushing more into the pipe than it can handle, evidenced by the **22% Carryover rate**.

3. **Outcome Decay**: Despite fast cycle times, **On-time Delivery (78%)** and **Throughput (7 projects)** are failing targets. This suggests 'speed' comes from cherry-picking easier tasks while complex commitments stall.

**Immediate Recommendations:**
- **Stop Starting, Start Finishing**: Cap total WIP at 25; do not intake new projects until WIP per Coordinator drops to ≤8
- **Address Quality Gap**: With Rework at 14%, focus on 'First-Time Right' to stabilize the 78% OTD rate
- **Reduce Multitasking**: Utilization is healthy at 82%, but the issue is context-switching—reduce project-to-coordinator ratio"
