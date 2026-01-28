Prompt: Add Weekly Highlights to Dashboard

Add a Weekly Highlights section to the dashboard that surfaces the most important insight at a glance for executives.

What to Add

Create two highlight cards shown side-by-side beneath the Health Summary on:

All pillar pages

The main dashboard

Cards:

Top Project of the Week

Celebrates the best-performing project or KPI

Watch Out of the Week

Flags the most critical issue needing attention

Card Content

Each card shows:

Icon + color accent

🏆 Green = Top Project

⚠️ Red = Watch Out

Project or KPI name

One-line description

Key metric (actual vs target)

Keep it compact and scannable.

Selection Logic

Top Project

KPI status = good

Prefer improving trends

Choose the largest positive gap vs target
(or highest-scoring project)

Watch Out

KPI status = critical (then warning)

Prefer worsening trends

Choose the largest negative gap or highest urgency

Technical Requirements

Data Logic

File: src/data/weeklyHighlights.ts

Functions:

getTopHighlight()

getWatchOutHighlight()

Inputs include KPI status, trend, and target gap

UI Component

File: src/components/WeeklyHighlights.tsx

Two cards using existing design tokens

Trophy + alert icons

Subtle entrance animation

Integration

src/components/PillarPageLayout.tsx → place below HealthSummary

src/pages/Index.tsx → include on main dashboard

Data Type
interface WeeklyHighlight {
  id: string;
  type: 'top' | 'watchout';
  kpiId: string;
  kpiName: string;
  pillar: 'flow' | 'maturity' | 'value';
  actual: string | number;
  target: string;
  description: string;
}

Example Output

Top Project of the Week
🏆 Improvement Actions Closed
7 completed this month (target ≥5) — Exceeding expectations.

Watch Out of the Week
⚠️ WIP per Coordinator
Currently 11 (target ≤8) — Flow is constrained.