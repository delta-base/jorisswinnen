import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useState } from 'react';

interface Experiment {
  id: string;
  hypothesis: string;
  action: string;
  owner: string;
  due: string;
  result: string;
}

interface ConstraintConfig {
  key: string;
  label: string;
  placeholder: string;
}

type PillarType = 'flow' | 'maturity' | 'value';

interface BottleneckImprovementProps {
  pillar?: PillarType;
}

const constraintConfigs: Record<PillarType, ConstraintConfig[]> = {
  flow: [
    { key: 'deliveryBlocker', label: '⛔ Biggest delivery blocker this week:', placeholder: "What's causing delays in order-to-delivery flow?" },
    { key: 'waitTime', label: '⛔ Wait time or handoff issue:', placeholder: 'Where is work sitting idle between steps?' },
    { key: 'wipOverload', label: '⛔ WIP overload concern:', placeholder: 'Which area has too much work in progress?' },
  ],
  maturity: [
    { key: 'skillGap', label: '⛔ Critical skill gap:', placeholder: 'What skills are we missing that hurt delivery?' },
    { key: 'trainingBottleneck', label: '⛔ Training or learning bottleneck:', placeholder: "What's preventing team capability growth?" },
    { key: 'knowledgeSilo', label: '⛔ Knowledge silo or dependency:', placeholder: 'Where is knowledge stuck with one person?' },
  ],
  value: [
    { key: 'stakeholderFriction', label: '⛔ Stakeholder friction point:', placeholder: 'Where is communication or alignment breaking down?' },
    { key: 'budgetConstraint', label: '⛔ Budget or cost constraint:', placeholder: 'What financial pressure is affecting delivery?' },
    { key: 'valueLeakage', label: '⛔ Value leakage or missed opportunity:', placeholder: 'Where are we failing to deliver expected value?' },
  ],
};

const pillarLabels: Record<PillarType, { emoji: string; name: string }> = {
  flow: { emoji: '🟢', name: 'Flow' },
  maturity: { emoji: '🔵', name: 'Maturity' },
  value: { emoji: '🟠', name: 'Value' },
};

export const BottleneckImprovement = ({ pillar }: BottleneckImprovementProps) => {
  const [constraints, setConstraints] = useState<Record<string, string>>({});

  const [experiments, setExperiments] = useState<Experiment[]>([
    { id: '1', hypothesis: '', action: '', owner: '', due: '', result: '' },
    { id: '2', hypothesis: '', action: '', owner: '', due: '', result: '' },
    { id: '3', hypothesis: '', action: '', owner: '', due: '', result: '' },
  ]);

  const updateConstraint = (key: string, value: string) => {
    setConstraints((prev) => ({ ...prev, [key]: value }));
  };

  const updateExperiment = (id: string, field: keyof Experiment, value: string) => {
    setExperiments((prev) =>
      prev.map((exp) => (exp.id === id ? { ...exp, [field]: value } : exp))
    );
  };

  const getConstraintsToRender = () => {
    if (pillar) {
      return [{ pillar, configs: constraintConfigs[pillar] }];
    }
    // Show all pillars grouped for main dashboard
    return (['flow', 'maturity', 'value'] as PillarType[]).map((p) => ({
      pillar: p,
      configs: constraintConfigs[p],
    }));
  };

  const constraintGroups = getConstraintsToRender();

  return (
    <Card className="border-destructive/30 bg-destructive/5">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-lg font-semibold text-destructive">
          🔴 BOTTLENECK & IMPROVEMENT ZONE
          <span className="text-xs font-normal text-muted-foreground ml-2">
            (Obeya magic)
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Current Constraints Section */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
            Current Constraints
            {pillar && (
              <span className="text-xs font-normal text-muted-foreground">
                — {pillarLabels[pillar].emoji} {pillarLabels[pillar].name}
              </span>
            )}
          </h3>
          
          {constraintGroups.map((group, groupIndex) => (
            <div key={group.pillar} className="space-y-4">
              {!pillar && (
                <>
                  {groupIndex > 0 && <Separator className="my-4" />}
                  <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                    {pillarLabels[group.pillar].emoji} {pillarLabels[group.pillar].name}
                  </div>
                </>
              )}
              <div className="grid gap-4">
                {group.configs.map((config) => (
                  <div key={config.key} className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                      {config.label}
                    </label>
                    <Textarea
                      placeholder={config.placeholder}
                      value={constraints[config.key] || ''}
                      onChange={(e) => updateConstraint(config.key, e.target.value)}
                      className="min-h-[60px] bg-background"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Improvement Experiments Section */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
            🧪 Improvement Experiments (Kaizen)
          </h3>
          <div className="rounded-md border bg-background overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="w-[25%] font-semibold">Hypothesis</TableHead>
                  <TableHead className="w-[25%] font-semibold">Action</TableHead>
                  <TableHead className="w-[15%] font-semibold">Owner</TableHead>
                  <TableHead className="w-[12%] font-semibold">Due</TableHead>
                  <TableHead className="w-[23%] font-semibold">Result</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {experiments.map((exp) => (
                  <TableRow key={exp.id}>
                    <TableCell className="p-2">
                      <Textarea
                        placeholder="If we..."
                        value={exp.hypothesis}
                        onChange={(e) => updateExperiment(exp.id, 'hypothesis', e.target.value)}
                        className="min-h-[60px] text-sm"
                      />
                    </TableCell>
                    <TableCell className="p-2">
                      <Textarea
                        placeholder="We will..."
                        value={exp.action}
                        onChange={(e) => updateExperiment(exp.id, 'action', e.target.value)}
                        className="min-h-[60px] text-sm"
                      />
                    </TableCell>
                    <TableCell className="p-2">
                      <Input
                        placeholder="Name"
                        value={exp.owner}
                        onChange={(e) => updateExperiment(exp.id, 'owner', e.target.value)}
                        className="text-sm"
                      />
                    </TableCell>
                    <TableCell className="p-2">
                      <Input
                        type="date"
                        value={exp.due}
                        onChange={(e) => updateExperiment(exp.id, 'due', e.target.value)}
                        className="text-sm"
                      />
                    </TableCell>
                    <TableCell className="p-2">
                      <Textarea
                        placeholder="Outcome..."
                        value={exp.result}
                        onChange={(e) => updateExperiment(exp.id, 'result', e.target.value)}
                        className="min-h-[60px] text-sm"
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
