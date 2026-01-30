
# Add Target Condition and Task Impact Matrix to Bottleneck Zone

## Overview
Enhance the BOTTLENECK & IMPROVEMENT ZONE component with two new sections:
1. **Target Condition** - An input field between Current Constraints and Improvement Experiments
2. **Task Impact Matrix** - A prioritization tool scoring tasks on Value, Urgency, and Effort

## Current Structure
```text
Current Constraints (existing)
         |
         v
Improvement Experiments (existing)
```

## New Structure
```text
Current Constraints (existing)
         |
         v
Target Condition (NEW)
         |
         v
Task Impact Matrix (NEW)
         |
         v
Improvement Experiments (existing)
```

---

## Changes Required

### File: `src/components/BottleneckImprovement.tsx`

#### 1. Add Target Condition State
Add state variable to track the target condition input:
```typescript
const [targetCondition, setTargetCondition] = useState<string>('');
```

#### 2. Add Task Impact Matrix State
Add interface and state for impact matrix tasks:
```typescript
interface ImpactTask {
  id: string;
  task: string;
  value: number;    // 1-5 scale
  urgency: number;  // 1-5 scale
  effort: number;   // 1-5 scale
  score: number;    // calculated: (value + urgency) - effort
}
```

Initial state with 3 empty rows for task entry.

#### 3. Add Target Condition Section (after Current Constraints, before Kaizen)
Insert between line 141 and 143:
```jsx
{/* Target Condition Section */}
<div className="space-y-4">
  <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
    🎯 Target Condition
  </h3>
  <Textarea
    placeholder="What does 'better' look like? Describe the desired future state..."
    value={targetCondition}
    onChange={(e) => setTargetCondition(e.target.value)}
    className="min-h-[80px] bg-background"
  />
</div>
```

#### 4. Add Task Impact Matrix Section (after Target Condition)
Create a scoring table with:
- **Columns**: Task | Value (1-5) | Urgency (1-5) | Effort (1-5) | Priority Score
- **Scoring Logic**: Priority Score = (Value + Urgency) - Effort
- **Visual Indicators**: Color-coded scores (green for high priority, yellow for medium, red for low)

```jsx
{/* Task Impact Matrix Section */}
<div className="space-y-4">
  <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
    📊 Task Impact Matrix
    <span className="text-xs font-normal text-muted-foreground">
      Score = (Value + Urgency) - Effort
    </span>
  </h3>
  <div className="rounded-md border bg-background overflow-hidden">
    <Table>
      <TableHeader>
        <TableRow className="bg-muted/50">
          <TableHead className="w-[40%]">Task</TableHead>
          <TableHead className="w-[15%] text-center">Value (1-5)</TableHead>
          <TableHead className="w-[15%] text-center">Urgency (1-5)</TableHead>
          <TableHead className="w-[15%] text-center">Effort (1-5)</TableHead>
          <TableHead className="w-[15%] text-center">Priority</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {/* Task rows with slider/input for each score */}
      </TableBody>
    </Table>
  </div>
  <p className="text-xs text-muted-foreground">
    Decision criteria: High Value + High Urgency + Low Effort = Do First
  </p>
</div>
```

#### 5. Scoring Input Implementation
Use number inputs (1-5) with visual feedback:
- Each score input accepts values 1-5
- Priority score auto-calculates: `(value + urgency) - effort`
- Priority badge color:
  - **Green** (score >= 5): Do First
  - **Yellow** (score 2-4): Plan
  - **Red** (score < 2): Deprioritize

---

## Visual Design

### Target Condition
- Header with 🎯 emoji
- Large textarea for describing desired future state
- Teal accent consistent with card theme

### Task Impact Matrix
| Task | Value | Urgency | Effort | Priority |
|------|-------|---------|--------|----------|
| Input | 1-5 selector | 1-5 selector | 1-5 selector | Auto-calc badge |

### Priority Badge Colors
- **Green badge**: Score 5+ (high priority)
- **Yellow badge**: Score 2-4 (medium)
- **Red badge**: Score < 2 (low priority)

---

## Technical Details

### New Imports Required
- Slider component (already available in `@/components/ui/slider`)

### State Management
- `targetCondition: string` - Single text field
- `impactTasks: ImpactTask[]` - Array of task objects with scores

### Helper Function
```typescript
const getPriorityColor = (score: number) => {
  if (score >= 5) return 'bg-green-500/20 text-green-700';
  if (score >= 2) return 'bg-yellow-500/20 text-yellow-700';
  return 'bg-red-500/20 text-red-700';
};
```

---

## Files to Modify
- `src/components/BottleneckImprovement.tsx` - Add both new sections
