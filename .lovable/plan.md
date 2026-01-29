

# AI Assistant Audience-Based Question Sets

## Overview
Add a dropdown menu to the AI Assistant that allows users to switch between two audience profiles: **Executives** (strategic, outcome-focused) and **Delivery Teams** (practical, action-oriented). Each audience will have 5 themed question sets with 4 questions each.

## Current State
- AI Assistant shows 4 static suggested questions based on the current pillar (flow, maturity, value)
- No audience selection capability
- Questions are hardcoded in `formatDashboardContext.ts`

## New User Experience

```text
+------------------------------------------+
|  AI Assistant                       [x]  |
+------------------------------------------+
| Ask me anything about your KPIs...       |
|                                          |
| [Executives        v]  <- Audience Select|
|                                          |
| Business Value & Outcomes:               |
| +--------------------------------------+ |
| | Are we creating measurable business  | |
| | value from our investments?          | |
| +--------------------------------------+ |
| +--------------------------------------+ |
| | Which KPIs best indicate progress... | |
| +--------------------------------------+ |
| ...                                      |
|                                          |
| Stakeholders & Confidence:               |
| +--------------------------------------+ |
| | Where is stakeholder confidence...   | |
| +--------------------------------------+ |
| ...                                      |
+------------------------------------------+
```

## Question Sets Structure

### Executives (Strategic, Outcome-Focused)

| Set | Theme | Questions |
|-----|-------|-----------|
| 1 | Business Value & Outcomes | 4 questions about value creation, KPI progress, value leakage, outcome risks |
| 2 | Stakeholders & Confidence | 4 questions about confidence, relationships, alignment, trust |
| 3 | Performance & Risk | 4 questions about trends, SLA exposure, hidden risks, decisions |
| 4 | Investment & Prioritization | 4 questions about funding, resources, initiative status, trade-offs |
| 5 | Direction & Accountability | 4 questions about focus, ownership, delayed decisions, interventions |

### Delivery Teams (Practical, Action-Oriented)

| Set | Theme | Questions |
|-----|-------|-----------|
| 1 | Day-to-Day Performance | 4 questions about missing KPIs, delays, rework patterns, quick fixes |
| 2 | Stakeholder Experience | 4 questions about satisfaction, feedback, handoffs, improvements |
| 3 | Process & Flow | 4 questions about bottlenecks, waste, SLA breakdowns, flow improvements |
| 4 | Quality & Reliability | 4 questions about errors, firefighting, predictable issues, prevention |
| 5 | Improvement & Ownership | 4 questions about priorities, ownership, leadership support, measurement |

## Technical Changes

### 1. Create Question Data File
**New file: `src/data/audienceQuestions.ts`**

Create a structured data file containing all questions organized by audience and set:

```text
Structure:
- audienceQuestions object with 'executive' and 'delivery' keys
- Each audience contains an array of 5 sets
- Each set has: title (string) and questions (string[])
```

### 2. Update AIChatDrawer Component
**File: `src/components/AIChatDrawer.tsx`**

Changes:
- Import Select components from `@/components/ui/select`
- Import `audienceQuestions` from `@/data/audienceQuestions`
- Add `audience` state: `useState<'executive' | 'delivery'>('executive')`
- Replace static suggested questions with audience-based question sets
- Add Select dropdown in the empty state UI
- Group questions by set title with visual separators
- Update import for icons (add Users, Briefcase)

### 3. Remove Old Function (Optional)
**File: `src/lib/formatDashboardContext.ts`**

The `getSuggestedQuestions()` function can be removed or kept as fallback since it will no longer be used by the chat drawer.

## UI Layout Changes

### Header Section
No changes - keeps current sparkle icon and title

### Empty State (No Messages)
```text
Before:
- Static intro text
- "Suggested Questions" label
- 4 wrapped question buttons

After:
- Static intro text
- Audience selector dropdown (Executive / Delivery Teams)
- Question sets rendered in groups:
  - Set title (e.g., "Business Value & Outcomes")
  - 4 question buttons per set
  - Visual separator between sets
```

### Styling Details
- Dropdown uses existing Select component (proper z-index, solid background)
- Question buttons remain as current (bg-muted, hover states)
- Set titles styled as small uppercase labels
- Sets separated by subtle dividers or spacing (space-y-6)

## Files to Modify

| File | Action | Changes |
|------|--------|---------|
| `src/data/audienceQuestions.ts` | CREATE | New file with all 40 questions organized by audience/set |
| `src/components/AIChatDrawer.tsx` | MODIFY | Add audience state, Select dropdown, grouped question rendering |

## Full Question Content

### Executives - Questions

**Set 1: Business Value & Outcomes**
1. Are we creating measurable business value from our investments?
2. Which KPIs best indicate progress toward strategic goals?
3. Where is value leakage occurring across the portfolio?
4. What outcomes are at risk if trends continue unchanged?

**Set 2: Stakeholders & Confidence**
1. Where is stakeholder confidence eroding, and why?
2. Which relationships represent the highest strategic risk?
3. How well does delivery align with executive expectations?
4. What would materially improve stakeholder trust this quarter?

**Set 3: Performance & Risk**
1. Which performance trends pose the greatest business risk?
2. Where are we exposed due to persistent SLA or quality issues?
3. What risks are not visible in headline KPIs?
4. What decisions are required now to prevent future impact?

**Set 4: Investment & Prioritization**
1. Are we funding the right initiatives at the right level?
2. Where should we reallocate resources to maximize returns?
3. Which initiatives should be accelerated, paused, or stopped?
4. What trade-offs must we make to improve overall performance?

**Set 5: Direction & Accountability**
1. What should leadership focus on in the next 90 days?
2. Where do we need clearer ownership or accountability?
3. What decisions are we delaying that are hurting performance?
4. How will we know if interventions are working?

### Delivery Teams - Questions

**Set 1: Day-to-Day Performance**
1. Which KPIs are we consistently missing, and why?
2. Where is work taking longer than expected?
3. What patterns do we see in rework or defects?
4. Which issues are within our control to fix quickly?

**Set 2: Stakeholder Experience**
1. Where are stakeholders most dissatisfied with delivery?
2. What feedback do we keep hearing but haven't addressed?
3. Which handoffs cause the most friction?
4. What would most improve the stakeholder experience right now?

**Set 3: Process & Flow**
1. Where are bottlenecks slowing progress?
2. Which steps add little value but consume time?
3. Where do SLAs break down in practice?
4. What small changes could improve flow immediately?

**Set 4: Quality & Reliability**
1. Where are errors, defects, or delays recurring?
2. What's driving last-minute firefighting?
3. Which quality issues are predictable but unmanaged?
4. How can we prevent the same problems from repeating?

**Set 5: Improvement & Ownership**
1. What's the single biggest improvement we could make this sprint/month?
2. Where do we need clearer ownership or decisions?
3. What support or decisions do we need from leadership?
4. How will we measure whether changes actually worked?

