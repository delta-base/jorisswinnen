
# Add PROJECT Pillar and Update Navigation Styling

## Overview
Two main changes requested:
1. **Navigation Styling**: Remove emoji bullet icons, apply custom font style =bold and font colors (FLOW=Green, MATURITY=Teal, VALUE=Gold)
2. **New PROJECT Pillar**: Add a new first column/page based on the PowerPoint template showing project status overview with RAG indicators

---

## Part 1: Navigation Menu Styling Changes

### Current State
- Navigation items show colored emoji bullets (🟢, 🔵, 🟠)
- Text color changes only on active state

### Proposed Changes
- **Remove**: Emoji icons from navigation items
- **Add**: Permanent font colors for each pillar:
  - **PROJECT**: Purple (to match PowerPoint header style)
  - **FLOW**: Green (`text-status-green` / `hsl(142 71% 40%)`)
  - **MATURITY**: Teal (`text-teal-600`)
  - **VALUE**: Gold/Amber (`text-amber-500`)

### File: `src/components/PillarNavigation.tsx`

Update the navigation rendering to:
- Remove the `<span className="text-lg">{column.emoji}</span>` line
- Apply pillar-specific text colors that persist (not just on active)
- Adjust active state to use background/border highlights

### File: `src/index.css`

Add new CSS custom properties for Teal and Gold colors:
```css
--status-teal: 174 60% 40%;
--status-gold: 45 93% 47%;
```

### File: `tailwind.config.ts`

Add teal and gold to the status color palette.

---

## Part 2: New PROJECT Pillar

### Based on PowerPoint Design

The PROJECT column will display:
1. **Project Metadata**
   - Project Sponsors
   - Project Manager
   - Start Date / Baseline Finish / Estimated Finish

2. **Health Indicators (RAG)**
   - Scope, Budget, Schedule, Resources, Quality
   - Each displayed as a colored circle (Green/Amber/Red)

3. **Executive Summary**
   - Concise 3-4 sentence summary of current project state

4. **Path to Green**
   - Actions needed to return project to full health (if Amber/Red)

5. **Management Attention**
   - Items needing leadership involvement or decisions

### New Files to Create

#### `src/pages/ProjectPage.tsx`
New page component for the PROJECT pillar using the PillarPageLayout.

#### `src/components/ProjectStatusCard.tsx`
Main card component displaying:
- Project metadata table (Sponsors, Manager, Dates)
- RAG indicator row (Scope, Budget, Schedule, Resources, Quality)
- Executive Summary text area
- Path to Green section
- Management Attention section

#### `src/types/projectStatus.ts`
New type definitions:
```typescript
interface ProjectStatus {
  id: string;
  sponsors: string;
  projectManager: string;
  startDate: string;
  baselineFinish: string;
  estimatedFinish: string;
  healthIndicators: {
    scope: RAGStatus;
    budget: RAGStatus;
    schedule: RAGStatus;
    resources: RAGStatus;
    quality: RAGStatus;
  };
  executiveSummary: string;
  pathToGreen: string;
  managementAttention: string;
}
```

#### `src/data/projectStatusData.ts`
Mock data for the project status display.

### Files to Modify

#### `src/types/dashboard.ts`
Update `DashboardColumn.id` type to include `'project'`:
```typescript
id: 'project' | 'flow' | 'maturity' | 'value';
```

Update `DashboardColumn.color` type to include `'purple'`:
```typescript
color: 'purple' | 'green' | 'blue' | 'amber';
```

#### `src/data/dashboardData.ts`
Add PROJECT as the first item in the array (before FLOW).

#### `src/App.tsx`
Add route for `/project` and update default redirect from `/flow` to `/project`.

#### `src/components/PillarPageLayout.tsx`
Update `getCurrentPillar()` to include `'project'`:
```typescript
const getCurrentPillar = (): 'project' | 'flow' | 'maturity' | 'value' => {
  if (location.pathname.includes('project')) return 'project';
  // ... existing logic
};
```

#### `src/components/BottleneckImprovement.tsx`
Add project-specific constraints configuration.

#### `src/data/audienceQuestions.ts`
Add PROJECT to `PillarType` and health score questions.

---

## Visual Design

### Navigation Bar (After Changes)
```text
┌─────────────────────────────────────────────────────────────┐
│  [PROJECT]   [FLOW]   [MATURITY]   [VALUE]                 │
│   purple     green      teal       gold                     │
└─────────────────────────────────────────────────────────────┘
```
No emojis, text-only with permanent pillar colors.

### PROJECT Card Layout (Based on PowerPoint)
```text
┌─────────────────────────────────────────────────────────────┐
│ 📋 PROJECT                           Overall Project Status │
│ Project Status Overview                              [●●●]  │
├─────────────────────────────────────────────────────────────┤
│ ┌─────────────────────┐  ┌────────────────────────────────┐ │
│ │ Project Sponsors    │  │ Scope  Budget Schedule Res Qty │ │
│ │ Project Manager     │  │  [●]    [●]    [●]    [●] [●] │ │
│ │ Start Date          │  ├────────────────────────────────┤ │
│ │ Baseline Finish     │  │ Path to Green                  │ │
│ │ Estimated Finish    │  │ [Actions to return to health]  │ │
│ └─────────────────────┘  └────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────┤
│ Executive Summary                                           │
│ [3-4 sentence summary of current project state]             │
├─────────────────────────────────────────────────────────────┤
│ Management Attention                                        │
│ [Items needing leadership decisions]                        │
└─────────────────────────────────────────────────────────────┘
```

---

## Color Palette Summary

| Pillar   | Color Name | HSL Value           | Tailwind Class       |
|----------|------------|---------------------|----------------------|
| PROJECT  | Purple     | 270 50% 45%         | `text-purple-600`    |
| FLOW     | Green      | 142 71% 40%         | `text-status-green`  |
| MATURITY | Teal       | 174 60% 40%         | `text-teal-600`      |
| VALUE    | Gold       | 45 93% 47%          | `text-amber-500`     |

---

## Files Summary

### New Files (4)
- `src/pages/ProjectPage.tsx`
- `src/components/ProjectStatusCard.tsx`
- `src/types/projectStatus.ts`
- `src/data/projectStatusData.ts`

### Modified Files (9)
- `src/components/PillarNavigation.tsx` - Remove emojis, add permanent colors
- `src/index.css` - Add teal/gold CSS variables
- `tailwind.config.ts` - Add teal/gold to theme
- `src/types/dashboard.ts` - Add 'project' to id union type
- `src/data/dashboardData.ts` - Add PROJECT column data
- `src/App.tsx` - Add /project route, change default
- `src/components/PillarPageLayout.tsx` - Add project to pillar detection
- `src/components/BottleneckImprovement.tsx` - Add project constraints
- `src/data/audienceQuestions.ts` - Add project to PillarType

---

## Implementation Order

1. Add CSS variables and Tailwind config for new colors
2. Update type definitions (dashboard.ts, projectStatus.ts)
3. Update PillarNavigation styling (remove emojis, add colors)
4. Create PROJECT data and components
5. Add PROJECT route and update navigation
6. Update dependent components (PillarPageLayout, BottleneckImprovement)
7. Test all navigation and pillar pages
