import { useState } from 'react';
import { Trophy, AlertTriangle, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { PillarPageLayout } from '@/components/PillarPageLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import {
  financeTabs,
  type FinanceTab,
  type FinanceStatus,
  type FinanceTrend,
} from '@/data/financeData';

const statusText: Record<FinanceStatus, string> = {
  good: 'text-status-green',
  mid: 'text-status-amber',
  bad: 'text-status-red',
};

const TrendIcon = ({ trend }: { trend: FinanceTrend }) => {
  if (trend === 'up') return <TrendingUp className="h-4 w-4 inline text-status-green" />;
  if (trend === 'down') return <TrendingDown className="h-4 w-4 inline text-status-red" />;
  return <Minus className="h-4 w-4 inline text-muted-foreground" />;
};

const pillClasses: Record<'green' | 'amber' | 'red', string> = {
  green: 'bg-status-green/15 text-status-green',
  amber: 'bg-status-amber/15 text-status-amber',
  red: 'bg-status-red/15 text-status-red',
};

const badgeClasses: Record<'Low' | 'Medium' | 'High', string> = {
  Low: 'bg-status-green/15 text-status-green',
  Medium: 'bg-status-amber/15 text-status-amber',
  High: 'bg-status-red/15 text-status-red',
};

const Callouts = ({ tab }: { tab: FinanceTab }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
    <Card className="border-l-4 border-l-status-green">
      <CardContent className="p-4 flex items-start gap-3">
        <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-status-green/10">
          <Trophy className="w-5 h-5 text-status-green" />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-status-green mb-1">Top of the week</p>
          <h4 className="font-semibold text-foreground">{tab.top.title}</h4>
          <p className="text-sm text-muted-foreground mt-1">{tab.top.desc}</p>
        </div>
      </CardContent>
    </Card>
    <Card className="border-l-4 border-l-status-red">
      <CardContent className="p-4 flex items-start gap-3">
        <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-status-red/10">
          <AlertTriangle className="w-5 h-5 text-status-red" />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-status-red mb-1">Watch out this week</p>
          <h4 className="font-semibold text-foreground">{tab.warn.title}</h4>
          <p className="text-sm text-muted-foreground mt-1">{tab.warn.desc}</p>
        </div>
      </CardContent>
    </Card>
  </div>
);

