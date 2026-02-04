

# MATURITY Pillar Enhancement: Submenu Navigation + PM Skill Assessment

## Overview
This plan implements four key changes:

1. **System Health = 58%** (update header)
2. **Overall Program Status = amber** (update program status data)
3. **MATURITY submenu with two tabs**: Capability Strength (existing) + Competency Mapping (new PM Skill Assessment)
4. **Download Report button** to export PM Skill Assessment to PDF

---

## Part 1: Quick Data Updates

### 1.1 System Health = 58%

**File: `src/components/Header.tsx`** (Line 56)

Change fixed health score:
```typescript
// Line 56: Change from 65 to 58
const overallScore = 58;
```

### 1.2 Overall Program Status = amber

**File: `src/data/programStatusData.ts`** (Line 6)

```typescript
// Line 6: Change from 'green' to 'amber'
overallStatus: 'amber',
```

---

## Part 2: MATURITY Submenu Architecture

### Visual Concept

```text
MATURITY Page Header:
┌─────────────────────────────────────────────────────────────────┐
│ [Capability Strength]  [Competency Mapping]  ← Tab Navigation   │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   Tab Content (existing KPIs or new PM Skill Assessment)        │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### 2.1 Update MaturityPage with Tabs

**File: `src/pages/MaturityPage.tsx`**

Transform to use Tabs component with two views:
- **Capability Strength** - Existing DashboardColumnCard content
- **Competency Mapping** - New PM Skill Assessment component

```typescript
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const MaturityPage = () => {
  return (
    <PillarPageLayout>
      <div className="max-w-4xl mx-auto">
        <Tabs defaultValue="capability" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="capability">Capability Strength</TabsTrigger>
            <TabsTrigger value="competency">Competency Mapping</TabsTrigger>
          </TabsList>
          
          <TabsContent value="capability">
            <DashboardColumnCard ... />
          </TabsContent>
          
          <TabsContent value="competency">
            <PMSkillAssessment />
          </TabsContent>
        </Tabs>
      </div>
    </PillarPageLayout>
  );
};
```

---

## Part 3: PM Skill Assessment Component

Based on the uploaded reference images, this is a multi-step assessment tool with:
- 9 knowledge areas from the Excel data
- 5-level maturity scale (1-Unaware to 5-Expert)
- Step-by-step flow with progress bar
- Radar chart visualization for results
- Download Report functionality

### 3.1 Create Assessment Data Types

**New file: `src/types/skillAssessment.ts`**

```typescript
export type MaturityLevel = 1 | 2 | 3 | 4 | 5;

export interface KnowledgeArea {
  id: string;
  name: string;
  description: string;
  icon: string;  // emoji for visual reference
}

export interface MaturityLevelOption {
  level: MaturityLevel;
  label: string;
  description: string;
}

export interface AssessmentResult {
  areaId: string;
  level: MaturityLevel;
}
```

### 3.2 Create Assessment Data

**New file: `src/data/skillAssessmentData.ts`**

Based on the Excel data and reference images:

```typescript
export const knowledgeAreas: KnowledgeArea[] = [
  { id: 'integration', name: 'Integration Management', description: 'Coordinating all aspects of the project...', icon: '🔗' },
  { id: 'scope', name: 'Scope Management', description: 'Defining and controlling what is and is not included...', icon: '🎯' },
  { id: 'time', name: 'Time Management', description: 'Planning and controlling the project schedule', icon: '⏱️' },
  { id: 'cost', name: 'Cost Management', description: 'Planning, estimating, budgeting, and controlling costs', icon: '💰' },
  { id: 'quality', name: 'Quality Management', description: 'Ensuring the project meets quality requirements...', icon: '✨' },
  { id: 'hr', name: 'Human Resource Management', description: 'Organizing, managing, and leading the project team', icon: '👥' },
  { id: 'communications', name: 'Communications Management', description: 'Planning, managing, and controlling communications', icon: '💬' },
  { id: 'risk', name: 'Risk Management', description: 'Identifying, analyzing, and responding to risks', icon: '⚠️' },
  { id: 'procurement', name: 'Procurement Management', description: 'Acquiring goods and services from outside', icon: '📦' },
];

export const maturityLevels: MaturityLevelOption[] = [
  { level: 1, label: 'Unaware', description: 'Lack of awareness of this knowledge area' },
  { level: 2, label: 'Emerging', description: 'Aware but partial and unconfident implementation' },
  { level: 3, label: 'Developing', description: 'Aware of PM and Org. processes but unconfident implementation' },
  { level: 4, label: 'Proficient', description: 'Knowledge of PM and Org. processes and confident implementation' },
  { level: 5, label: 'Expert', description: 'Knowledge of PM and Org. processes and proactive implementation' },
];

// Organizational averages from Excel for radar chart comparison
export const organizationalAverages = {
  integration: 3.4,
  scope: 3.43,
  time: 3.57,
  cost: null, // NA in data
  quality: 2.97,
  hr: 2.8,
  communications: 3.27,
  risk: 2.4,
  procurement: null, // NA in data
};
```

### 3.3 Create PM Skill Assessment Component

**New file: `src/components/PMSkillAssessment.tsx`**

Multi-phase component:
- **Intro Screen**: Overview of assessment (9 areas, 5 levels, ~5 minutes)
- **Assessment Flow**: Step through each knowledge area with 5-option selection
- **Results Screen**: Radar chart + strengths/focus areas + Download button

Key features:
- Progress bar showing current step (X/9)
- Previous/Next navigation
- Radio-button selection for maturity levels (matching the reference design)
- Color-coded level badges (1=red, 2=orange, 3=yellow, 4=green, 5=teal)
- Selected state shows light blue background with checkmark

```text
Layout for each assessment step:

