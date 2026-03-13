export interface KPI {
  id: string;
  name: string;
  target: string;
  actual: string | number;
  trend: 'up' | 'down' | 'stable';
  status: 'good' | 'warning' | 'critical';
  description?: string;
}

export interface KPISection {
  title: string;
  kpis: KPI[];
}

export interface DashboardColumn {
  id: 'project' | 'flow' | 'maturity' | 'value' | 'sales';
  emoji: string;
  title: string;
  subtitle: string;
  color: 'purple' | 'green' | 'blue' | 'amber' | 'rose';
  sections: KPISection[];
  ownerQuestion: string;
}
