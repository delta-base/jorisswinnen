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

interface ImpactTask {
  id: string;
  task: string;
  value: number;
  urgency: number;
  effort: number;
}

const getPriorityColor = (score: number) => {
  if (score >= 5) return 'bg-green-500/20 text-green-700 dark:text-green-400';
  if (score >= 2) return 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-400';
  return 'bg-red-500/20 text-red-700 dark:text-red-400';
};

const getPriorityLabel = (score: number) => {
  if (score >= 5) return 'Do First';
  if (score >= 2) return 'Plan';
  return 'Defer';
};

interface ConstraintConfig {
  key: string;
  label: string;
  placeholder: string;
}

type PillarType = 'project' | 'flow' | 'maturity' | 'value' | 'sales' | 'finance';

interface BottleneckImprovementProps {
  pillar?: PillarType;
}

const constraintConfigs: Record<PillarType, ConstraintConfig[]> = {
  project: [
    { key: 'scopeCreep', label: '⛔ Scope creep or change pressure:', placeholder: 'What scope changes are threatening the baseline?' },
    { key: 'budgetPressure', label: '⛔ Budget or cost overrun risk:', placeholder: 'What financial pressures need attention?' },
    { key: 'resourceGap', label: '⛔ Resource or staffing gap:', placeholder: 'Where are we short on people or skills?' },
  ],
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
  sales: [
    { key: 'conversionBlocker', label: '⛔ Biggest conversion blocker:', placeholder: 'Where are deals getting stuck in the pipeline?' },
    { key: 'churnRisk', label: '⛔ Churn or retention risk:', placeholder: 'What customer segments are at risk?' },
    { key: 'pipelineGap', label: '⛔ Pipeline coverage gap:', placeholder: 'Where is pipeline insufficient for targets?' },
  ],
  finance: [
    { key: 'cashRisk', label: '⛔ Cash / runway risk:', placeholder: 'What is putting cash position or runway at risk?' },
    { key: 'costOverrun', label: '⛔ Cost / OPEX overrun:', placeholder: 'Where are costs drifting above budget?' },
    { key: 'complianceGap', label: '⛔ Compliance or filing gap:', placeholder: 'What deadline, control or audit finding needs action?' },
  ],
};

const pillarLabels: Record<PillarType, { emoji: string; name: string }> = {
  project: { emoji: '📋', name: 'Project' },
  flow: { emoji: '🟢', name: 'Flow' },
  maturity: { emoji: '🔵', name: 'Maturity' },
  value: { emoji: '🟠', name: 'Value' },
  sales: { emoji: '💰', name: 'Sales' },
  finance: { emoji: '💠', name: 'Finance' },
};

export const BottleneckImprovement = ({ pillar }: BottleneckImprovementProps) => {
  const [constraints, setConstraints] = useState<Record<string, string>>({});
  const [targetCondition, setTargetCondition] = useState<string>('');
  const [impactTasks, setImpactTasks] = useState<ImpactTask[]>([
    { id: '1', task: '', value: 3, urgency: 3, effort: 3 },
    { id: '2', task: '', value: 3, urgency: 3, effort: 3 },
    { id: '3', task: '', value: 3, urgency: 3, effort: 3 },
  ]);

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

  const updateImpactTask = (id: string, field: keyof ImpactTask, value: string | number) => {
    setImpactTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, [field]: value } : task))
    );
  };

  const calculateScore = (task: ImpactTask) => (task.value + task.urgency) - task.effort;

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
    <Card className="border-teal-500/30 bg-teal-500/5">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-lg font-semibold text-teal-600">
          🔷 BOTTLENECK & IMPROVEMENT ZONE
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

        {/* Target Condition Section */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
            🎯 Target Condition
          </h3>
          <Textarea
            placeholder="What does 'better' look like? Describe the desired future state..."
            value={targetCondition}
            onChange={(e) => setTargetCondition(e.target.value)}
            className="min-h-[80px] bg-background"
          />
        </div>

        {/* Task Impact Matrix Section */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
            📊 Task Impact Matrix
            <span className="text-xs font-normal text-muted-foreground">
              Score = (Value + Urgency) - Effort
            </span>
          </h3>
          <div className="rounded-md border bg-background overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="w-[40%] font-semibold">Task</TableHead>
                  <TableHead className="w-[12%] text-center font-semibold">Value</TableHead>
                  <TableHead className="w-[12%] text-center font-semibold">Urgency</TableHead>
                  <TableHead className="w-[12%] text-center font-semibold">Effort</TableHead>
                  <TableHead className="w-[24%] text-center font-semibold">Priority</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {impactTasks.map((task) => {
                  const score = calculateScore(task);
                  return (
                    <TableRow key={task.id}>
                      <TableCell className="p-2">
                        <Input
                          placeholder="Describe task..."
                          value={task.task}
                          onChange={(e) => updateImpactTask(task.id, 'task', e.target.value)}
                          className="text-sm"
                        />
                      </TableCell>
                      <TableCell className="p-2">
                        <Input
                          type="number"
                          min={1}
                          max={5}
                          value={task.value}
                          onChange={(e) => updateImpactTask(task.id, 'value', Math.min(5, Math.max(1, parseInt(e.target.value) || 1)))}
                          className="text-sm text-center w-14 mx-auto"
                        />
                      </TableCell>
                      <TableCell className="p-2">
                        <Input
                          type="number"
                          min={1}
                          max={5}
                          value={task.urgency}
                          onChange={(e) => updateImpactTask(task.id, 'urgency', Math.min(5, Math.max(1, parseInt(e.target.value) || 1)))}
                          className="text-sm text-center w-14 mx-auto"
                        />
                      </TableCell>
                      <TableCell className="p-2">
                        <Input
                          type="number"
                          min={1}
                          max={5}
                          value={task.effort}
                          onChange={(e) => updateImpactTask(task.id, 'effort', Math.min(5, Math.max(1, parseInt(e.target.value) || 1)))}
                          className="text-sm text-center w-14 mx-auto"
                        />
                      </TableCell>
                      <TableCell className="p-2 text-center">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(score)}`}>
                          {score} · {getPriorityLabel(score)}
                        </span>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
          <p className="text-xs text-muted-foreground">
            Decision criteria: High Value + High Urgency + Low Effort = Do First
          </p>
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
