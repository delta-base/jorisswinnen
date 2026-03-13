# Add Sales Dashboard Page

## Overview

Add on second place, inbetween Health & Project the button to Sales-dashboard page; a new **SALES** pillar page based on the uploaded spreadsheet, which contains performance metrics for three roles (BDR, AE, CS) plus a Funnel Health tracking section.

## Spreadsheet Data Summary


| Section           | Metrics                                                                                                                                                                                                        |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **BDR Metrics**   | Outbound sequences (20 vs 25-35), Response rate (5% vs >8%), Meetings booked (3 vs 4-6), Show rate (55% vs >75%), AE qualification (20% vs >70%), Pipeline contribution (3x)                                   |
| **AE Metrics**    | Discovery→Demo (40% vs >70%), Demo→Trial (25% vs >60%), Trial→Close (15% vs >55%), Sales cycle (75d vs 14-45d), Avg ACV (€10K vs €20-40K), Win rate vs Snyk (35% vs >55%), Win rate vs Checkmarx (45% vs >65%) |
| **CS Metrics**    | Time to first scan (60min vs <10min), Time to first finding (18d vs <7d), NRR (80% vs >110%), GRR (70% vs >90%), QBR completion (60% vs 100%), Champion logins (monthly vs weekly), CSAT/NPS (15 vs >40)       |
| **Funnel Health** | ICP fit %, Champion %, Expansion %, Risk % (weekly tracking)                                                                                                                                                   |


## Changes

### 1. `src/types/dashboard.ts` — Add `'sales'` to the `DashboardColumn.id` union and `'rose'` to the color union

### 2. `src/data/dashboardData.ts` — Add a `sales` column entry with 4 sections (BDR, AE, CS, Funnel Health) containing all metrics from the spreadsheet, mapped to existing KPI interface with appropriate `status` derivation from Warning RAG thresholds

### 3. `src/pages/SalesPage.tsx` — New page following the FlowPage pattern (uses `PillarPageLayout` + `DashboardColumnCard`)

### 4. `src/App.tsx` — Add `/sales` route

### 5. `src/components/PillarNavigation.tsx` — Add `rose` color config for the nav tab

### 6. `src/components/DashboardColumnCard.tsx` — Add `rose` color config entry

### 7. `src/components/KPIRow.tsx` — Add `rose` to `tooltipStyles` and `pillarColor` type

### 8. `src/index.css` — Add `--status-rose` CSS variable if not present (for the sales pillar accent color)

### 9. `tailwind.config.ts` — Add `rose` to status colors if needed

## Color Choice

Using a **rose/pink** accent for the Sales pillar to differentiate from existing purple/green/blue/amber pillars.

## Files to Create/Modify


| File                                     | Action                              |
| ---------------------------------------- | ----------------------------------- |
| `src/types/dashboard.ts`                 | Modify — extend union types         |
| `src/data/dashboardData.ts`              | Modify — add sales column data      |
| `src/pages/SalesPage.tsx`                | Create — new page                   |
| `src/App.tsx`                            | Modify — add route                  |
| `src/components/PillarNavigation.tsx`    | Modify — add rose color             |
| `src/components/DashboardColumnCard.tsx` | Modify — add rose color config      |
| `src/components/KPIRow.tsx`              | Modify — add rose to tooltip styles |
| `src/index.css`                          | Modify — add rose CSS variable      |
| `tailwind.config.ts`                     | Modify — add rose status color      |
