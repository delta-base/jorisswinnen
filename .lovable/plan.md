

# Fix Performance Review PDF Export - All 4 Stages

## Problem Identified

The "Download All Reports" button currently only captures **1 stage** (the active tab) instead of all **4 stages**. This is because Radix UI's `TabsContent` component unmounts inactive tabs by default.

**Root Cause**: When `handleExportAllToPdf` runs, only the currently visible tab's content exists in the DOM. The refs for other tabs return `null`, so they're skipped during PDF generation.

---

## Solution

Use the `forceMount` prop on each `TabsContent` to keep all 4 stages rendered in the DOM at all times, but hide inactive ones with CSS. This allows the PDF export to capture all sections.

---

## Implementation

### File: `src/components/PerformanceReview/PerformanceReview.tsx`

**Change 1**: Add `forceMount` to all `TabsContent` components and use conditional visibility

```typescript
// Lines 157-191: Update TabsContent components

<TabsContent value="self-assessment" forceMount className="data-[state=inactive]:hidden">
  <div ref={selfAssessmentRef}>
    <SelfAssessmentStage ... />
  </div>
</TabsContent>

<TabsContent value="manager-assessment" forceMount className="data-[state=inactive]:hidden">
  <div ref={managerAssessmentRef}>
    <ManagerAssessmentStage ... />
  </div>
</TabsContent>

<TabsContent value="comparison" forceMount className="data-[state=inactive]:hidden">
  <div ref={comparisonRef}>
    <ComparisonStage ... />
  </div>
</TabsContent>

<TabsContent value="development" forceMount className="data-[state=inactive]:hidden">
  <div ref={developmentRef}>
    <DevelopmentActionsStage ... />
  </div>
</TabsContent>
```

**How it works**:
- `forceMount` keeps the content in the DOM even when inactive
- `data-[state=inactive]:hidden` uses Tailwind to hide inactive tabs visually
- The refs will now always point to valid DOM elements
- PDF export can capture all 4 sections

---

## Technical Details

| Aspect | Before | After |
|--------|--------|-------|
| DOM presence | Only active tab | All 4 tabs |
| Visible content | Active tab only | Active tab only |
| PDF capture | 1 section | 4 sections |
| Performance | Lighter DOM | Slightly heavier (4x content) |

---

## Files to Modify

| File | Change |
|------|--------|
| `src/components/PerformanceReview/PerformanceReview.tsx` | Add `forceMount` and hidden class to TabsContent |

---

## Expected Result

After this fix:
- Clicking "Download All Reports" will generate a multi-page PDF containing:
  1. Header (Role, Review Period, Projects)
  2. Self-Assessment stage (full table)
  3. Manager Assessment stage (full table)
  4. Comparison & Gaps stage (full table with gap indicators)
  5. Development Actions stage (full table with progress bars)
- Each section will be properly paginated with high clarity
- No footer will be included

