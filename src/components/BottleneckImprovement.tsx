import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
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

export const BottleneckImprovement = () => {
  const [constraints, setConstraints] = useState({
    flowBlocker: '',
    capabilityGap: '',
    stakeholderFriction: '',
  });

  const [experiments, setExperiments] = useState<Experiment[]>([
    { id: '1', hypothesis: '', action: '', owner: '', due: '', result: '' },
    { id: '2', hypothesis: '', action: '', owner: '', due: '', result: '' },
    { id: '3', hypothesis: '', action: '', owner: '', due: '', result: '' },
  ]);

  const updateExperiment = (id: string, field: keyof Experiment, value: string) => {
    setExperiments((prev) =>
      prev.map((exp) => (exp.id === id ? { ...exp, [field]: value } : exp))
    );
  };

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
          </h3>
          <div className="grid gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                ⛔ Biggest flow blocker this week:
              </label>
              <Textarea
                placeholder="What's slowing down delivery the most?"
                value={constraints.flowBlocker}
                onChange={(e) =>
                  setConstraints((prev) => ({ ...prev, flowBlocker: e.target.value }))
                }
                className="min-h-[60px] bg-background"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                ⛔ Capability gap hurting delivery:
              </label>
              <Textarea
                placeholder="What skills or resources are we missing?"
                value={constraints.capabilityGap}
                onChange={(e) =>
                  setConstraints((prev) => ({ ...prev, capabilityGap: e.target.value }))
                }
                className="min-h-[60px] bg-background"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                ⛔ Stakeholder friction:
              </label>
              <Textarea
                placeholder="Where is communication or alignment breaking down?"
                value={constraints.stakeholderFriction}
                onChange={(e) =>
                  setConstraints((prev) => ({ ...prev, stakeholderFriction: e.target.value }))
                }
                className="min-h-[60px] bg-background"
              />
            </div>
          </div>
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
