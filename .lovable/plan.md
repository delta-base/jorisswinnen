

# Unfold Dashboards: One Pillar Per Page

## Overview
Transform the current single-page three-column layout into a multi-page experience where each pillar (FLOW, MATURITY, VALUE) has its own dedicated full-width page with navigation to switch between them.

## User Experience

The dashboard will feature:
- A **navigation bar** with tabs or links for each pillar (Flow, Maturity, Value)
- Each page shows **one pillar expanded** to full width with more room for KPIs and the Q&A section
- The **Health Summary** remains visible on all pages showing scores for all three pillars
- Clicking a pillar score in the summary navigates to that pillar's page

## Changes

### 1. Create Individual Pillar Pages
Create three new page components:
- `src/pages/FlowPage.tsx` - FLOW pillar (Delivery System Health)
- `src/pages/MaturityPage.tsx` - MATURITY pillar (Capability Strength)  
- `src/pages/ValuePage.tsx` - VALUE pillar (Business & Stakeholder Impact)

Each page will display its respective `DashboardColumnCard` in an expanded, full-width layout.

### 2. Add Navigation Component
Create a navigation component that allows switching between pillars:
- Horizontal tabs or links showing all three pillars with their emojis
- Visual indicator for the currently active pillar
- Placed below the header for easy access

### 3. Update Routing
Modify `src/App.tsx` to add routes:
- `/` or `/flow` - Flow page
- `/maturity` - Maturity page
- `/value` - Value page

### 4. Update Header with Navigation
Integrate pillar navigation into the header area or create a sub-navigation bar.

### 5. Adapt DashboardColumnCard for Full Page
Adjust the card component to utilize the full page width when displayed individually, giving more breathing room to KPIs and the Q&A section.

## Technical Approach

### Files to Create
- `src/pages/FlowPage.tsx`
- `src/pages/MaturityPage.tsx`
- `src/pages/ValuePage.tsx`
- `src/components/PillarNavigation.tsx`

### Files to Modify
- `src/App.tsx` - Add new routes
- `src/components/Header.tsx` - Integrate navigation
- `src/pages/Index.tsx` - Update to redirect or serve as the Flow page

### Navigation Design
The navigation will use shadcn Tabs component styled as a horizontal bar with:
- Pillar emoji + title (e.g., "FLOW", "MATURITY", "VALUE")
- Active state highlighting matching the pillar's color
- Responsive design for mobile (full-width stacked tabs)

