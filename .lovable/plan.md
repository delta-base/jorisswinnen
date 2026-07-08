
# Add FINANCE as a 6th top-nav pillar

## Scope
Add a new top-nav item **FINANCE** (route `/finance`) using the app's existing style system (Header nav, PillarPageLayout, shadcn Tabs, KPI table style similar to `DashboardColumnCard`). Content comes literally from the uploaded `finance-ops-dashboard.html`, restructured into React.

## Color
Introduce a new pillar color **emerald** (`--status-emerald`, near `#059669`) added to `tailwind.config.ts` + `index.css` tokens, and wired into `pillarNavConfig` in `Header.tsx`. Rationale: existing pillar palette (purple/green/blue/gold/rose) is fully used; emerald matches the HTML's Cash accent and reads as "finance".

## New files
- `src/data/financeData.ts` — TypeScript port of the `TABS` array from the HTML (5 sub-tabs: Cash & P&L, Capex/Opex, Subsidies & Grants, Projects, Risk & Compliance), each with `top`/`warn` callouts, KPI groups (label, target, actual, status: good/mid/bad, trend: up/down/flat), plus Projects list and Risk register data.
- `src/pages/FinancePage.tsx` — Uses `PillarPageLayout`. Renders top callouts (Top of the week / Watch out) styled like existing `WeeklyHighlights` cards, then a shadcn `Tabs` with 5 triggers. Each tab renders a themed panel (colored top border + tint header via inline CSS vars from tab accent) containing:
  - KPI groups → table rows using existing status colors (good=green, mid=amber, bad=red) and trend arrows (↗ ↘ —), matching styling of `KPIRow`/`DashboardColumnCard`.
  - Projects tab → Active Initiatives table with status pills + "Path to Green" / "Management Attention" boxes (reuse Card/Badge).
  - Risk tab → KPI groups + Risk Register grid with Likelihood/Impact badges.

## Wiring
- `src/App.tsx` — add `<Route path="/finance" element={<FinancePage />} />`.
- `src/components/Header.tsx` — add `finance` entry in `pillarNavConfig` (emerald) so the pillar nav automatically renders it once the corresponding column exists.
- `src/data/dashboardData.ts` — add a lightweight `finance` column (id `finance`, emoji 💠, color `emerald`) with its aggregate KPIs so:
  - Header pillar-nav percentage renders (uses `columns.map` over dashboardData).
  - `WeeklyHighlights` and other consumers don't break. `DashboardColumn['id']` and `color` unions in `src/types/dashboard.ts` extended to include `finance` and `emerald`.
- `src/components/PillarPageLayout.tsx` — extend `getCurrentPillar()` union with `finance`.
- `src/components/PillarNavigation.tsx` + `colorConfig` — add `emerald` variant.
- `src/lib/formatDashboardContext.ts` — pillar type widened; add suggested questions for `finance`.
- `src/hooks/useAIChat.ts` / `AIChatDrawer` — widen `currentPillar` union to include `finance`.

## Health score
Finance health fixed at **65%** (as shown in the HTML ring) — computed via the same `goodCount/total` formula by tagging the seeded KPIs to hit ~65%.

## Out of scope
No changes to other pages, footer, header tagline, or Celebration Grid. No new backend/edge functions.
