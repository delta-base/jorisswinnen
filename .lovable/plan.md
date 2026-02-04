

# Add Program Status Overview Component

## Overview
Add a new **Program Status Overview** section above the existing Project Status Overview on the Project page. This component will display:
- Program-level metadata (Sponsor, Manager)
- A table of projects with baseline and estimated finish dates
- Overall program health indicators (6 RAG indicators including Risk)
- Executive Summary, Path to Green, and Management Attention sections

Based on the PowerPoint design, this is a higher-level view that aggregates multiple projects.

---

## Visual Reference (from PowerPoint)

The design shows:
- **Header**: "PROGRAM STATUS OVERVIEW" with "Overall Program Status" badge + green indicator (top right)
- **Left Column**:
  - Program Sponsor / Project Manager fields (purple header labels)
  - 6 RAG indicators: Scope, Budget, Risk, Schedule, Resources, Quality
  - Executive Summary box (tall)
- **Right Column**:
  - Projects table: Project name | Baseline Finish | Estimated Finish
  - Path to Green box
  - Management Attention box

---

## Implementation Plan

### 1. Create Type Definition

**New file: `src/types/programStatus.ts`**

```typescript
import { RAGStatus } from './project';

export interface ProgramHealthIndicators {
  scope: RAGStatus;
  budget: RAGStatus;
  risk: RAGStatus;      // NEW - Program has Risk, Project does not
  schedule: RAGStatus;
  resources: RAGStatus;
  quality: RAGStatus;
}

export interface ProgramProject {
  id: string;
  name: string;
  baselineFinish: string;
  estimatedFinish: string;
}

export interface ProgramStatus {
  sponsor: string;
  projectManager: string;
  overallStatus: RAGStatus;
  healthIndicators: ProgramHealthIndicators;
  projects: ProgramProject[];
  executiveSummary: string;
  pathToGreen: string;
  managementAttention: string;
}
```

### 2. Create Mock Data

**New file: `src/data/programStatusData.ts`**

```typescript
import { ProgramStatus } from '@/types/programStatus';

export const programStatusData: ProgramStatus = {
  sponsor: 'Jane Mitchell',
  projectManager: 'Sarah Thompson',
  overallStatus: 'green',
  healthIndicators: {
    scope: 'green',
    budget: 'green',
    risk: 'amber',
    schedule: 'red',
    resources: 'green',
    quality: 'green',
  },
  projects: [
    { id: 'proj-1', name: 'Project 1', baselineFinish: '2024-06-30', estimatedFinish: '2024-07-15' },
    { id: 'proj-2', name: 'Project 2', baselineFinish: '2024-08-15', estimatedFinish: '2024-08-20' },
    { id: 'proj-3', name: 'Project 3', baselineFinish: '2024-09-30', estimatedFinish: '2024-09-30' },
    { id: 'proj-4', name: 'Project 4', baselineFinish: '2024-12-15', estimatedFinish: '2024-12-31' },
  ],
  executiveSummary: 'Program is progressing well with 3 of 4 projects on track...',
  pathToGreen: '• Address schedule delays in Project 1...',
  managementAttention: '• Budget approval needed for Q3 contingency...',
};
```

### 3. Create Component

**New file: `src/components/ProgramStatusCard.tsx`**

Key layout structure matching PowerPoint:

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ PROGRAM STATUS OVERVIEW                    [Overall Program Status] [●]      │
├───────────────────────────────────┬──────────────────────────────────────────┤
│ ┌─────────────────┬─────────────┐ │ ┌──────────────────────────────────────┐ │
│ │ Program Sponsor │ Value       │ │ │ Project | Baseline Finish | Est Fin  │ │
│ ├─────────────────┼─────────────┤ │ ├──────────────────────────────────────┤ │
│ │ Project Manager │ Value       │ │ │ Project 1 | 2024-06-30 | 2024-07-15 │ │
│ └─────────────────┴─────────────┘ │ │ Project 2 | 2024-08-15 | 2024-08-20 │ │
│                                   │ │ Project 3 | 2024-09-30 | 2024-09-30 │ │
│ [Scope][Budget][Risk][Sched][Res] │ │ Project 4 | 2024-12-15 | 2024-12-31 │ │
│   🟢    🟢     🟡    🔴    🟢    │ └──────────────────────────────────────┘ │
│                                   │                                          │
│ ┌───────────────────────────────┐ │ ┌──────────────────────────────────────┐ │
│ │ Executive Summary             │ │ │ Path to Green                        │ │
│ │ [Content...]                  │ │ │ [Content...]                         │ │
│ │                               │ │ └──────────────────────────────────────┘ │
│ │                               │ │ ┌──────────────────────────────────────┐ │
│ │                               │ │ │ Management Attention                 │ │
│ │                               │ │ │ [Content...]                         │ │
│ └───────────────────────────────┘ │ └──────────────────────────────────────┘ │
└───────────────────────────────────┴──────────────────────────────────────────┘
```

Component features:
- Purple-themed card (matching Project)
- Program Sponsor/Manager with purple label backgrounds
- 6 RAG indicators in a row (Scope, Budget, Risk, Schedule, Resources, Quality)
- Projects table with date formatting
- Two-column layout on desktop, stacked on mobile
- Executive Summary on left (tall), Path to Green + Management Attention stacked on right

### 4. Update Project Page

**File: `src/pages/ProjectPage.tsx`**

Add the new component above the existing ProjectStatusCard:

```typescript
import { ProgramStatusCard } from '@/components/ProgramStatusCard';
import { programStatusData } from '@/data/programStatusData';

// In render:
<div className="space-y-6">
  <ProgramStatusCard data={programStatusData} />
  <ProjectStatusCard data={projectStatusData} />
  <LearningStop data={projectStatusData.learningStop} />
</div>
```

---

## Files to Create

| File | Purpose |
|------|---------|
| `src/types/programStatus.ts` | Type definitions for program status |
| `src/data/programStatusData.ts` | Mock data for the program |
| `src/components/ProgramStatusCard.tsx` | Main component |

## Files to Modify

| File | Change |
|------|--------|
| `src/pages/ProjectPage.tsx` | Import and render ProgramStatusCard above ProjectStatusCard |

---

## Technical Notes

- The Program has 6 health indicators (adds **Risk** compared to Project's 5)
- Uses same `RAGStatus` type from `src/types/project.ts`
- Follows existing card styling patterns with purple theming
- Uses the same date formatting utility from ProjectStatusCard
- Responsive: 2-column on lg+, single column on mobile

