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
  id: 'flow' | 'maturity' | 'value';
  emoji: string;
  title: string;
  subtitle: string;
  color: 'green' | 'blue' | 'amber';
  sections: KPISection[];
  ownerQuestion: string;
}
