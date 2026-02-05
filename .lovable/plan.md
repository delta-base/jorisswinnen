

# Fix PDF Export - Temporarily Show Hidden Sections

## Problem Identified

The `data-[state=inactive]:hidden` Tailwind class applies `display: none` to inactive tabs. Even with `forceMount`, html2canvas may skip elements with `display: none` because they have zero dimensions in the DOM.

## Solution

Temporarily remove the hidden state from all sections before capturing, then restore it after PDF generation. This is done by:

1. Adding a wrapper div with a special class during export
2. Using CSS to override the hidden state during export

---

## Implementation

### File: `src/components/PerformanceReview/PerformanceReview.tsx`

**Change 1**: Add a state for export mode and apply a wrapper class

```typescript
const [isExporting, setIsExporting] = useState(false);

// Wrapper gets a class during export
<div className={isExporting ? 'pdf-export-mode' : ''}>
  {/* Tabs content */}
</div>
```

**Change 2**: Update the export function to use visibility override

```typescript
const handleExportAllToPdf = async () => {
  setIsExporting(true);
  
  // Wait for React to re-render with all sections visible
  await new Promise(resolve => setTimeout(resolve, 100));
  
  try {
    const sections: HTMLElement[] = [];
    
    if (selfAssessmentRef.current) sections.push(selfAssessmentRef.current);
    if (managerAssessmentRef.current) sections.push(managerAssessmentRef.current);
    if (comparisonRef.current) sections.push(comparisonRef.current);
    if (developmentRef.current) sections.push(developmentRef.current);

    console.log('Sections to export:', sections.length); // Debug log

    if (sections.length === 0) {
      toast.error('No content to export');
      return;
    }

    const filename = `Performance-Review-${reviewData.role || 'PM'}-${new Date().toISOString().split('T')[0]}`;
    await exportMultiSectionPdf(sections, filename, headerRef.current);
    toast.success('All reports downloaded successfully');
  } catch (error) {
    toast.error('Failed to generate PDF');
    console.error('PDF Export Error:', error);
  } finally {
    setIsExporting(false);
  }
};
```

**Change 3**: Add CSS override for export mode in TabsContent styling

Replace the hidden class approach with a more html2canvas-friendly one using `visibility` and `position: absolute`:

```typescript
<TabsContent 
  value="self-assessment" 
  forceMount 
  className={`${isExporting ? '' : 'data-[state=inactive]:hidden'}`}
>
```

Or better: render all sections unconditionally during export by changing the structure.

---

## Alternative (More Reliable) Solution

Instead of relying on `forceMount` with hidden classes, render all sections in a **separate hidden container** specifically for PDF export:

### New Structure:

```typescript
{/* Visible Tabs - normal user interaction */}
<Tabs defaultValue="self-assessment">
  <TabsList>...</TabsList>
  <TabsContent value="self-assessment">
    <SelfAssessmentStage ... />
  </TabsContent>
  {/* ... other tabs */}
</Tabs>

{/* Hidden PDF Export Container - always rendered, hidden from view */}
<div 
  className="fixed -left-[9999px] top-0 w-[210mm] bg-white"
  aria-hidden="true"
>
  <div ref={headerRef}>...</div>
  <div ref={selfAssessmentRef}>
    <SelfAssessmentStage data={reviewData.selfAssessment} onChange={() => {}} />
  </div>
  <div ref={managerAssessmentRef}>
    <ManagerAssessmentStage data={reviewData.managerAssessment} onChange={() => {}} />
  </div>
  <div ref={comparisonRef}>
    <ComparisonStage ... />
  </div>
  <div ref={developmentRef}>
    <DevelopmentActionsStage ... />
  </div>
</div>
```

This approach:
- Keeps the interactive tabs working normally
- Creates a separate off-screen container for PDF capture
- Guarantees all 4 sections are always in the DOM and visible to html2canvas
- Uses `position: fixed` with negative left position to hide from view

---

## Files to Modify

| File | Change |
|------|--------|
| `src/components/PerformanceReview/PerformanceReview.tsx` | Add off-screen PDF container with all 4 sections |

---

## Expected Result

After this fix:
- The "Download All Reports" button will reliably capture all 4 stages
- The PDF will contain:
  1. Header section
  2. Self-Assessment (full table)
  3. Manager Assessment (full table)
  4. Comparison & Gaps (with gap indicators)
  5. Development Actions (with progress bars)
- Each section paginated properly with high clarity (scale: 2)
- No footer included

