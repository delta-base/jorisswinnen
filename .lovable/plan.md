
# Header & Project Page Enhancements with Learning Stop

## Overview
Four main changes requested:
1. **Header Scores Styling**: Remove icons, use colored fonts only 

2. **Project Score Color**: Display PROJECT score with Amber color; set System Health Score = 65%
3. **Path to Green Layout**: Convert to independent floating div (same style as Executive Summary)
4. **Learning Stop Component**: Add triangular slider visualization with 3 axes and draggable yellow stickies

---

## Part 1: Header Score Display Changes

### Current State
- Shows emoji icons (`📋`, `🟢`, etc.) before each pillar title
- Uses dynamic color based on score percentage (green/amber/red)

### Proposed Changes
- **Remove**: Emoji icons from score display
- **Add**: Permanent pillar-specific font colors (matching navigation)
- **PROJECT**: Orange (`text-status-amber` or new `text-status-orange`)
- **FLOW**: Green (`text-status-green`)
- **MATURITY**: Teal (`text-status-teal`)
- **VALUE**: Gold (`text-status-gold`)
- **Set System Health = 65%** (hardcoded or calculated to show amber)

### File: `src/components/Header.tsx`

```typescript
// Pillar-specific permanent colors
const pillarColors: Record<string, string> = {
  project: 'text-status-amber',  // Orange for PROJECT
  flow: 'text-status-green',
  maturity: 'text-status-teal',
  value: 'text-status-gold',
};

// In render - remove emoji span, apply pillar color
{scores.map((score) => (
  <div key={score.id} className="text-center">
    <span className={cn('text-xs font-bold uppercase', pillarColors[score.id])}>
      {score.title}
    </span>
    <span className={cn('text-lg font-bold font-mono', pillarColors[score.id])}>
      {score.percentage}%
    </span>
  </div>
))}
```

---

## Part 2: Path to Green as Independent Card

### Current State
- Path to Green is nested inside the "Health Indicators" card
- Has a `border-t` separator inside the parent card

### Proposed Changes
- Extract Path to Green into its own independent floating `<div>` 
- Match the same styling as Executive Summary (white background, border, rounded-lg)
- Position as a separate section in the grid

### File: `src/components/ProjectStatusCard.tsx`

```typescript
// Move Path to Green outside of Health Indicators card
<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
  {/* Project Metadata */}
  <div className="space-y-3">...</div>

  {/* Health Indicators ONLY */}
  <div className="space-y-3">
    <h3>Health Indicators</h3>
    <div className="bg-background rounded-lg border p-4">
      {/* RAG circles only */}
    </div>
  </div>
</div>

{/* Path to Green - Independent Card */}
<div className="space-y-2">
  <h3 className="text-sm font-semibold text-foreground">🎯 Path to Green</h3>
  <div className="bg-background rounded-lg border p-4">
    <p className="text-sm text-foreground whitespace-pre-line leading-relaxed">
      {data.pathToGreen}
    </p>
  </div>
</div>
```

---

## Part 3: Learning Stop Component

### Based on PowerPoint Design

A triangular visualization with:
- **3 axes** forming a triangle:
  - Top: "Product Result" (0 ⇒ 5)
  - Bottom-left: "Procedure Methodology" (0 ⇒ 5)
  - Bottom-right: "Process Teamwork" (0 ⇒ 5)
- **3 yellow sticky notes** that can be positioned along each axis
- STOP sign icon in corner

### New Files to Create

#### `src/components/LearningStop.tsx`
Main component with:
- SVG triangle outline
- 3 slider tracks along each edge
- 3 draggable yellow sticky elements
- Labels for each axis

#### `src/types/projectStatus.ts` (Update)
Add Learning Stop data structure:
```typescript
export interface LearningStopData {
  productResult: number;      // 0-5
  procedureMethodology: number; // 0-5
  processTeamwork: number;    // 0-5
}

export interface ProjectStatus {
  // ... existing fields
  learningStop: LearningStopData;
}
```

#### `src/data/projectStatusData.ts` (Update)
Add mock Learning Stop values:
```typescript
learningStop: {
  productResult: 4,
  procedureMethodology: 3,
  processTeamwork: 3.5,
}
```

### Visual Design

```text
                    Product
                    Result
                   (0 ⇒ 5)
                      ▲
                     /🟨\
                    /    \
                   /      \
                  /        \
                 /          \
                /     🟨     \
               /              \
              ▼───────🟨───────▼
    Procedure                Process
    Methodology              Teamwork
    (0 ⇒ 5)                  (0 ⇒ 5)
```

### Component Structure

```typescript
// LearningStop.tsx
interface LearningStopProps {
  data: LearningStopData;
  onChange?: (data: LearningStopData) => void;
}

export const LearningStop = ({ data, onChange }: LearningStopProps) => {
  const [values, setValues] = useState(data);

  return (
    <Card className="border-status-purple/30 bg-status-purple/5">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          🛑 LEARNING STOP
          <span className="text-sm font-normal text-muted-foreground">
            Team Reflection Scoring
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col lg:flex-row gap-6 items-center">
          {/* Triangle Visualization (SVG) */}
          <div className="relative w-64 h-56">
            <svg viewBox="0 0 200 173" className="w-full h-full">
              {/* Triangle outline */}
              <polygon 
                points="100,10 10,163 190,163" 
                fill="none" 
                stroke="hsl(270, 50%, 45%)" 
                strokeWidth="2"
              />
              {/* Yellow sticky markers positioned based on values */}
              {/* ... */}
            </svg>
            {/* Axis labels */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 text-center">
              <span className="font-bold text-blue-700">Product</span>
              <span className="text-sm block text-blue-600">Result</span>
            </div>
            {/* ... other labels */}
          </div>

          {/* Sliders Column */}
          <div className="flex-1 space-y-6 min-w-[200px]">
            {/* Product Result Slider */}
            <div className="space-y-2">
              <label className="text-sm font-semibold flex justify-between">
                <span>Product Result</span>
                <span className="text-status-purple">{values.productResult}/5</span>
              </label>
              <Slider
                value={[values.productResult]}
                max={5}
                step={0.5}
                onValueChange={([v]) => updateValue('productResult', v)}
              />
            </div>
            
            {/* Procedure Methodology Slider */}
            <div className="space-y-2">...</div>
            
            {/* Process Teamwork Slider */}
            <div className="space-y-2">...</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
```

### Sticky Note Positioning Logic

The yellow stickies will be positioned along each triangle edge based on slider values:
- Value 0 = at vertex
- Value 5 = at midpoint of opposite edge
- Linear interpolation between

---

## Files Summary

### New Files (1)
- `src/components/LearningStop.tsx` - Triangle visualization with sliders

### Modified Files (4)
- `src/components/Header.tsx` - Remove emoji icons, add pillar colors
- `src/components/ProjectStatusCard.tsx` - Extract Path to Green to independent card
- `src/types/projectStatus.ts` - Add LearningStopData interface
- `src/data/projectStatusData.ts` - Add mock learningStop data
- `src/pages/ProjectPage.tsx` - Import and render LearningStop component

---

## Implementation Order

1. Update types and mock data for Learning Stop
2. Modify Header to remove icons and add pillar-specific colors
3. Restructure ProjectStatusCard to extract Path to Green
4. Create LearningStop component with triangle SVG and sliders
5. Integrate LearningStop into ProjectPage below ProjectStatusCard
6. Test slider interactions and sticky positioning
