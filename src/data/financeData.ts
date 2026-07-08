export type FinanceStatus = 'good' | 'mid' | 'bad';
export type FinanceTrend = 'up' | 'down' | 'flat';

export interface FinanceKPIRow {
  name: string;
  target: string;
  actual: string;
  status: FinanceStatus;
  trend: FinanceTrend;
}

export interface FinanceGroup {
  title: string;
  rows: FinanceKPIRow[];
}

export interface FinanceCallout {
  title: string;
  desc: string;
}

export interface FinanceProject {
  name: string;
  owner: string;
  status: 'green' | 'amber' | 'red';
  target: string;
}

export interface FinanceRisk {
  risk: string;
  likelihood: 'Low' | 'Medium' | 'High';
  impact: 'Low' | 'Medium' | 'High';
  owner: string;
  status: string;
}

export interface FinanceTab {
  id: string;
  label: string;
  subtitle: string;
  accent: string;
  tint: string;
  dark: string;
  top: FinanceCallout;
  warn: FinanceCallout;
  groups?: FinanceGroup[];
  projects?: FinanceProject[];
  pathToGreen?: string[];
  managementAttention?: string[];
  risks?: FinanceRisk[];
}

export const financeTabs: FinanceTab[] = [
  {
    id: 'cash',
    label: 'CASH & P&L',
    subtitle: 'Liquidity, burn and profit & loss health',
    accent: '#059669',
    tint: '#ecfdf5',
    dark: '#065f46',
    top: { title: '13-week cash forecast accuracy', desc: '87% achieved (target ≥ 90%) — trending up, close to target.' },
    warn: { title: 'EBITDA margin', desc: 'Currently -22% (target ≥ -15%) — critical attention needed.' },
    groups: [
      {
        title: '💵 Cash Position',
        rows: [
          { name: 'Cash balance', target: '≥ €500K', actual: '€612K', status: 'good', trend: 'up' },
          { name: 'Runway (months)', target: '≥ 12', actual: '14', status: 'good', trend: 'flat' },
          { name: '13-week cash forecast accuracy', target: '≥ 90%', actual: '87%', status: 'mid', trend: 'up' },
          { name: 'Monthly burn rate', target: '≤ €180K', actual: '€165K', status: 'good', trend: 'down' },
        ],
      },
      {
        title: '📊 P&L Snapshot (YTD)',
        rows: [
          { name: 'Revenue vs budget', target: '100%', actual: '94%', status: 'mid', trend: 'up' },
          { name: 'Gross margin', target: '≥ 65%', actual: '61%', status: 'mid', trend: 'up' },
          { name: 'OPEX vs budget', target: '≤ 100%', actual: '108%', status: 'bad', trend: 'up' },
          { name: 'EBITDA margin', target: '≥ -15%', actual: '-22%', status: 'bad', trend: 'down' },
        ],
      },
      {
        title: '🔄 Working Capital',
        rows: [
          { name: 'Days Sales Outstanding (DSO)', target: '≤ 45d', actual: '52d', status: 'mid', trend: 'up' },
          { name: 'Days Payable Outstanding (DPO)', target: '30–45d', actual: '38d', status: 'good', trend: 'flat' },
          { name: 'AR aging > 60 days', target: '≤ 10%', actual: '14%', status: 'mid', trend: 'up' },
        ],
      },
    ],
  },
  {
    id: 'capex',
    label: 'CAPEX / OPEX',
    subtitle: 'Capital discipline and operating cost control',
    accent: '#d97706',
    tint: '#fffbeb',
    dark: '#92400e',
    top: { title: 'Capex spend vs budget', desc: '92% of budget used (target ≤ 100%) — under control, healthy buffer.' },
    warn: { title: 'SaaS / software spend', desc: 'Currently €52K/mo (target ≤ €45K/mo) — critical attention needed.' },
    groups: [
      {
        title: '🏗️ CAPEX',
        rows: [
          { name: 'Capex spend vs budget', target: '≤ 100%', actual: '92%', status: 'good', trend: 'flat' },
          { name: 'Avg capex payback period', target: '≤ 24 mo', actual: '19 mo', status: 'good', trend: 'down' },
          { name: 'Equipment / tooling utilization', target: '≥ 80%', actual: '76%', status: 'mid', trend: 'up' },
        ],
      },
      {
        title: '🧾 OPEX by Category',
        rows: [
          { name: 'SaaS / software spend', target: '≤ €45K/mo', actual: '€52K/mo', status: 'bad', trend: 'up' },
          { name: 'Headcount cost ratio (of opex)', target: '≤ 60%', actual: '64%', status: 'mid', trend: 'up' },
          { name: 'Facilities & overhead', target: '≤ €18K/mo', actual: '€16.5K/mo', status: 'good', trend: 'flat' },
          { name: 'Travel & expense (T&E)', target: '≤ €8K/mo', actual: '€9.2K/mo', status: 'mid', trend: 'up' },
        ],
      },
      {
        title: '🔍 Vendor & SaaS Governance',
        rows: [
          { name: 'Active SaaS contracts', target: '—', actual: '47', status: 'mid', trend: 'up' },
          { name: 'Contract renewals visible (next 90d)', target: '100%', actual: '78%', status: 'mid', trend: 'up' },
          { name: 'Duplicate / unused tool spend flagged', target: '€0', actual: '€6.4K/mo', status: 'bad', trend: 'down' },
        ],
      },
    ],
  },
  {
    id: 'subsidies',
    label: 'SUBSIDIES & GRANTS',
    subtitle: 'Grant pipeline, disbursement and compliance',
    accent: '#7c3aed',
    tint: '#f5f3ff',
    dark: '#5b21b6',
    top: { title: 'Grant compliance reporting', desc: '100% achieved (target 100%) — all filings on time this cycle.' },
    warn: { title: 'Days to next filing deadline', desc: 'Currently 9 days (target ≥ 14) — critical attention needed.' },
    groups: [
      {
        title: '🏛️ Active Subsidies',
        rows: [
          { name: 'Active grants / subsidies', target: '—', actual: '4', status: 'mid', trend: 'flat' },
          { name: 'Disbursement on schedule', target: '100%', actual: '75%', status: 'mid', trend: 'up' },
          { name: 'Grant compliance reporting on-time', target: '100%', actual: '100%', status: 'good', trend: 'flat' },
        ],
      },
      {
        title: '📅 Pipeline & Deadlines',
        rows: [
          { name: 'Grants in application', target: '—', actual: '2', status: 'mid', trend: 'flat' },
          { name: 'Upcoming reporting deadlines (60d)', target: '—', actual: '3', status: 'mid', trend: 'up' },
          { name: 'Days to next filing deadline', target: '≥ 14d', actual: '9d', status: 'bad', trend: 'down' },
        ],
      },
      {
        title: '💶 Value Captured',
        rows: [
          { name: 'Total subsidy value secured (YTD)', target: '—', actual: '€340K', status: 'good', trend: 'up' },
          { name: 'Subsidy value as % of R&D spend', target: '≥ 15%', actual: '11%', status: 'mid', trend: 'up' },
        ],
      },
    ],
  },
  {
    id: 'projects',
    label: 'PROJECTS',
    subtitle: 'Finance & ops build queue — status and ownership',
    accent: '#4f46e5',
    tint: '#eef2ff',
    dark: '#3730a3',
    top: { title: 'Board dashboard v2', desc: 'On track for Jul 20 — green across scope, budget and schedule.' },
    warn: { title: 'Vendor consolidation audit', desc: 'Red status — behind schedule, needs management attention.' },
    projects: [
      { name: 'Payroll automation (BE entity)', owner: 'Finance Lead', status: 'amber', target: 'Aug 30' },
      { name: 'US entity bookkeeping handoff', owner: 'Finance Lead + external', status: 'green', target: 'Ongoing' },
      { name: 'Board dashboard v2', owner: 'Finance Lead', status: 'green', target: 'Jul 20' },
      { name: 'Vendor consolidation audit', owner: 'Ops', status: 'red', target: 'Sep 15' },
    ],
    pathToGreen: [
      'Finalize vendor shortlist for consolidation audit (Owner: Ops, Due: Jul 25)',
      'Confirm payroll automation vendor and migration date (Owner: Finance Lead, Due: Jul 30)',
      'Close out board dashboard v2 stakeholder review (Owner: Finance Lead, Due: Jul 18)',
    ],
    managementAttention: [
      'Vendor consolidation audit is 3 weeks behind — resourcing gap flagged',
      'US entity handoff depends on external accountant onboarding, not yet confirmed',
      'Payroll automation touches 40 FTEs — needs a clean cutover plan, not a soft launch',
    ],
  },
  {
    id: 'risk',
    label: 'RISK & COMPLIANCE',
    subtitle: 'Controls, filings and the risk register',
    accent: '#dc2626',
    tint: '#fef2f2',
    dark: '#991b1b',
    top: { title: 'VAT filing on-time rate', desc: '100% achieved (target 100%) — clean track record maintained.' },
    warn: { title: 'Contract review backlog', desc: 'Currently 9 (target ≤ 5) — needs monitoring.' },
    groups: [
      {
        title: '⚖️ Compliance Status',
        rows: [
          { name: 'VAT filing on-time', target: '100%', actual: '100%', status: 'good', trend: 'flat' },
          { name: 'Payroll compliance incidents', target: '0', actual: '1', status: 'mid', trend: 'up' },
          { name: 'Contract review backlog', target: '≤ 5', actual: '9', status: 'bad', trend: 'up' },
        ],
      },
      {
        title: '📜 Audit & Controls',
        rows: [
          { name: 'Internal control testing completion', target: '100%', actual: '68%', status: 'mid', trend: 'up' },
          { name: 'Open audit findings', target: '0', actual: '3', status: 'mid', trend: 'down' },
        ],
      },
    ],
    risks: [
      { risk: 'Manual payroll process — single point of failure', likelihood: 'Medium', impact: 'High', owner: 'Finance Lead', status: 'Open' },
      { risk: 'US entity compliance gap', likelihood: 'Medium', impact: 'High', owner: 'Finance Lead', status: 'Mitigating' },
      { risk: 'Key vendor contract auto-renewal risk', likelihood: 'Low', impact: 'Medium', owner: 'Ops', status: 'Monitoring' },
    ],
  },
];