┌──────────────────────────────────────────────────────────────────┐
│ PM Skill Assessment                                    3/9       │
│ Evaluate your project management competencies                    │
│ ▓▓▓▓▓▓▓▓░░░░░░░░░░░░░░░ (progress bar)                          │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ⏱️ Time Management                                             │
│  Planning and controlling the project schedule                  │
│                                                                  │
│  RATE YOUR CURRENT PROFICIENCY                                  │
│                                                                  │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │ 1  Unaware                                                │  │
│  │    Lack of awareness of this knowledge area               │  │
│  └───────────────────────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │ 2  Emerging                                               │  │
│  │    Aware but partial and unconfident implementation       │  │
│  └───────────────────────────────────────────────────────────┘  │
│  ... (3, 4, 5)                                                  │
│                                                                  │
│  ‹ Previous                                   [Next ›]          │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

### 3.4 Create Competency Radar Chart Component

**New file: `src/components/CompetencyRadarChart.tsx`**

Uses Recharts RadarChart to visualize:
- User's assessment results (filled area)
- Optional: Organizational average overlay for comparison

```typescript
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from 'recharts';
```

### 3.5 Results Screen Layout

```text
Results Screen:

┌──────────────────────────────────────────────────────────────────┐
│  Your Competency Profile                                         │
├────────────────────────────┬─────────────────────────────────────┤
│                            │  Strengths                          │
│   [RADAR CHART]            │  ● Integration Management (4)       │
│   Shows 9 knowledge        │  ● Communications (4)               │
│   areas with scores        │                                     │
│                            │  Focus Areas                        │
│                            │  ● Risk Management (2)              │
│                            │  ● Cost Management (1)              │
├────────────────────────────┴─────────────────────────────────────┤
│                                                                  │
│  [Retake Assessment]            [Download Report]                │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

---

## Part 4: PDF Export Functionality

### 4.1 Install html2pdf.js (or use jspdf + html2canvas)

The project already has dependencies we can leverage. We'll use `html2canvas` + `jspdf` approach for better control:

**New dependencies needed**: `html2canvas`, `jspdf`

### 4.2 Create PDF Export Utility

**New file: `src/lib/exportPdf.ts`**

```typescript
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export const exportToPdf = async (elementRef: HTMLElement, filename: string) => {
  const canvas = await html2canvas(elementRef, { scale: 2 });
  const imgData = canvas.toDataURL('image/png');
  
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = pdf.internal.pageSize.getHeight();
  const imgWidth = canvas.width;
  const imgHeight = canvas.height;
  const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
  
  pdf.addImage(imgData, 'PNG', 0, 0, imgWidth * ratio, imgHeight * ratio);
  pdf.save(`${filename}.pdf`);
};
```

### 4.3 Download Report Button Implementation

In the results screen of PMSkillAssessment:

```typescript
const reportRef = useRef<HTMLDivElement>(null);

const handleDownloadReport = async () => {
  if (reportRef.current) {
    await exportToPdf(reportRef.current, 'PM-Skill-Assessment-Report');
    toast.success('Report downloaded successfully');
  }
};

// Wrap results content in ref:
<div ref={reportRef}>
  {/* Radar chart and results content */}
</div>

<Button onClick={handleDownloadReport}>
  <Download className="h-4 w-4 mr-2" />
  Download Report
</Button>
```

---

## Part 5: Styling Guidelines

Following the reference images, the design uses:
- **Header**: Teal/cyan gradient text for "PM Skill Assessment"
- **Progress bar**: Teal gradient fill
- **Level badges**: Numbered circles with colors (red-1, orange-2, yellow-3, green-4, teal-5)
- **Selected state**: Light blue/cyan background with border + checkmark icon
- **Buttons**: Teal primary button for "Next", outline for "Previous"
- **Cards**: White/light gray backgrounds with subtle borders

This aligns with the MATURITY pillar's blue theme while maintaining the reference design aesthetic.

---

## Files Summary

| File | Action | Purpose |
|------|--------|---------|
| `src/components/Header.tsx` | Modify | Set System Health to 58% |
| `src/data/programStatusData.ts` | Modify | Set Overall Program Status to amber |
| `src/pages/MaturityPage.tsx` | Modify | Add Tabs for submenu navigation |
| `src/types/skillAssessment.ts` | Create | Type definitions for assessment |
| `src/data/skillAssessmentData.ts` | Create | Knowledge areas + maturity levels data |
| `src/components/PMSkillAssessment.tsx` | Create | Main assessment component (intro, steps, results) |
| `src/components/CompetencyRadarChart.tsx` | Create | Recharts radar visualization |
| `src/lib/exportPdf.ts` | Create | PDF export utility |
| `package.json` | Modify | Add html2canvas, jspdf dependencies |

---

## Implementation Order

1. Update System Health (58%) and Program Status (amber) - quick data changes
2. Install PDF dependencies (html2canvas, jspdf)
3. Create type definitions and assessment data files
4. Create CompetencyRadarChart component
5. Create PMSkillAssessment component with all phases
6. Create PDF export utility
7. Update MaturityPage with tab navigation
8. Test full assessment flow and PDF download