const GroupTable = ({ title, rows }: FinanceTab['groups'] extends (infer G)[] ? G : never) => (
  <div className="pt-6">
    <h3 className="text-xs font-extrabold uppercase tracking-wider text-muted-foreground mb-2">{title}</h3>
    <table className="w-full">
      <thead>
        <tr className="border-b border-border">
          <th className="text-left text-xs font-semibold text-muted-foreground py-2">KPI</th>
          <th className="text-right text-xs font-semibold text-muted-foreground py-2 w-[110px]">Target</th>
          <th className="text-right text-xs font-semibold text-muted-foreground py-2 w-[110px]">Actual</th>
          <th className="text-right text-xs font-semibold text-muted-foreground py-2 w-[80px]">Trend</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i} className="border-b border-border/50 last:border-0">
            <td className="py-3 text-sm text-foreground">{r.name}</td>
            <td className="py-3 text-right text-sm text-muted-foreground tabular-nums">{r.target}</td>
            <td className={cn('py-3 text-right text-sm font-bold tabular-nums', statusText[r.status])}>{r.actual}</td>
            <td className="py-3 text-right"><TrendIcon trend={r.trend} /></td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const ProjectsView = ({ tab }: { tab: FinanceTab }) => (
  <>
    <div className="pt-4">
      <h3 className="text-xs font-extrabold uppercase tracking-wider text-muted-foreground mb-2">📋 Active Initiatives</h3>
      <table className="w-full">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left text-xs font-semibold text-muted-foreground py-2">Project</th>
            <th className="text-left text-xs font-semibold text-muted-foreground py-2">Owner</th>
            <th className="text-left text-xs font-semibold text-muted-foreground py-2">Status</th>
            <th className="text-right text-xs font-semibold text-muted-foreground py-2">Target</th>
          </tr>
        </thead>
        <tbody>
          {tab.projects!.map((p, i) => (
            <tr key={i} className="border-b border-border/50 last:border-0">
              <td className="py-3 text-sm text-foreground">{p.name}</td>
              <td className="py-3 text-sm text-muted-foreground">{p.owner}</td>
              <td className="py-3">
                <span className={cn('inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full', pillClasses[p.status])}>
                  <span className={cn('w-2 h-2 rounded-full', p.status === 'green' && 'bg-status-green', p.status === 'amber' && 'bg-status-amber', p.status === 'red' && 'bg-status-red')} />
                  {p.status.charAt(0).toUpperCase() + p.status.slice(1)}
                </span>
              </td>
              <td className="py-3 text-right text-sm tabular-nums">{p.target}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
      <div className="border border-border rounded-xl p-5">
        <h4 className="text-sm font-semibold flex items-center gap-2 mb-3">🎯 Path to Green</h4>
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-foreground/80">
          {tab.pathToGreen!.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
      </div>
      <div className="border border-status-amber/40 bg-status-amber/5 rounded-xl p-5">
        <h4 className="text-sm font-semibold flex items-center gap-2 mb-3">⚠️ Management Attention</h4>
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-foreground/80">
          {tab.managementAttention!.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
      </div>
    </div>
  </>
);

const RiskRegister = ({ tab }: { tab: FinanceTab }) => (
  <div className="pt-6">
    <h3 className="text-xs font-extrabold uppercase tracking-wider text-muted-foreground mb-2">🔐 Risk Register</h3>
    <div className="grid grid-cols-[2.1fr_.8fr_.8fr_1fr_.9fr] gap-3 text-xs font-bold uppercase tracking-wider text-muted-foreground border-b border-border pb-2">
      <div>Risk</div><div>Likelihood</div><div>Impact</div><div>Owner</div><div>Status</div>
    </div>
    {tab.risks!.map((r, i) => (
      <div key={i} className="grid grid-cols-[2.1fr_.8fr_.8fr_1fr_.9fr] gap-3 items-center py-3 border-b border-border/50 last:border-0 text-sm">
        <div className="text-foreground">{r.risk}</div>
        <div><span className={cn('text-xs font-bold px-2 py-0.5 rounded', badgeClasses[r.likelihood])}>{r.likelihood}</span></div>
        <div><span className={cn('text-xs font-bold px-2 py-0.5 rounded', badgeClasses[r.impact])}>{r.impact}</span></div>
        <div className="text-muted-foreground">{r.owner}</div>
        <div className="text-muted-foreground">{r.status}</div>
      </div>
    ))}
  </div>
);

const TabPanel = ({ tab }: { tab: FinanceTab }) => (
  <>
    <Callouts tab={tab} />
    <Card className="overflow-hidden">
      <div
        className="px-6 py-5 flex items-center gap-3 border-t-4"
        style={{ borderTopColor: tab.accent, background: tab.tint }}
      >
        <div className="w-3.5 h-3.5 rounded-full" style={{ background: tab.accent }} />
        <div>
          <h2 className="text-lg font-semibold tracking-tight" style={{ color: tab.dark }}>{tab.label}</h2>
          <p className="text-xs text-muted-foreground mt-0.5">{tab.subtitle}</p>
        </div>
      </div>
      <div className="px-6 pb-6">
        {tab.projects ? (
          <ProjectsView tab={tab} />
        ) : (
          <>
            {tab.groups?.map((g, i) => <GroupTable key={i} title={g.title} rows={g.rows} />)}
            {tab.risks && <RiskRegister tab={tab} />}
          </>
        )}
      </div>
    </Card>
  </>
);

const FinancePage = () => {
  const [active, setActive] = useState(financeTabs[0].id);
  return (
    <PillarPageLayout>
      <div className="max-w-5xl mx-auto">
        <Tabs value={active} onValueChange={setActive} className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 mb-6 h-auto">
            {financeTabs.map((t) => (
              <TabsTrigger key={t.id} value={t.id} className="text-xs font-bold tracking-wide">
                {t.label}
              </TabsTrigger>
            ))}
          </TabsList>
          {financeTabs.map((t) => (
            <TabsContent key={t.id} value={t.id}>
              <TabPanel tab={t} />
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </PillarPageLayout>
  );
};

export default FinancePage;