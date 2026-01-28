import { useState } from 'react';
import { Check, X, AlertTriangle, ChevronRight, ChevronLeft, Zap } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { Project, PulseAnswers } from '@/types/project';
import { cn } from '@/lib/utils';

interface GuidedPulseProps {
  project: Project;
  isOpen: boolean;
  onClose: () => void;
  onComplete: (answers: PulseAnswers) => void;
}

type Step = 'deadline' | 'resources' | 'budget' | 'mitigation' | 'complete';

const steps: Step[] = ['deadline', 'resources', 'budget', 'mitigation', 'complete'];

export const GuidedPulse = ({ project, isOpen, onClose, onComplete }: GuidedPulseProps) => {
  const [currentStep, setCurrentStep] = useState<Step>('deadline');
  const [answers, setAnswers] = useState<PulseAnswers>({
    deadlineRealistic: null,
    resourcesBlocked: null,
    budgetWithinForecast: null,
    mitigationPlan: '',
  });

  const stepIndex = steps.indexOf(currentStep);
  const progress = ((stepIndex + 1) / steps.length) * 100;

  const handleAnswer = (key: keyof PulseAnswers, value: boolean) => {
    setAnswers(prev => ({ ...prev, [key]: value }));
  };

  const nextStep = () => {
    const nextIndex = stepIndex + 1;
    if (nextIndex < steps.length) {
      // Skip mitigation if no red flags
      if (steps[nextIndex] === 'mitigation' && 
          answers.deadlineRealistic !== false && 
          answers.budgetWithinForecast !== false &&
          answers.resourcesBlocked !== true) {
        setCurrentStep('complete');
      } else {
        setCurrentStep(steps[nextIndex]);
      }
    }
  };

  const prevStep = () => {
    const prevIndex = stepIndex - 1;
    if (prevIndex >= 0) {
      setCurrentStep(steps[prevIndex]);
    }
  };

  const handleComplete = () => {
    onComplete(answers);
    setCurrentStep('deadline');
    setAnswers({
      deadlineRealistic: null,
      resourcesBlocked: null,
      budgetWithinForecast: null,
      mitigationPlan: '',
    });
    onClose();
  };

  const canProceed = () => {
    switch (currentStep) {
      case 'deadline': return answers.deadlineRealistic !== null;
      case 'resources': return answers.resourcesBlocked !== null;
      case 'budget': return answers.budgetWithinForecast !== null;
      case 'mitigation': return answers.mitigationPlan && answers.mitigationPlan.length > 10;
      default: return true;
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 'deadline':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Zap className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Is the deadline still realistic?</h3>
              <p className="text-muted-foreground">
                Current deadline: <span className="font-mono-data text-foreground">{project.deadlineDate}</span>
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Button
                variant="outline"
                size="lg"
                className={cn(
                  'h-24 flex-col gap-2 transition-all',
                  answers.deadlineRealistic === true && 'border-status-green bg-status-green/10 text-status-green'
                )}
                onClick={() => handleAnswer('deadlineRealistic', true)}
              >
                <Check className="h-8 w-8" />
                <span>Yes, on track</span>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className={cn(
                  'h-24 flex-col gap-2 transition-all',
                  answers.deadlineRealistic === false && 'border-status-red bg-status-red/10 text-status-red'
                )}
                onClick={() => handleAnswer('deadlineRealistic', false)}
              >
                <X className="h-8 w-8" />
                <span>No, at risk</span>
              </Button>
            </div>
          </div>
        );

      case 'resources':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-status-amber/10 mb-4">
                <AlertTriangle className="h-8 w-8 text-status-amber" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Are any resources blocked?</h3>
              <p className="text-muted-foreground">
                Team members waiting on dependencies or approvals
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Button
                variant="outline"
                size="lg"
                className={cn(
                  'h-24 flex-col gap-2 transition-all',
                  answers.resourcesBlocked === false && 'border-status-green bg-status-green/10 text-status-green'
                )}
                onClick={() => handleAnswer('resourcesBlocked', false)}
              >
                <Check className="h-8 w-8" />
                <span>No blockers</span>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className={cn(
                  'h-24 flex-col gap-2 transition-all',
                  answers.resourcesBlocked === true && 'border-status-red bg-status-red/10 text-status-red'
                )}
                onClick={() => handleAnswer('resourcesBlocked', true)}
              >
                <X className="h-8 w-8" />
                <span>Yes, blocked</span>
              </Button>
            </div>
          </div>
        );

      case 'budget':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <span className="text-2xl font-bold text-primary">$</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Is budget within 10% of forecast?</h3>
              <p className="text-muted-foreground">
                Current burn: <span className="font-mono-data text-foreground">
                  ${(project.budgetSpent / 1000).toFixed(0)}K / ${(project.budgetTotal / 1000).toFixed(0)}K
                </span>
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Button
                variant="outline"
                size="lg"
                className={cn(
                  'h-24 flex-col gap-2 transition-all',
                  answers.budgetWithinForecast === true && 'border-status-green bg-status-green/10 text-status-green'
                )}
                onClick={() => handleAnswer('budgetWithinForecast', true)}
              >
                <Check className="h-8 w-8" />
                <span>Yes, within 10%</span>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className={cn(
                  'h-24 flex-col gap-2 transition-all',
                  answers.budgetWithinForecast === false && 'border-status-red bg-status-red/10 text-status-red'
                )}
                onClick={() => handleAnswer('budgetWithinForecast', false)}
              >
                <X className="h-8 w-8" />
                <span>No, exceeding</span>
              </Button>
            </div>
          </div>
        );

      case 'mitigation':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-status-red/10 mb-4">
                <AlertTriangle className="h-8 w-8 text-status-red" />
              </div>
              <h3 className="text-xl font-semibold mb-2">What's the mitigation plan?</h3>
              <p className="text-muted-foreground">
                Based on your answers, this project needs attention
              </p>
            </div>
            <Textarea
              placeholder="Describe the steps being taken to address the issues..."
              value={answers.mitigationPlan}
              onChange={(e) => setAnswers(prev => ({ ...prev, mitigationPlan: e.target.value }))}
              className="min-h-[120px] bg-secondary/50"
            />
          </div>
        );

      case 'complete':
        return (
          <div className="space-y-6 text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-status-green/10 mb-4">
              <Check className="h-10 w-10 text-status-green" />
            </div>
            <h3 className="text-2xl font-semibold">Pulse Complete!</h3>
            <p className="text-muted-foreground max-w-sm mx-auto">
              Thank you for updating <strong>{project.name}</strong>. The health score has been recalculated.
            </p>
          </div>
        );
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg bg-card border-border">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <span className="text-primary">⚡</span>
            Update Pulse: {project.name}
          </DialogTitle>
        </DialogHeader>

        {/* Progress Bar */}
        <div className="space-y-2">
          <Progress value={progress} className="h-1.5" />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Step {stepIndex + 1} of {steps.length}</span>
            <span>{Math.round(progress)}% complete</span>
          </div>
        </div>

        {/* Step Content */}
        <div className="py-6">
          {renderStep()}
        </div>

        {/* Navigation */}
        <div className="flex justify-between pt-4 border-t border-border">
          <Button
            variant="ghost"
            onClick={prevStep}
            disabled={stepIndex === 0}
          >
            <ChevronLeft className="h-4 w-4 mr-1" />
            Back
          </Button>
          
          {currentStep === 'complete' ? (
            <Button onClick={handleComplete}>
              Done
            </Button>
          ) : (
            <Button
              onClick={nextStep}
              disabled={!canProceed()}
            >
              Continue
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
